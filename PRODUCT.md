# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Penyeduh harian rumahan. Mereka menyeduh hampir setiap hari, sering dengan satu tangan di dapur, dan ingin cepat mulai tanpa mikir panjang. Mereka cenderung mengulang resep yang itu-itu saja.

## Product Purpose

Pekat Coffee adalah asisten barista rumahan: kalkulator rasio, timer seduh terpandu, perpustakaan resep, dan jurnal rasa untuk V60, AeroPress, French Press, Moka Pot, dan Cold Brew.

Sukses berarti pengguna dapat membuka home, langsung mulai menyeduh (idealnya mengulang seduhan terakhir), dan menyelesaikan seduhan dengan dipandu langkah demi langkah tanpa menghafal urutan maupun waktu tiap tahap.

## Positioning

Timer seduh terpandu langkah demi langkah adalah mekanisme pembedanya. Resep bukan untuk dibaca dari awal sampai akhir, melainkan dijalankan: app yang memandu tahap demi tahap sampai selesai, dengan rasio terhitung dan hasil tiap seduhan tercatat.

## Operating Context

- Mobile-first, satu tangan, dipakai di dapur rumah pada rutinitas harian.
- Lebar konten app maks. 430px (frame ponsel), dengan navigasi bawah tetap.
- Tema terang/gelap tersedia dan mengikuti sistem.
- Bahasa antarmuka: Bahasa Indonesia.

## Capabilities and Constraints

- Route: Home (`/`), onboarding, resep + detail/editor, timer seduh + hasil, riwayat, profil. Mutasi data butuh login dan ter-scope ke pemilik data.
- Metode seduh bawaan dan kustom milik pengguna sama-sama didukung.
- Keputusan desain yang dikonfirmasi: dunia visual baru dimulai dari home, lalu palet dan geometrinya dipromosikan ke seluruh modul atas permintaan pengguna (layout halaman lain tidak berubah). Detailnya tercatat di `DESIGN.md`.
- Keputusan desain yang dikonfirmasi: dari home, aksi mulai seduh — terutama mengulang seduhan terakhir — harus menjadi hal paling menonjol.
- Token yang dikonfirmasi: seluruh app hidup dari token semantik di `src/styles/tokens.stylex.ts` yang memetakan variabel CSS tema Astryx. Dunia baru untuk home harus menghormati batas ini kecuali batas itu sendiri dinyatakan berubah.

## Brand Commitments

- Nama produk: Pekat Coffee.
- Antarmuka berbahasa Indonesia.
- Aset merek yang ada: ikon V60 (favicon `src/routes/__root.tsx`), komponen `BrandMark` dan `MethodIcon` di `src/components/brand/`.

## Evidence on Hand

- Data nyata pengguna sendiri: resep, favorit, riwayat seduhan, dan penilaian rasa tersimpan per pengguna (Drizzle + LibSQL/SQLite).
- Metode bawaan ter-seed di `src/lib/db/seed/`; definisi metode di `src/data/methods`.
- Tidak ada testimoni, angka pengguna, atau klaim pemasaran yang boleh diasumsikan atau dibuat-buat. Halaman lain di luar cakupan pekerjaan home tidak boleh diklaim berubah.

## Product Principles

1. Seduh dimulai dari home, bukan dicari. Aksi berikutnya harus jelas dalam hitungan detik.
2. Pengulangan adalah jalur utama. Mengulang seduhan terakhir atau favorit lebih penting daripada menjelajah katalog.
3. Timer terpandu adalah janji produk. Home harus menjual dan membuktikan janji itu, bukan sekadar daftar metode.
4. Satu tangan di dapur. Target sentuh besar, teks terbaca sekilas, tanpa langkah perantara yang tidak perlu.
5. Riwayat rasa menutup loop. Hasil seduhan terakhir (termasuk penilaian) layak muncul sebagai konteks, bukan hiasan.

## Accessibility & Inclusion

Tidak ada standar formal yang dikonfirmasi. Perilaku yang sudah ada di codebase dan harus dipertahankan: target sentuh minimum 44px (`sizes.touch`, label navigasi), `prefers-reduced-motion` mematikan animasi global di `src/styles/global.css`, dan outline fokus `:focus-visible` untuk navigasi keyboard.
