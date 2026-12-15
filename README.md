# Fără să te pierzi pe tine · landing

Landingul evenimentului Teodora Mețiu × Vera Lozovanu-Guțu, 27–28 februarie 2027, Chișinău.
Vite + React + Supabase, gata de importat în Lovable.

## Unde e ce

| ce schimbi | fișierul |
|---|---|
| textele, pozele, ordinea secțiunilor | `src/landing/markup.html` |
| culorile, fonturile, dimensiunile | `src/landing/landing.css` |
| animațiile, meniul, formularul, oferta promo | `src/landing/landing.js` |
| salvarea înscrierii în baza de date | `src/lib/inscriere.ts` |
| tabelul de înscrieri | `supabase/migrations/20261215000000_inscrieri_teodora.sql` |
| pozele și fonturile | `public/img`, `public/fonts` |

## Pașii în Lovable

1. Importă repo-ul în Lovable.
2. Conectează Supabase din Lovable (Integrations → Supabase). Lovable pune singur cheile în proiect.
3. Rulează migrarea din `supabase/migrations` (Lovable o propune, sau o lipești în SQL Editor din Supabase).
4. Fă o înscriere de test și verifică rândul în tabelul `inscrieri_teodora`.

Până nu e conectat Supabase, formularul afișează „Nu s-a trimis. Mai încearcă o dată.”
E făcut așa intenționat: nimeni nu primește pagina de mulțumire dacă înscrierea nu s-a salvat.

## Formularul

Orice buton cu clasa `js-form` deschide pop-up-ul.
- `data-tarif="329"` sau `"449"` bifează tariful;
- `data-plata="avans"` (100 €) sau `"integral"` bifează felul plății.

Câmpuri salvate: `nume`, `telefon`, `email`, `instagram` (opțional), `tarif`, `plata`, `sursa` (URL-ul cu UTM-uri).
Pentru Anastasia tabelul mai are `contactat`, `achitat` (nimic / avans / integral) și `nota`.

Vizitatorii pot doar să insereze rânduri. Citirea e permisă doar din panoul Supabase (sau dintr-o pagină de admin cu login, dacă o faceți).

După trimitere se deschide pagina de mulțumire, la adresa `#multumim` (bună pentru pixelul Meta „Lead”).

## Oferta pentru primii veniți

E pornită: 299 € în loc de 329 € și 399 € în loc de 449 €, timp de 48 de ore.
În `src/landing/landing.js`, caută `const PROMO`:

```js
const PROMO = { locuri: 15, ore: 48, start: "2026-12-15T20:22:00+02:00", pret: { 329: 299, 449: 399 } };
```

`start` e momentul din care curg cele 48 de ore. La lansarea campaniei puneți data și ora lansării.
Cât timp e activă, apar: banda roșie „Preț special pentru primele 15 locuri”, cronometrul (ore, minute, secunde, cu bara
care se golește) și prețul vechi tăiat pe carduri, în bara de jos și în formular.
În baza de date `tarif` rămâne `329` / `449` (codul pachetului), nu prețul plătit. După 48 de ore, oferta dispare singură și revin prețurile întregi.
Numărătoarea nu știe câte locuri s-au ocupat: când se termină cele 15, puneți `start: null`.

## Local

```bash
npm install
npm run dev
```

Fontul OT Miniature e în `public/fonts`. Verificați licența lui înainte ca repo-ul să devină public.
