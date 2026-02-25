---
name: ideas
description: "Termékjelölt ötletlista generálás (50-150 jelölt), STOP-lista szűréssel"
---

# /ideas – Ötletlista generálás

## Cél
50-150 trendi termékjelölt generálása a magyar piacra, STOP-lista szűréssel, kategória-diverzitással.

## Bemenet
Nincs külső bemenet – tudás-alapú generálás (LLM saját ismeretei alapján).

## Kimenet
- `data/candidates.jsonl` — soronként 1 JSON objektum
- `reports/ideas.md` — összefoglaló riport

## candidates.jsonl mezők
```json
{
  "id": "c-001",
  "name": "Termék neve magyarul",
  "nameOriginal": "Product Name English",
  "category": "Kategória",
  "description": "Rövid leírás (2-3 mondat)",
  "estimatedPriceUsd": { "min": 5, "max": 10 },
  "estimatedSellingPriceHuf": 8900,
  "sourcePlatform": "Alibaba",
  "sourceUrl": null,
  "tags": ["tag1", "tag2"],
  "stopReason": null,
  "confidence": "medium",
  "discoveryMethod": "llm-ideas",
  "addedAt": "2026-02-24"
}
```

## Workflow

1. **Brainstorm**: Generálj 50-150 termékjelöltet az alábbi forrás-logikával:
   - TikTok/Instagram trendi termékek (WOW-faktor, virális potenciál)
   - Amazon US/EU Best Seller listák alapján
   - Alibaba/AliExpress új termékkategóriák
   - Szezonális lehetőségek (közelgő szezon)
   - Életmód trendek (wellness, eco, smart home, pet care)

2. **STOP-lista szűrés**: Minden jelöltet ellenőrizz a `.claude/rules/10-stoplist.md` alapján
   - Ha kizárt: `stopReason` kitöltése, `confidence: "none"`
   - Ha határeset: `stopReason: null`, de leírásban jelezni

3. **Kategória diverzitás**: Minimum 8 különböző kategória legyen képviselve:
   - Kert & Szabadtér, Lakásdekor, Gadget, Kisállat, Konyha, Fürdőszoba, Egészség & Fitness, Iroda & Tech, Autós kiegészítő, Szerszám & DIY, Divat kiegészítő, Gyerek & Baba

4. **JSONL generálás**: Írd ki a `data/candidates.jsonl` fájlba

5. **Riport**: Készítsd el a `reports/ideas.md` összefoglalót:
   - Összes jelölt száma, ebből STOP-listás
   - Kategória eloszlás
   - Top 10 legígéretesebb (szubjektív rangsor)

## Fontos szabályok

- NEM használ böngészőt – kizárólag LLM tudás alapján dolgozik
- A `confidence` mező értékei: `high`, `medium`, `low`, `none` (none = STOP-listás)
- A `candidate_id` formátum: `c-001`, `c-002`, ... (3 jegyű, zero-padded)
- UTF-8 kódolás, BOM nélkül
