const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, '..', '..', 'data', 'product-hunter.db');
const OUTPUT_PATH = path.join(__dirname, '..', '..', 'output', 'dashboard.html');

const db = new Database(DB_PATH, { readonly: true });

// --- Adatok kiolvasása az adatbázisból ---

// Összes futtatás
const runs = db.prepare(`
    SELECT r.id, r.created_at, r.source, r.product_count, r.notes,
           COUNT(CASE WHEN p.rating = 'GO' THEN 1 END) as go_count,
           COUNT(CASE WHEN p.rating = 'MAYBE' THEN 1 END) as maybe_count,
           COUNT(CASE WHEN p.rating = 'SKIP' THEN 1 END) as skip_count
    FROM runs r
    LEFT JOIN products p ON p.run_id = r.id
    WHERE r.status = 'completed'
    GROUP BY r.id
    ORDER BY r.created_at DESC
`).all();

// Összes termék (minden futtatásból)
const products = db.prepare(`
    SELECT p.* FROM products p
    JOIN runs r ON p.run_id = r.id
    WHERE r.status = 'completed'
    ORDER BY p.run_id DESC, p.total_score DESC
`).all();

// Összes pontszám
const scores = db.prepare(`
    SELECT s.* FROM scores s
    JOIN products p ON s.product_id = p.id
    JOIN runs r ON p.run_id = r.id
    WHERE r.status = 'completed'
`).all();

// Pontozási kritériumok
const criteria = db.prepare(`
    SELECT * FROM scoring_criteria ORDER BY sort_order
`).all();

db.close();

// --- Adatok előkészítése ---
const dashboardData = {
    runs,
    products,
    scores,
    criteria,
    generatedAt: new Date().toISOString()
};

console.log(`Adatok kiolvasva: ${runs.length} futtatás, ${products.length} termék, ${scores.length} pontszám`);

// --- HTML generálás ---
const html = `<!DOCTYPE html>
<html lang="hu" class="dark">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product Hunter HU</title>
    <script src="https://cdn.tailwindcss.com"><\/script>
    <script src="https://unpkg.com/react@18/umd/react.production.min.js"><\/script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"><\/script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"><\/script>
    <script>
      tailwind.config = {
        darkMode: 'class',
        theme: {
          extend: {
            colors: {
              bg: { 900: '#0f1117', 800: '#161822', 700: '#1e2030' },
              go: '#22c55e',
              maybe: '#eab308',
              skip: '#ef4444',
              accent: '#3b82f6'
            }
          }
        }
      }
    <\/script>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Source+Sans+3:wght@400;500;600;700&display=swap');
      body { font-family: 'Source Sans 3', system-ui, sans-serif; background: #0f1117; color: #e2e8f0; }
      .font-mono { font-family: 'JetBrains Mono', monospace; }
      .card-enter { animation: cardEnter 0.3s ease-out; }
      @keyframes cardEnter { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      .score-bar { transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1); }
      ::-webkit-scrollbar { width: 6px; }
      ::-webkit-scrollbar-track { background: #161822; }
      ::-webkit-scrollbar-thumb { background: #374151; border-radius: 3px; }
      ::-webkit-scrollbar-thumb:hover { background: #4b5563; }
    </style>
</head>
<body>
    <div id="root"></div>
    <script>
      window.__DASHBOARD_DATA__ = ${JSON.stringify(dashboardData)};
    <\/script>
    <script type="text/babel">
      const { useState, useMemo, useEffect, useCallback } = React;

      const DATA = window.__DASHBOARD_DATA__;

      // --- Utility functions ---
      function getRatingColor(rating) {
        return rating === 'GO' ? 'text-go' : rating === 'MAYBE' ? 'text-maybe' : 'text-skip';
      }
      function getRatingBg(rating) {
        return rating === 'GO' ? 'bg-go' : rating === 'MAYBE' ? 'bg-maybe' : 'bg-skip';
      }
      function getRatingBgLight(rating) {
        return rating === 'GO' ? 'bg-go/15' : rating === 'MAYBE' ? 'bg-maybe/15' : 'bg-skip/15';
      }
      function getRatingIcon(rating) {
        return rating === 'GO' ? '🟢' : rating === 'MAYBE' ? '🟡' : '🔴';
      }
      function getRatingLabel(rating) {
        return rating === 'GO' ? 'AJANLOTT' : rating === 'MAYBE' ? 'MEGFONTOLANDÓ' : 'NEM AJANLOTT';
      }
      function formatDate(dateStr) {
        if (!dateStr) return '';
        const d = new Date(dateStr.includes('T') || dateStr.includes('Z') ? dateStr : dateStr + 'Z');
        return d.toLocaleDateString('hu-HU', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
      }
      function formatHuf(n) {
        if (!n) return '-';
        return n.toLocaleString('hu-HU') + ' Ft';
      }

      // --- Category emoji mapping ---
      const CATEGORY_EMOJI = {
        'Lakásdekor': '🏠', 'Divat & Wellness': '💎', 'Szépségápolás': '💄',
        'Sport & Fitness': '💪', 'Kiegészítő': '👜', 'Wellness': '🧘',
        'Egészség': '❤️', 'Sport & Hobbi': '🎯', 'Tech & Szórakozás': '🎬',
        'Kert & Smart Home': '🌱', 'Utazás': '✈️', 'Tech': '🔧',
        'Lifestyle': '📚', 'Konyha & Dekor': '🍵', 'Outdoor & Tech': '☀️',
        'Szezonális': '❄️', 'Smart Home': '🏡', 'Konyha & Öko': '♻️',
        'Konyha & Fitness': '🥤', 'Sport': '🏓', 'Konyha': '🍳',
        'Otthon': '💡', 'Egészség & Fitness': '💪', 'Kisállat': '🐾',
        'Gadget': '🔮', 'Fürdőszoba': '🚿', 'Iroda & Tech': '💻',
        'Autós kiegészítő': '🚗', 'Kert & Szabadtér': '☀️',
        'Szerszám & DIY': '🛠️'
      };
      function getCategoryEmoji(cat) {
        return CATEGORY_EMOJI[cat] || '📦';
      }

      // product image with fallback
      function ProductImage({ product }) {
        const imgSrc = product.image_local || product.image_url;
        const emoji = getCategoryEmoji(product.category);
        if (imgSrc) {
          return (
            <div className="w-14 h-14 rounded-md overflow-hidden bg-bg-700 shrink-0">
              <img src={imgSrc} alt={product.name} className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display='none'; e.target.parentElement.innerHTML = '<span class=\"text-2xl flex items-center justify-center w-full h-full\">' + emoji + '</span>'; }} />
            </div>
          );
        }
        return (
          <div className="w-14 h-14 rounded-md bg-bg-700 flex items-center justify-center shrink-0">
            <span className="text-2xl">{emoji}</span>
          </div>
        );
      }

      // --- Score Bar component ---
      function ScoreBar({ score, label, icon, weight, reasoning, maxScore = 100 }) {
        const pct = Math.round((score / maxScore) * 100);
        const barColor = score >= 80 ? 'bg-go' : score >= 60 ? 'bg-maybe' : 'bg-skip';
        return (
          <div className="mb-2.5">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-400 flex items-center gap-1.5">
                <span>{icon}</span>
                <span>{label}</span>
                <span className="text-gray-600 font-mono text-[10px]">({weight}%)</span>
              </span>
              <span className="text-xs font-mono font-semibold text-gray-300">{score}</span>
            </div>
            <div className="w-full h-1.5 bg-gray-800 rounded-sm overflow-hidden">
              <div className={\`score-bar h-full rounded-sm \${barColor}\`} style={{ width: pct + '%' }} />
            </div>
            {reasoning && <p className="text-[11px] text-gray-500 mt-0.5 leading-tight">{reasoning}</p>}
          </div>
        );
      }

      // --- Filter Bar ---
      function FilterBar({ filter, setFilter, sort, setSort, categories }) {
        return (
          <div className="flex flex-wrap gap-2 mb-4">
            <div className="flex gap-1 bg-bg-800 rounded-md p-0.5">
              {['ALL', 'GO', 'MAYBE', 'SKIP'].map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={\`px-3 py-1.5 text-xs font-medium rounded transition-colors \${
                    filter === f
                      ? f === 'GO' ? 'bg-go/20 text-go' : f === 'MAYBE' ? 'bg-maybe/20 text-maybe' : f === 'SKIP' ? 'bg-skip/20 text-skip' : 'bg-accent/20 text-accent'
                      : 'text-gray-400 hover:text-gray-200'
                  }\`}
                >
                  {f === 'ALL' ? 'Mind' : f === 'GO' ? '🟢 GO' : f === 'MAYBE' ? '🟡 MAYBE' : '🔴 SKIP'}
                </button>
              ))}
            </div>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="bg-bg-800 border border-gray-700 text-gray-300 text-xs rounded-md px-3 py-1.5 focus:outline-none focus:border-accent"
            >
              <option value="score_desc">Pontszam (csokk.)</option>
              <option value="score_asc">Pontszam (nov.)</option>
              <option value="margin_desc">Arres % (csokk.)</option>
              <option value="price_asc">Ar (nov.)</option>
              <option value="price_desc">Ar (csokk.)</option>
            </select>
          </div>
        );
      }

      // --- Product Card ---
      function ProductCard({ product, productScores, criteria, isExpanded, onToggle }) {
        const rating = product.rating;
        const isSkip = rating === 'SKIP';
        const borderColor = rating === 'GO' ? 'border-go/30' : rating === 'MAYBE' ? 'border-maybe/20' : 'border-gray-800';

        return (
          <div
            className={\`card-enter rounded-lg border \${borderColor} \${isSkip ? 'opacity-50 hover:opacity-80' : ''} transition-all duration-200 overflow-hidden\`}
            style={{ background: '#161822' }}
          >
            {/* Header */}
            <div
              className="p-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
              onClick={onToggle}
            >
              <div className="flex items-start gap-3">
                <ProductImage product={product} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={\`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium \${getRatingBgLight(rating)} \${getRatingColor(rating)}\`}>
                      {getRatingIcon(rating)} {rating}
                    </span>
                    <span className="text-[10px] text-gray-500 bg-bg-700 px-1.5 py-0.5 rounded">{product.category}</span>
                  </div>
                  <h3 className="text-sm font-semibold text-gray-100 leading-tight">{product.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{product.name_original}</p>
                </div>
                <div className="flex flex-col items-end shrink-0">
                  <div className={\`text-2xl font-mono font-bold \${getRatingColor(rating)}\`}>
                    {product.total_score}
                  </div>
                  <span className="text-[10px] text-gray-500">/ 100</span>
                </div>
              </div>

              {/* Quick stats */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs">
                <div>
                  <span className="text-gray-500">Beszerzes: </span>
                  <span className="text-gray-300 font-mono">${'$'}{product.sourcing_price_min}-{product.sourcing_price_max}</span>
                </div>
                <div>
                  <span className="text-gray-500">Eladas: </span>
                  <span className="text-gray-200 font-semibold font-mono">{formatHuf(product.recommended_price_huf)}</span>
                </div>
                <div>
                  <span className="text-gray-500">Arres: </span>
                  <span className={\`font-mono font-semibold \${product.margin_percent >= 65 ? 'text-go' : product.margin_percent >= 55 ? 'text-maybe' : 'text-skip'}\`}>
                    {product.margin_percent}%
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">MOQ: </span>
                  <span className="text-gray-300 font-mono">{product.moq} db</span>
                </div>
              </div>

              {/* Tags */}
              {product.tags && (
                <div className="flex flex-wrap gap-1 mt-2">
                  {product.tags.split(',').map((tag, i) => (
                    <span key={i} className="text-[10px] text-gray-400 bg-bg-700 px-1.5 py-0.5 rounded">{tag.trim()}</span>
                  ))}
                </div>
              )}

              {/* Expand indicator */}
              <div className="flex items-center justify-center mt-2">
                <svg className={\`w-4 h-4 text-gray-600 transition-transform \${isExpanded ? 'rotate-180' : ''}\`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>

            {/* Expanded details */}
            {isExpanded && (
              <div className="border-t border-gray-800 p-4 space-y-4">
                {/* Description */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Leiras</h4>
                  <p className="text-sm text-gray-300 leading-relaxed">{product.description}</p>
                </div>

                {/* Why good */}
                {product.why_good && (
                  <div className="bg-go/5 border border-go/10 rounded-md p-3">
                    <h4 className="text-xs font-semibold text-go uppercase tracking-wider mb-1">Miert jo ez a termek?</h4>
                    <p className="text-sm text-gray-300 leading-relaxed">{product.why_good}</p>
                  </div>
                )}

                {/* Risks */}
                {product.risks && (
                  <div className="bg-skip/5 border border-skip/10 rounded-md p-3">
                    <h4 className="text-xs font-semibold text-skip uppercase tracking-wider mb-1">Kockazatok</h4>
                    <p className="text-sm text-gray-300 leading-relaxed">{product.risks}</p>
                  </div>
                )}

                {/* Score breakdown */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Pontozas bontas</h4>
                  {criteria.map(c => {
                    const s = productScores.find(ps => ps.criterion_key === c.key);
                    return s ? (
                      <ScoreBar
                        key={c.key}
                        score={s.score}
                        label={c.label}
                        icon={c.icon}
                        weight={c.weight}
                        reasoning={s.reasoning}
                      />
                    ) : null;
                  })}
                </div>

                {/* Competitor analysis */}
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Versenytars elemzes</h4>
                  <div className="space-y-2">
                    {product.competitors_hu_webshops && (
                      <div className="bg-bg-700 rounded-md p-2.5">
                        <span className="text-[10px] font-medium text-accent uppercase">Magyar webshopok</span>
                        <p className="text-xs text-gray-300 mt-0.5">{product.competitors_hu_webshops}</p>
                      </div>
                    )}
                    {product.competitors_temu && (
                      <div className="bg-bg-700 rounded-md p-2.5">
                        <span className="text-[10px] font-medium text-orange-400 uppercase">Temu / direkt rendeles</span>
                        <p className="text-xs text-gray-300 mt-0.5">{product.competitors_temu}</p>
                      </div>
                    )}
                    {product.competitors_hu_ads && (
                      <div className="bg-bg-700 rounded-md p-2.5">
                        <span className="text-[10px] font-medium text-purple-400 uppercase">Magyar hirdetesek</span>
                        <p className="text-xs text-gray-300 mt-0.5">{product.competitors_hu_ads}</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Sourcing info */}
                <div className="bg-bg-700 rounded-md p-3">
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Beszerzesi adatok</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-gray-500">Platform:</span>
                      <span className="text-gray-300 ml-1">{product.sourcing_platform}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">MOQ:</span>
                      <span className="text-gray-300 ml-1 font-mono">{product.moq} db</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Szallitas:</span>
                      <span className="text-gray-300 ml-1">{product.shipping_days}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Szall. ktsg:</span>
                      <span className="text-gray-300 ml-1 font-mono">${'$'}{product.shipping_cost}</span>
                    </div>
                  </div>
                  {product.sourcing_url && (
                    <a
                      href={product.sourcing_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-2 text-xs text-accent hover:text-blue-300 transition-colors"
                    >
                      Beszerzesi link megnyitasa
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      }

      // --- Summary Panel ---
      function SummaryPanel({ runProducts, run }) {
        const goProducts = runProducts.filter(p => p.rating === 'GO');
        const bestProduct = runProducts[0];
        const bestMargin = [...runProducts].sort((a, b) => b.margin_percent - a.margin_percent)[0];
        const categories = [...new Set(runProducts.map(p => p.category))];

        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
            <div className="bg-bg-800 rounded-lg p-3 border border-gray-800">
              <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Elemzett termekek</div>
              <div className="text-2xl font-mono font-bold text-gray-100">{runProducts.length}</div>
              <div className="text-xs text-gray-500 mt-1">
                <span className="text-go">{run.go_count} GO</span> · <span className="text-maybe">{run.maybe_count} MAYBE</span> · <span className="text-skip">{run.skip_count} SKIP</span>
              </div>
            </div>
            <div className="bg-bg-800 rounded-lg p-3 border border-gray-800">
              <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Legjobb talalt</div>
              <div className="text-sm font-semibold text-gray-100 truncate">{bestProduct?.name || '-'}</div>
              <div className="text-xs mt-1">
                <span className={\`font-mono font-bold \${getRatingColor(bestProduct?.rating)}\`}>{bestProduct?.total_score}</span>
                <span className="text-gray-500"> pont</span>
              </div>
            </div>
            <div className="bg-bg-800 rounded-lg p-3 border border-gray-800">
              <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Legmagasabb arres</div>
              <div className="text-sm font-semibold text-gray-100 truncate">{bestMargin?.name || '-'}</div>
              <div className="text-xs mt-1">
                <span className="font-mono font-bold text-go">{bestMargin?.margin_percent}%</span>
                <span className="text-gray-500"> arres</span>
              </div>
            </div>
            <div className="bg-bg-800 rounded-lg p-3 border border-gray-800">
              <div className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Kategoriak</div>
              <div className="flex flex-wrap gap-1 mt-1">
                {categories.slice(0, 4).map((c, i) => (
                  <span key={i} className="text-[10px] text-gray-400 bg-bg-700 px-1.5 py-0.5 rounded">{c}</span>
                ))}
                {categories.length > 4 && <span className="text-[10px] text-gray-500">+{categories.length - 4}</span>}
              </div>
            </div>
          </div>
        );
      }

      // --- Main App ---
      function App() {
        const [selectedRunId, setSelectedRunId] = useState(DATA.runs[0]?.id || null);
        const [filter, setFilter] = useState('ALL');
        const [sort, setSort] = useState('score_desc');
        const [expandedIds, setExpandedIds] = useState(new Set());

        const selectedRun = useMemo(() => DATA.runs.find(r => r.id === selectedRunId), [selectedRunId]);

        const runProducts = useMemo(() => {
          return DATA.products.filter(p => p.run_id === selectedRunId);
        }, [selectedRunId]);

        // Minden kártya CSUKVA alapértelmezetten – felhasználó kattintással nyitja
        useEffect(() => {
          setExpandedIds(new Set());
        }, [selectedRunId]);

        const filteredProducts = useMemo(() => {
          let list = [...runProducts];
          if (filter !== 'ALL') list = list.filter(p => p.rating === filter);

          list.sort((a, b) => {
            switch (sort) {
              case 'score_desc': return b.total_score - a.total_score;
              case 'score_asc': return a.total_score - b.total_score;
              case 'margin_desc': return b.margin_percent - a.margin_percent;
              case 'price_asc': return a.recommended_price_huf - b.recommended_price_huf;
              case 'price_desc': return b.recommended_price_huf - a.recommended_price_huf;
              default: return 0;
            }
          });
          return list;
        }, [runProducts, filter, sort]);

        const goProducts = useMemo(() => filteredProducts.filter(p => p.rating === 'GO'), [filteredProducts]);
        const maybeProducts = useMemo(() => filteredProducts.filter(p => p.rating === 'MAYBE'), [filteredProducts]);
        const skipProducts = useMemo(() => filteredProducts.filter(p => p.rating === 'SKIP'), [filteredProducts]);

        const toggleExpand = useCallback((id) => {
          setExpandedIds(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
          });
        }, []);

        const categories = useMemo(() => [...new Set(runProducts.map(p => p.category))], [runProducts]);

        const renderProductList = (products, sectionTitle, sectionClass) => {
          if (products.length === 0) return null;
          return (
            <div className={sectionClass}>
              {sectionTitle && <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">{sectionTitle}</h3>}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3" style={{ alignItems: 'start' }}>
                {products.map(p => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    productScores={DATA.scores.filter(s => s.product_id === p.id)}
                    criteria={DATA.criteria}
                    isExpanded={expandedIds.has(p.id)}
                    onToggle={() => toggleExpand(p.id)}
                  />
                ))}
              </div>
            </div>
          );
        };

        return (
          <div className="min-h-screen">
            {/* Header */}
            <header className="border-b border-gray-800 bg-bg-900/80 backdrop-blur sticky top-0 z-50">
              <div className="max-w-7xl mx-auto px-4 py-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-md bg-accent/20 flex items-center justify-center">
                      <span className="text-lg">🎯</span>
                    </div>
                    <div>
                      <h1 className="text-base font-bold text-gray-100 tracking-tight">Product Hunter HU</h1>
                      <p className="text-[10px] text-gray-500">Magyar piaci termekkereso</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* Run selector */}
                    <select
                      value={selectedRunId || ''}
                      onChange={e => setSelectedRunId(Number(e.target.value))}
                      className="bg-bg-800 border border-gray-700 text-gray-300 text-xs rounded-md px-3 py-1.5 focus:outline-none focus:border-accent"
                    >
                      {DATA.runs.map(r => (
                        <option key={r.id} value={r.id}>
                          {formatDate(r.created_at)} ({r.source})
                        </option>
                      ))}
                    </select>
                    {selectedRun && (
                      <div className="hidden sm:flex items-center gap-2 text-xs text-gray-400 bg-bg-800 px-3 py-1.5 rounded-md">
                        <span>{selectedRun.product_count} termek</span>
                        <span className="text-gray-600">|</span>
                        <span className="text-go">{selectedRun.go_count} GO</span>
                        <span className="text-maybe">{selectedRun.maybe_count} MAYBE</span>
                        <span className="text-skip">{selectedRun.skip_count} SKIP</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </header>

            {/* Main content */}
            <main className="max-w-7xl mx-auto px-4 py-6">
              {selectedRun && <SummaryPanel runProducts={runProducts} run={selectedRun} />}

              <FilterBar
                filter={filter}
                setFilter={setFilter}
                sort={sort}
                setSort={setSort}
                categories={categories}
              />

              <div className="space-y-6">
                {filter === 'ALL' ? (
                  <>
                    {renderProductList(goProducts, null, '')}
                    {renderProductList(maybeProducts, 'Megfontolandó', 'mt-6')}
                    {skipProducts.length > 0 && (
                      <div className="mt-6">
                        <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">Nem ajanlott</h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3" style={{ alignItems: 'start' }}>
                          {skipProducts.map(p => (
                            <ProductCard
                              key={p.id}
                              product={p}
                              productScores={DATA.scores.filter(s => s.product_id === p.id)}
                              criteria={DATA.criteria}
                              isExpanded={expandedIds.has(p.id)}
                              onToggle={() => toggleExpand(p.id)}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  renderProductList(filteredProducts, null, '')
                )}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-sm">Nincs talalt a szuronek megfelelo termek.</p>
                </div>
              )}
            </main>

            {/* Footer */}
            <footer className="border-t border-gray-800 mt-12 py-4">
              <div className="max-w-7xl mx-auto px-4 text-center text-[10px] text-gray-600">
                Product Hunter HU v1.0 · Generálva: {formatDate(DATA.generatedAt)}
              </div>
            </footer>
          </div>
        );
      }

      ReactDOM.createRoot(document.getElementById('root')).render(<App />);
    <\/script>
</body>
</html>`;

fs.writeFileSync(OUTPUT_PATH, html, 'utf8');
console.log(`Dashboard generálva: ${OUTPUT_PATH}`);
console.log(`Méret: ${(fs.statSync(OUTPUT_PATH).size / 1024).toFixed(1)} KB`);
