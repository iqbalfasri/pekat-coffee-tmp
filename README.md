# Pekat Coffee — Barista Assistant

Kalkulator rasio, timer seduh terpandu, perpustakaan resep, dan jurnal rasa untuk V60, AeroPress, French Press, Moka Pot, dan Cold Brew.

Mobile-first, satu tangan, dengan tema terang/gelap.

## Jalankan

```bash
npm install
cp .env.example .env   # isi DATABASE_URL, BETTER_AUTH_SECRET, RESEND_API_KEY
npm run dev
# buka http://localhost:4000
```

Jika port 4000 sedang dipakai, Vite memilih port berikutnya (mis. `4001`).

Di development (`NODE_ENV=development`), kode OTP ditulis ke console server dan email tidak dikirim, jadi login bisa dites tanpa membuka inbox. Di production OTP hanya dikirim lewat Resend.

## Build dan cek

```bash
npm run build     # produksi (Nitro, output .output/)
npm run preview
npm run lint      # oxlint
npm run typecheck # tsc --noEmit
npm test          # vitest
npm run fmt:check
```

CI menjalankan format, lint, typecheck, test, dan build.

## Stack

TanStack Start + TanStack Router, React 19, TypeScript, Vite 8, StyleX dengan tema Astryx `butter`, dan @phosphor-icons/react. Data lewat ServerFn (`createServerFn`) ke Drizzle ORM + LibSQL/SQLite. Autentikasi Better Auth dengan OTP email (Resend). Validasi input pakai Zod.

## Struktur singkat

- `src/routes/` — layar file-based: Home (`/`), onboarding, resep + detail/editor, timer seduh + hasil, riwayat, profil. Route API hanya auth (`/api/auth/$`).
- `src/functions/` — ServerFn per entitas: recipe, method, bean, brew. Semua mutasi butuh login dan ter-scope ke pemilik data.
- `src/lib/db/` — skema Drizzle, query per entitas, seed metode bawaan.
- `src/lib/contract/` — schema Zod input + tipe DTO. Field milik server (`id`, `userId`, `deletedAt`, timestamp) di-omit dari input client.
- `src/components/` — komponen UI, layout (`AppShell`, `BottomNav`, `TopBar`), merek, brew, resep, bean.
- `src/providers/` — `AppStoreProvider` (settings + onboarding + method kustom, persist di localStorage `pekat:v1`), `AuthProvider` (sheet OTP dimuat lazy), `ToastProvider`, `AppTheme`.
- `src/styles/tokens.stylex.ts` — token desain di atas tema Astryx.
- `src/hooks/useBrewTimer.ts` — mesin timer bertahap berbasis `performance.now()`.

Route baru ditambahkan sebagai file di `src/routes/`; jalankan `npm run generate-routes` bila perlu memperbarui `src/routeTree.gen.ts`.
