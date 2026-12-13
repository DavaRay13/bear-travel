# Bear Trans / Saraga Wisata Web Client

Aplikasi web pemesanan travel antar kota door-to-door berbasis Next.js 16, React 19, Tailwind CSS v4, dan shadcn/ui.

## Fitur Utama

- **Beranda**: Hero dengan pencarian rute, Value Proposition, Cara Pemesanan, Rute Terpopuler, Destinasi Interaktif, dan CTA WhatsApp.
- **Layanan**: Travel Reguler, Carter Drop Privat, Carter + Driver, dan Paket Kilat.
- **Pemesanan**: Formulir pemesanan dan pembuatan tiket WhatsApp otomatis.

## Instalasi & Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Script Tersedia

- `npm run dev` — Menjalankan development server.
- `npm run build` — Build aplikasi untuk production.
- `npm run start` — Menjalankan hasil build production.
- `npm run typecheck` — Pemeriksaan tipe TypeScript (`tsc --noEmit`).
- `npm run lint` — Pemeriksaan kualitas kode dengan ESLint.
- `npm run format` — Format kode TypeScript/TSX dengan Prettier.

## Environment Variables

Saat ini aplikasi berjalan sepenuhnya di sisi client tanpa backend atau database eksternal, sehingga tidak memerlukan file `.env`.
