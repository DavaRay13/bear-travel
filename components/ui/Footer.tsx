"use client"

import Link from "next/link"
// import SaragaLogo from "@/components/SaragaLogo";
import Image from "next/image"
import logo from "../../public/images/logo/logo-Bear-Trans-Footer.png"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-warm-800 bg-warm-950 text-white">
      {/* Subtle Ambient Radial Glow */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div className="absolute top-0 right-1/4 h-[500px] w-[500px] rounded-full bg-sagara-500/10 blur-[140px]" />
        <div className="absolute bottom-0 left-10 h-[400px] w-[400px] rounded-full bg-amber-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-16 pb-8 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Overview (4 Cols) */}
          <div className="space-y-4 lg:col-span-4">
            <Image src={logo} alt="Logo Bear Trans" width={190} />

            <p className="max-w-sm text-xs leading-relaxed text-warm-300 sm:text-sm">
              Layanan profesional shuttle travel harian, carter privat drop
              1-arah, sewa mobil + driver, dan pengiriman paket kilat sama-day
              door-to-door antar kota.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-extrabold text-amber-300">
                🏡 100% Door-to-Door
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-extrabold text-amber-300">
                ⚡ Garansi Pasti Berangkat
              </span>
            </div>
          </div>

          {/* Layanan Utama (3 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-xs font-black tracking-widest text-amber-400 uppercase">
              Layanan Utama
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "🚐 Travel Reguler Harian", href: "/layanan/reguler" },
                {
                  label: "🚖 Carter Drop Privat 1-Arah",
                  href: "/layanan/carter-drop",
                },
                {
                  label: "🚘 Carter Mobil + Driver",
                  href: "/layanan/carter-driver",
                },
                {
                  label: "📦 Titip Paket Kilat Same-Day",
                  href: "/layanan/paket-kilat",
                },
                { label: "🗺️ Rute & Destinasi Lengkap", href: "/rute" },
              ].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 text-xs font-medium text-warm-300 transition-colors hover:text-amber-300 sm:text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Media Sosial Instagram */}
          <div className="space-y-4 lg:col-span-2">
            <h4 className="mb-4 text-xs font-black tracking-widest text-amber-400 uppercase">
              Social Media
            </h4>
            <div className="pt-1">
              <a
                href="https://www.instagram.com/bear_trans_/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Bear Trans"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold text-warm-200 transition-all hover:border-amber-400/50 hover:bg-white/15 hover:text-amber-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-amber-400"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>@beartrans.official</span>
              </a>
            </div>
            <div className="pt-1">
              <a
                href="https://www.tiktok.com/@bear_trans_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok Bear Trans"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold text-warm-200 transition-all hover:border-amber-400/50 hover:bg-white/15 hover:text-amber-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-amber-400"
                  aria-hidden="true"
                >
                  <path d="M12.01 1.54c-6.93-.14-12.42 5.4-11.89 11.89.46 5.62 5.4 10.22 11.89 10.22 6.93.14 12.42-5.4 11.89-11.89-.46-5.62-5.4-10.21-11.89-10.22z" />
                  <path d="M16.55 7.54c-1.73-.03-3.45.17-5.11 1.11-1.29.73-2.37 1.84-3.08 3.17-.64 1.23-.85 2.7-.56 4.27.22 1.21.83 2.34 1.78 3.08 1.48 1.14 3.39.96 5.11.99 1.73.03 3.45-.17 5.11-1.11 1.29-.73 2.37-1.84 3.08-3.17.64-1.23.85-2.7.56-4.27-.22-1.21-.83-2.34-1.78-3.08-1.48-1.14-3.39-.96-5.11-.99z" />
                </svg>
                <span>@bear_trans_</span>
              </a>
            </div>
            <div className="pt-1">
              <a
                href="https://www.facebook.com/bear_trans_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Bear Trans"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold text-warm-200 transition-all hover:border-amber-400/50 hover:bg-white/15 hover:text-amber-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-amber-400"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
                <span>bear_trans_</span>
              </a>
            </div>
            <div className="pt-1">
              <a
                href="https://www.threads.net/@bear_trans_"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Threads Bear Trans"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold text-warm-200 transition-all hover:border-amber-400/50 hover:bg-white/15 hover:text-amber-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-amber-400"
                  aria-hidden="true"
                >
                  <path d="M21 12a9 9 0 0 1-9 9c-4.71 0-9-3.11-9-9s4.29-9 9-9 9 3.11 9 9z" />
                  <path d="M12 3a9 9 0 0 1 9 9c0 4.71-3.11 9-9 9-4.71 0-9-3.11-9-9s3.11-9 9-9z" />
                </svg>
                <span>@bear_trans_</span>
              </a>
            </div>
          </div>

          {/* Kontak Admin CS (3 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="mb-4 text-xs font-black tracking-widest text-amber-400 uppercase">
              Pemesanan &amp; CS Admin
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/6285781265806"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-600/90 px-4 py-2.5 text-xs font-extrabold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-500"
                >
                  <span>💬</span>
                  <span>WhatsApp CS: +62 857-8126-5806</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1 text-xs text-warm-300">
                <span className="text-amber-400">✉️</span>
                <a
                  href="mailto:saragawisata@gmail.com"
                  className="transition-colors hover:text-amber-300"
                >
                  beartrans@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-warm-300">
                <span className="text-amber-400">📍</span>
                <span className="text-justify">
                  Kantor Pusat Bear Trans: <br />
                  Jalan. Swasembada timur 20 no 34, RT 015 RW 005, Kel Kebon
                  bawang, kecamatan Tanjung Priok, Jakarta Utara. <br /> TLP/WA
                  :085781265806{" "}
                </span>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-warm-300">
                <span className="text-amber-400">📍</span>
                <span className="text-justify">
                  Kantor Cabang Bear Trans: <br />
                  Jl. Sejahtera, warudoyong, Dayeuhluhur, Kota Sukabumi. <br />{" "}
                  TLP/WA : 085770370368{" "}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Divider */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-warm-800/80 pt-6 sm:flex-row">
          <p className="text-center text-xs text-warm-400 sm:text-left">
            &copy; {currentYear} Bear Trans — Door to Door Travel. Semua hak
            dilindungi.
          </p>
          <div className="flex items-center gap-4 text-xs font-medium text-warm-400">
            <Link href="/" className="transition-colors hover:text-amber-300">
              Beranda
            </Link>
            <span>•</span>
            <Link
              href="/#tentang"
              className="transition-colors hover:text-amber-300"
            >
              Tentang Kami
            </Link>
            <span>•</span>
            <Link
              href="/cara-booking"
              className="transition-colors hover:text-amber-300"
            >
              Cara Booking
            </Link>
            <span>•</span>
            <Link
              href="/rute"
              className="transition-colors hover:text-amber-300"
            >
              Rute
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
