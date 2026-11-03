# Pekat Coffee — Barista Assistant

Kalkulator rasio, timer seduh terpandu, perpustakaan resep, dan jurnal rasa untuk V60, AeroPress, French Press, Moka Pot, dan Cold Brew.

Mobile-first, satu tangan, dengan tema terang/gelap. Semua data tersimpan lokal di perangkat lewat `localStorage` — tanpa akun dan tanpa server.

## Jalankan

```bash
npm install
npm run dev
# buka http://localhost:3000
```

Jika port 3000 sedang dipakai, Vite memilih port berikutnya (mis. `3001`).

## Build

```bash
npm run build
npm run preview
```

## Stack

TanStack Start + TanStack Router, React 19, TypeScript, Vite 8, StyleX, dan @phosphor-icons/react. Font Inter dan Space Grotesk di-host sendiri lewat Fontsource.

## Struktur singkat

- `src/routes/` — layar: Home, onboarding, resep, detail, editor, timer, hasil, riwayat, profil.
- `src/components/` — komponen UI, layout, merek, dan brew.
- `src/styles/tokens.stylex.ts` — token desain; `themes.stylex.ts` — tema gelap.
- `src/providers/AppStoreProvider.tsx` — state aplikasi dan persistensi `localStorage`.
- `src/lib/useBrewTimer.ts` — mesin timer bertahap.

Route baru ditambahkan sebagai file di `src/routes/`; jalankan `npm run generate-routes` bila perlu memperbarui `src/routeTree.gen.ts`.
