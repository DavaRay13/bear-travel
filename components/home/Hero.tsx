"use client"

import React, { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"

const heroSlides = [
  {
    image: "/images/cities/jakarta.jpg",
    title: "Jakarta",
  },
  {
    image: "/images/cities/bandung.jpg",
    title: "Bandung",
  },
  {
    image: "/images/cities/sukabumi.jpg",
    title: "Sukabumi",
  },
]

const services = [
  {
    id: "reguler",
    title: "Perjalanan Reguler",
    subtitle: "Shuttle travel door-to-door",
    badge: "Populer",
    badgeBg: "bg-sagara-600 text-white",
    icon: "🚐",
    href: "/layanan/reguler",
  },
  {
    id: "carter-drop",
    title: "Carter Drop Privat",
    subtitle: "Privat 1-arah bebas antre",
    badge: "Eksklusif",
    badgeBg: "bg-amber-500 text-sagara-950 font-black",
    icon: "🚖",
    href: "/layanan/carter-drop",
  },
  {
    id: "carter-driver",
    title: "Carter Mobil + Driver",
    subtitle: "Sewa harian & wisata",
    badge: "Harian",
    badgeBg: "bg-rose-600 text-white",
    icon: "🚘",
    href: "/layanan/carter-driver",
  },
  {
    id: "paket-kilat",
    title: "Titip Paket Kilat",
    subtitle: "Same-day 1 hari sampai",
    badge: "Kilat",
    badgeBg: "bg-emerald-600 text-white",
    icon: "📦",
    href: "/layanan/paket-kilat",
  },
]

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <section className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden bg-warm-100">
      {/* 100% Bright, Unfiltered Background Slider */}
      <div className="absolute inset-0 z-0">
        <div className="relative h-full w-full">
          {heroSlides.map((slide, idx) => (
            <div
              key={slide.image}
              className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${
                idx === activeSlide ? "z-10 opacity-100" : "z-0 opacity-0"
              }`}
              aria-hidden={idx !== activeSlide}
            >
              <Image
                src={slide.image}
                alt={`Layanan travel door-to-door Bear Trans rute kota ${slide.title}`}
                fill
                sizes="100vw"
                className="object-cover"
                loading={idx === 0 ? "eager" : "lazy"}
                fetchPriority={idx === 0 ? "high" : "auto"}
              />
              {/* Minimal top shadow for Navbar contrast only */}
              <div className="pointer-events-none absolute top-0 right-0 left-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
            </div>
          ))}
        </div>
      </div>

      {/* Top Banner Tagline (Minimal, Non-obstructive) */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 pt-28 text-center sm:px-6 sm:pt-32 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-sagara-950/80 px-4 py-2 text-xs font-extrabold text-white shadow-lg backdrop-blur-md">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-amber-400" />
          BEAR TRANS &amp; CARTER DOOR-TO-DOOR
        </div>

        {/* Short Impactful Tagline */}
        <h1 className="mx-auto mt-4 max-w-3xl text-3xl leading-tight font-black tracking-tight text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] sm:text-5xl">
          Perjalanan Antar Kota Langsung dari Pintu Rumah Anda
        </h1>
        <p className="mx-auto mt-2 max-w-lg text-xs font-bold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-base">
          Pilihan tepat untuk shuttle travel reguler, carter privat, dan kirim
          paket kilat.
        </p>
      </div>

      {/* Bottom Floating Glass Services Panel (Clear photo visible in middle!) */}
      <div className="relative z-20 mx-auto mt-auto w-full max-w-6xl px-4 py-4 pb-8 sm:px-6 sm:pb-12 lg:px-8">
        <div className="rounded-3xl border border-white/60 bg-white/90 p-4 shadow-2xl backdrop-blur-xl sm:p-5">
          <div className="mb-3 flex items-center justify-between px-2">
            <h2 className="sr-only">Layanan Utama Bear Trans</h2>
            <span className="flex items-center gap-1.5 text-[11px] font-black tracking-widest text-sagara-800 uppercase">
              <span>✨</span> Layanan Utama BEAR TRANS
            </span>
            <span className="inline-block text-[10px] font-bold text-warm-500">
              Pilih salah satu layanan untuk lihat detail &amp; pesan
            </span>
          </div>

          {/* 4 Interactive Service Option Buttons */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {services.map((s) => (
              <Link
                key={s.id}
                href={s.href}
                className="group flex flex-col justify-between rounded-2xl border border-warm-200/90 bg-white p-3.5 shadow-sm transition-all duration-300 hover:border-sagara-400 hover:bg-sagara-50 hover:shadow-lg"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-2xl transition-transform group-hover:scale-110">
                      {s.icon}
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[9px] ${s.badgeBg} tracking-wider uppercase`}
                    >
                      {s.badge}
                    </span>
                  </div>
                  <h3 className="text-xs font-extrabold text-warm-900 transition-colors group-hover:text-sagara-700 sm:text-sm">
                    {s.title}
                  </h3>
                  <p className="mt-1 line-clamp-1 text-[10px] leading-tight text-warm-500">
                    {s.subtitle}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-warm-100 pt-2 text-[11px] font-extrabold text-sagara-700 group-hover:text-amber-600">
                  <span>Lihat Detail</span>
                  <span className="transition-transform group-hover:translate-x-1">
                    ➔
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Slide Pagination Indicator */}
        <div className="relative z-30 mt-4 flex justify-center gap-2">
          {heroSlides.map((slide, idx) => (
            <button
              key={slide.title}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Tampilkan slide ${slide.title}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === activeSlide
                  ? "w-7 bg-amber-400"
                  : "w-2.5 bg-white/60 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
