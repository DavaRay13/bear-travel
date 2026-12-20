"use client"

import Link from "next/link"
import Image from "next/image"
import dynamic from "next/dynamic"
import { usePathname } from "next/navigation"
import logo from "../../public/images/logo/logo-Bear-Trans-Footer.png"
import {
  BUSINESS_ADDRESS_SUKABUMI_FULL,
  BUSINESS_EMAIL,
  BUSINESS_MAPS_URL,
  BUSINESS_PHONE_SUKABUMI_DISPLAY,
  SITE_NAME,
} from "@/lib/site"

const LocationMap = dynamic(() => import("@/components/ui/LocationMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-white/15 bg-warm-900/90 text-xs font-medium text-warm-300 sm:h-72">
      Memuat peta lokasi...
    </div>
  ),
})

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const pathname = usePathname()
  const isHomePage = pathname === "/"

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
            <Image src={logo} alt="Logo Bear Trans Tour & Travel" width={190} />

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
            <p className="mb-4 text-xs font-black tracking-widest text-amber-400 uppercase">
              Layanan Utama
            </p>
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
            <p className="mb-4 text-xs font-black tracking-widest text-amber-400 uppercase">
              Social Media
            </p>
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
                  width="20"
                  height="20"
                  fill="none"
                >
                  <defs>
                    <radialGradient
                      id="igOutlineGrad"
                      cx="30%"
                      cy="107%"
                      r="150%"
                    >
                      <stop offset="0%" stop-color="#fdf497" />
                      <stop offset="5%" stop-color="#fdf497" />
                      <stop offset="45%" stop-color="#fd5949" />
                      <stop offset="60%" stop-color="#d6249f" />
                      <stop offset="90%" stop-color="#285AEB" />
                    </radialGradient>
                  </defs>
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    ry="5"
                    stroke="url(#igOutlineGrad)"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                    stroke="url(#igOutlineGrad)"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1.2"
                    fill="url(#igOutlineGrad)"
                  />
                </svg>
                <span>@beartrans.official</span>
              </a>
            </div>
            <div className="pt-1">
              <a
                href="https://www.tiktok.com/@mhmmd_iyan_?_r=1&_t=ZS-9CDqzIiiEIW"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok Bear Trans"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold text-warm-200 transition-all hover:border-amber-400/50 hover:bg-white/15 hover:text-amber-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id="ttFrameGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stop-color="#25F4EE" />
                      <stop offset="100%" stop-color="#FE2C55" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    ry="5"
                    stroke="url(#ttFrameGrad)"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />

                  <path
                    d="M13.5 6.3V14.3C13.5 15.96 12.16 17.3 10.5 17.3C8.84 17.3 7.5 15.96 7.5 14.3C7.5 12.64 8.84 11.3 10.5 11.3M13.5 6.3C13.8 8.3 15.3 9.8 17.3 10"
                    stroke="#25F4EE"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />

                  <path
                    d="M14.3 6.8V14.8C14.3 16.46 12.96 17.8 11.3 17.8C9.64 17.8 8.3 16.46 8.3 14.8C8.3 13.14 9.64 11.8 11.3 11.8M14.3 6.8C14.6 8.8 16.1 10.3 18.1 10.5"
                    stroke="#FE2C55"
                    stroke-width="1.8"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span>@bear_trans_</span>
              </a>
            </div>
            <div className="pt-1">
              <a
                href="https://web.facebook.com/muhammad.iyan.90475/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Bear Trans"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold text-warm-200 transition-all hover:border-amber-400/50 hover:bg-white/15 hover:text-amber-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id="fbOutlineClean"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stop-color="#18ACFE" />
                      <stop offset="100%" stop-color="#0163E0" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    ry="5"
                    stroke="url(#fbOutlineClean)"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M16 8H14C12.9 8 12 8.9 12 10V22M9.5 13.5H15.5"
                    stroke="url(#fbOutlineClean)"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span>bear_trans_</span>
              </a>
            </div>
            <div className="pt-1">
              <a
                href="https://www.threads.com/@bear_trans___"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Threads Bear Trans"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-bold text-warm-200 transition-all hover:border-amber-400/50 hover:bg-white/15 hover:text-amber-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id="threadsWhiteGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stop-color="#FFFFFF" />
                      <stop offset="60%" stop-color="#F4F4F5" />
                      <stop offset="100%" stop-color="#D4D4D8" />
                    </linearGradient>
                  </defs>

                  <rect
                    x="2"
                    y="2"
                    width="20"
                    height="20"
                    rx="5"
                    ry="5"
                    stroke="url(#threadsWhiteGrad)"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />

                  <path
                    d="M16.8 11.4C16.7 8.4 14.7 6.5 12 6.5C8.8 6.5 6.8 8.8 6.8 12C6.8 15.2 8.9 17.5 12.2 17.5C14.3 17.5 15.8 16.6 16.6 15.2"
                    stroke="url(#threadsWhiteGrad)"
                    stroke-width="1.85"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                  <path
                    d="M14.2 11.8C14.2 13.3 13.2 14.3 11.8 14.3C10.5 14.3 9.6 13.4 9.6 12.1C9.6 10.8 10.5 9.9 11.8 9.9C13.2 9.9 14.2 10.8 14.2 12.2V13.4C14.2 14.3 14.7 14.9 15.5 14.9C16.3 14.9 16.9 14.1 16.9 12.7C16.9 12.2 16.85 11.8 16.8 11.4"
                    stroke="url(#threadsWhiteGrad)"
                    stroke-width="1.85"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span>@bear_trans_</span>
              </a>
            </div>
          </div>

          {/* Kontak Admin CS (3 Cols) */}
          <div className="lg:col-span-3">
            <p className="mb-4 text-xs font-black tracking-widest text-amber-400 uppercase">
              Pemesanan &amp; CS Admin
            </p>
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
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="transition-colors hover:text-amber-300"
                >
                  {BUSINESS_EMAIL}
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
                  {BUSINESS_ADDRESS_SUKABUMI_FULL} <br /> TLP/WA :{" "}
                  {BUSINESS_PHONE_SUKABUMI_DISPLAY}
                </span>
              </li>
              <li className="pt-1">
                <a
                  href={BUSINESS_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-400/35 bg-white/10 px-3.5 py-2 text-xs font-bold text-amber-300 transition-all hover:border-amber-400 hover:bg-amber-400 hover:text-sagara-950"
                >
                  <span>🗺️</span>
                  <span>Lihat Lokasi di Google Maps</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive Leaflet Map (Homepage Footer only) */}
        {isHomePage && (
          <div className="mb-10 rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:p-6">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
              <div className="space-y-3 lg:col-span-5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-[10px] font-black tracking-widest text-amber-300 uppercase">
                  📍 LOKASI KAMI
                </span>
                <p className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  Lokasi {SITE_NAME}
                </p>
                <p className="text-xs leading-relaxed text-warm-300 sm:text-sm">
                  {BUSINESS_ADDRESS_SUKABUMI_FULL}
                </p>
                <p className="text-xs font-semibold text-warm-200">
                  TLP/WA: {BUSINESS_PHONE_SUKABUMI_DISPLAY}
                </p>
                <div className="pt-1">
                  <a
                    href={BUSINESS_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-sagara-950 shadow-md transition-all hover:bg-amber-300 active:scale-[0.98]"
                  >
                    <span>🗺️</span>
                    <span>Lihat Lokasi di Google Maps</span>
                  </a>
                </div>
              </div>
              <div className="lg:col-span-7">
                <LocationMap heightClassName="h-64 sm:h-72" zoom={15} />
              </div>
            </div>
          </div>
        )}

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
