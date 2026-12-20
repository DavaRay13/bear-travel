"use client"

import React, { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, MapPin, Sparkles, Clock, Navigation } from "lucide-react"

interface Destination {
  city: string
  duration: string
  frequency: string
  priceNote: string
}

interface CityOrigin {
  id: string
  name: string
  tagline: string
  image: string
  badge: string
  destinations: Destination[]
}

const section1Cities: CityOrigin[] = [
  {
    id: "bandung",
    name: "Keberangkatan Bandung",
    tagline:
      "Hub utama perjalanan door-to-door ke Jakarta, Bandara Soetta, Sukabumi, & kota-kota besar.",
    image: "/images/cities/bandung.jpg",
    badge: "Hub Utama",
    destinations: [
      {
        city: "Jakarta",
        duration: "3 jam",
        frequency: "Setiap 1 Jam",
        priceNote: "Paling Populer",
      },
      {
        city: "Bandara Soekarno Hatta",
        duration: "3.5 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Shuttle Bandara",
      },
      {
        city: "Sukabumi",
        duration: "3.5 jam",
        frequency: "4 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bogor",
        duration: "3 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bekasi",
        duration: "2.5 jam",
        frequency: "Setiap 1.5 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Cianjur",
        duration: "2 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Semarang",
        duration: "5.5 jam",
        frequency: "Setiap 3 Jam",
        priceNote: "Interkota",
      },
      {
        city: "Solo",
        duration: "6 jam",
        frequency: "Setiap 3 Jam",
        priceNote: "Eksekutif",
      },
      {
        city: "Pekalongan",
        duration: "4.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Tegal",
        duration: "4.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Pemalang",
        duration: "5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "jakarta",
    name: "Keberangkatan Jakarta",
    tagline:
      "Layanan jemput langsung dari rumah area Jabodetabek menuju Bandung, Bogor, & Jawa Tengah.",
    image: "/images/cities/jakarta.jpg",
    badge: "Ibukota",
    destinations: [
      {
        city: "Bandung",
        duration: "3 jam",
        frequency: "Setiap 1 Jam",
        priceNote: "Paling Populer",
      },
      {
        city: "Bandara Soekarno Hatta",
        duration: "45 menit",
        frequency: "Setiap 30 Menit",
        priceNote: "Express",
      },
      {
        city: "Sukabumi",
        duration: "4 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bogor",
        duration: "1.5 jam",
        frequency: "Setiap 1 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bekasi",
        duration: "1 jam",
        frequency: "Setiap 30 Menit",
        priceNote: "Door-to-Door",
      },
      {
        city: "Sukabumi",
        duration: "3.5 jam",
        frequency: "4 Keberangkatan / hari",
        priceNote: "Executive",
      },
      {
        city: "Semarang",
        duration: "8 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Eksekutif",
      },
      {
        city: "Solo",
        duration: "9 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Eksekutif",
      },
      {
        city: "Pekalongan",
        duration: "7 jam",
        frequency: "Setiap 5 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Tegal",
        duration: "7 jam",
        frequency: "Setiap 5 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Pemalang",
        duration: "7.5 jam",
        frequency: "Setiap 5 Jam",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "bandara-soetta",
    name: "Bandara Soekarno Hatta",
    image: "/images/cities/bandara-soetta.jpg",
    tagline:
      "Shuttle privat & reguler langsung dari Terminal 1, 2, & 3 Soetta menuju kota tujuan Anda.",
    badge: "Bandara Express",
    destinations: [
      {
        city: "Bandung",
        duration: "3.5 jam",
        frequency: "Setiap 1 Jam",
        priceNote: "Shuttle Langsung",
      },
      {
        city: "Sukabumi",
        duration: "4.5 jam",
        frequency: "3 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bogor",
        duration: "1.5 jam",
        frequency: "Setiap 1 Jam",
        priceNote: "Express",
      },
      {
        city: "Bekasi",
        duration: "1.5 jam",
        frequency: "Setiap 1 Jam",
        priceNote: "Express",
      },
      {
        city: "Cianjur",
        duration: "3.5 jam",
        frequency: "3 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "sukabumi",
    name: "Keberangkatan Sukabumi",
    image: "/images/cities/sukabumi.jpg",
    tagline:
      "Travel eksekutif jemput alamat dari Sukabumi ke Bandung, Jakarta, & Bandara Soetta.",
    badge: "Jawa Barat",
    destinations: [
      {
        city: "Bandung",
        duration: "3.5 jam",
        frequency: "4 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
      {
        city: "Jakarta",
        duration: "4 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bandara Soekarno Hatta",
        duration: "4.5 jam",
        frequency: "3 Keberangkatan / hari",
        priceNote: "Shuttle Direct",
      },
      {
        city: "Bogor",
        duration: "2 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Cianjur",
        duration: "1.5 jam",
        frequency: "Setiap 1.5 Jam",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "bogor",
    name: "Keberangkatan Bogor",
    image: "/images/cities/bogor.jpg",
    tagline:
      "Perjalanan nyaman dari Kota Hujan ke Bandung, Jakarta, & Bandara Soekarno Hatta.",
    badge: "Kota Hujan",
    destinations: [
      {
        city: "Bandung",
        duration: "3 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Jakarta",
        duration: "1.5 jam",
        frequency: "Setiap 1 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bandara Soekarno Hatta",
        duration: "1.5 jam",
        frequency: "Setiap 1 Jam",
        priceNote: "Shuttle Direct",
      },
      {
        city: "Sukabumi",
        duration: "2 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "bekasi",
    name: "Keberangkatan Bekasi",
    image: "/images/cities/bekasi.jpg",
    tagline:
      "Travel cepat dari Bekasi ke Bandung, Bandara Soetta, & rute favorit lainnya.",
    badge: "Jabodetabek",
    destinations: [
      {
        city: "Bandung",
        duration: "2.5 jam",
        frequency: "Setiap 1.5 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Jakarta",
        duration: "1 jam",
        frequency: "Setiap 30 Menit",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bandara Soekarno Hatta",
        duration: "1.5 jam",
        frequency: "Setiap 1 Jam",
        priceNote: "Express",
      },
      {
        city: "Sukabumi",
        duration: "3 jam",
        frequency: "3 Keberangkatan / hari",
        priceNote: "Executive",
      },
    ],
  },
]

const section2Cities: CityOrigin[] = [
  {
    id: "semarang",
    name: "Keberangkatan Semarang",
    tagline:
      "Travel door-to-door dari Semarang ke Solo, Pekalongan, Tegal, Pemalang, Bandung, & Jakarta.",
    image: "/images/cities/semarang.jpg",
    badge: "Kota Lumpia",
    destinations: [
      {
        city: "Bandung",
        duration: "5.5 jam",
        frequency: "Setiap 3 Jam",
        priceNote: "Interkota",
      },
      {
        city: "Jakarta",
        duration: "8 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Eksekutif",
      },
      {
        city: "Solo",
        duration: "2 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Pekalongan",
        duration: "1.5 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Tegal",
        duration: "1.5 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Pemalang",
        duration: "1 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "solo",
    name: "Keberangkatan Solo",
    tagline:
      "Perjalanan nyaman dari Solo ke Semarang, Pekalongan, Tegal, Pemalang, Bandung, & Jakarta.",
    image: "/images/cities/solo.jpg",
    badge: "Krata",
    destinations: [
      {
        city: "Bandung",
        duration: "6 jam",
        frequency: "Setiap 3 Jam",
        priceNote: "Eksekutif",
      },
      {
        city: "Jakarta",
        duration: "9 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Eksekutif",
      },
      {
        city: "Semarang",
        duration: "2 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Pekalongan",
        duration: "2.5 jam",
        frequency: "Setiap 3 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Tegal",
        duration: "3 jam",
        frequency: "Setiap 3 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Pemalang",
        duration: "2.5 jam",
        frequency: "Setiap 3 Jam",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "pekalongan",
    name: "Keberangkatan Pekalongan",
    tagline:
      "Travel dari Pekalongan ke Semarang, Solo, Tegal, Pemalang, Bandung, & Jakarta.",
    image: "/images/cities/pekalongan.jpg",
    badge: "Kota Batik",
    destinations: [
      {
        city: "Bandung",
        duration: "4.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Jakarta",
        duration: "7 jam",
        frequency: "Setiap 5 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Semarang",
        duration: "1.5 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Solo",
        duration: "2.5 jam",
        frequency: "Setiap 3 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Tegal",
        duration: "1 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Pemalang",
        duration: "1 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "tegal",
    name: "Keberangkatan Tegal",
    tagline:
      "Perjalanan cepat dari Tegal ke Semarang, Solo, Pekalongan, Pemalang, Bandung, & Jakarta.",
    image: "/images/cities/tegal.jpg",
    badge: "Pantai",
    destinations: [
      {
        city: "Bandung",
        duration: "4.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Jakarta",
        duration: "7 jam",
        frequency: "Setiap 5 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Semarang",
        duration: "1.5 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Solo",
        duration: "3 jam",
        frequency: "Setiap 3 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Pekalongan",
        duration: "1 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Pemalang",
        duration: "1 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "pemalang",
    name: "Keberangkatan Pemalang",
    tagline:
      "Travel door-to-door dari Pemalang ke Semarang, Solo, Pekalongan, Tegal, Bandung, & Jakarta.",
    image: "/images/cities/pemalang.jpg",
    badge: "Pantai Utara",
    destinations: [
      {
        city: "Bandung",
        duration: "5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Jakarta",
        duration: "7.5 jam",
        frequency: "Setiap 5 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Semarang",
        duration: "1 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Solo",
        duration: "2.5 jam",
        frequency: "Setiap 3 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Pekalongan",
        duration: "1 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Tegal",
        duration: "1 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
    ],
  },
]

export default function PopularRoutes() {
  const [activeSection, setActiveSection] = useState<1 | 2>(1)
  const [activeTab, setActiveTab] = useState<CityOrigin>(section1Cities[0])
  const [hoveredTab, setHoveredTab] = useState<string | null>(null)

  const activeCities = activeSection === 1 ? section1Cities : section2Cities
  // Reset activeTab ke city pertama saat pindah section jika tidak ada di section aktif
  if (!activeCities.some((c) => c.id === activeTab.id)) {
    setActiveTab(activeCities[0])
  }
  const activeCity = activeCities.find((c) => c.id === hoveredTab) || activeTab

  return (
    <section
      className="relative overflow-hidden bg-white py-16 sm:py-24"
      id="rute-populer"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-8 text-center sm:mb-12 lg:text-left">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-sagara-200 bg-sagara-100 px-3.5 py-1.5 text-xs font-extrabold tracking-widest text-sagara-800 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            KATALOG RUTE PIPELINES
          </span>
          <h2 className="text-2xl font-black tracking-tight text-warm-950 sm:text-4xl lg:text-5xl">
            Rute Terpopuler Bear Trans
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-warm-500 sm:text-base">
            Pilih kota asal keberangkatan untuk melihat foto destinasi dan
            pilihan rute favorit dengan layanan Door-to-Door.
          </p>

          {/* Section Toggle */}
          <div className="mt-6 flex items-center gap-2 lg:mt-8">
            <button
              onClick={() => setActiveSection(1)}
              className={`rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
                activeSection === 1
                  ? "border-sagara-700 bg-sagara-700 text-white shadow-sm"
                  : "border-warm-200 bg-warm-50 text-warm-700 hover:bg-warm-100"
              }`}
            >
              Section 1: Jabodetabek & Jawa Barat
            </button>
            <button
              onClick={() => setActiveSection(2)}
              className={`rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
                activeSection === 2
                  ? "border-sagara-700 bg-sagara-700 text-white shadow-sm"
                  : "border-warm-200 bg-warm-50 text-warm-700 hover:bg-warm-100"
              }`}
            >
              Section 2: Pesisir Utara Jawa
            </button>
          </div>
        </div>

        {/* MOBILE & TABLET LAYOUT (< lg screen): Horizontal Tab Bar + Integrated Image-Description Card */}
        <div className="block lg:hidden">
          {/* Horizontal Scrollable Tabs */}
          <div className="-mx-3 mb-3 no-scrollbar flex snap-x items-center gap-1 overflow-x-auto px-3 pb-2">
            {activeCities.map((city) => {
              const isActive = activeCity.id === city.id
              return (
                <button
                  key={city.id}
                  onClick={() => {
                    setActiveTab(city)
                    setHoveredTab(null)
                  }}
                  className={`flex shrink-0 cursor-pointer snap-start items-center gap-1.5 rounded-xl border px-3 py-2 text-[10px] font-bold whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "border-sagara-700 bg-sagara-700 text-white shadow-sm shadow-sagara-900/20"
                      : "border-warm-200 bg-warm-50 text-warm-700 hover:bg-warm-100"
                  }`}
                >
                  <MapPin
                    className={`h-3 w-3 ${isActive ? "text-amber-300" : "text-sagara-600"}`}
                  />
                  <span>{city.name.replace("Keberangkatan ", "")}</span>
                  <span
                    className={`rounded-full px-1 py-0.5 text-[8px] font-bold ${
                      isActive
                        ? "bg-amber-400 text-sagara-950"
                        : "bg-warm-200 text-warm-600"
                    }`}
                  >
                    {city.destinations.length}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Integrated Image & Description Mobile Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCity.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="overflow-hidden rounded-3xl border border-warm-200 bg-white shadow-xl"
            >
              {/* Photo Header with Badges & Overlay */}
              <div className="relative h-56 w-full overflow-hidden bg-warm-900 sm:h-72">
                <Image
                  src={activeCity.image}
                  alt={`Rute travel door-to-door Bear Trans ${activeCity.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-950/95 via-warm-950/40 to-transparent" />

                {/* Badges on Top */}
                <div className="absolute top-3.5 right-3.5 left-3.5 flex items-center justify-between">
                  <span className="rounded-full border border-amber-400/30 bg-sagara-950/80 px-3 py-1 text-[10px] font-black tracking-wider text-amber-300 uppercase shadow backdrop-blur-md">
                    {activeCity.badge}
                  </span>
                  <span className="rounded-full border border-white/20 bg-black/60 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-md">
                    {activeCity.destinations.length} Rute Tersedia
                  </span>
                </div>

                {/* City Title Overlay at Bottom of Photo */}
                <div className="absolute right-4 bottom-4 left-4 text-white">
                  <span className="mb-0.5 block text-[10px] font-extrabold tracking-widest text-amber-400 uppercase">
                    Kota Asal Keberangkatan
                  </span>
                  <h3 className="flex items-center gap-2 text-xl font-black tracking-tight text-white sm:text-2xl">
                    <MapPin className="h-5 w-5 shrink-0 text-amber-400" />
                    {activeCity.name}
                  </h3>
                </div>
              </div>

              {/* Connected Description & Routes Area */}
              <div className="space-y-3 bg-warm-50/60 p-3 sm:p-4">
                <p className="rounded-2xl border border-warm-200/80 bg-white p-3 text-[10px] leading-relaxed font-medium text-warm-700 shadow-xs sm:text-sm">
                  {activeCity.tagline}
                </p>

                <div>
                  <span className="mb-2 block flex items-center gap-1 text-[10px] font-black tracking-widest text-warm-600 uppercase">
                    <Navigation className="h-3 w-3 text-sagara-600" />
                    Pilih Rute Tujuan:
                  </span>

                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeCity.destinations.map((dest) => (
                      <Link
                        key={dest.city}
                        href={`/booking?origin=${encodeURIComponent(activeCity.name.replace("Keberangkatan ", ""))}&destination=${encodeURIComponent(dest.city)}`}
                        className="group flex cursor-pointer items-center justify-between rounded-xl border border-warm-200 bg-white p-3 text-warm-900 shadow-xs transition-all duration-200 hover:border-sagara-700 hover:bg-sagara-700 hover:text-white hover:shadow-md active:scale-[0.98]"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] leading-tight font-black transition-colors group-hover:text-white sm:text-sm">
                              Ke {dest.city}
                            </span>
                            <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-[8px] font-extrabold tracking-wider text-amber-900 uppercase group-hover:bg-amber-400 group-hover:text-sagara-950">
                              {dest.priceNote}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-[9px] text-warm-500 transition-colors group-hover:text-amber-200 sm:text-[10px]">
                            <span className="flex items-center gap-0.5">
                              <Clock className="h-2.5 w-2.5 text-sagara-500 group-hover:text-amber-300" />
                              {dest.duration}
                            </span>
                            <span>•</span>
                            <span>{dest.frequency}</span>
                          </div>
                        </div>

                        <div className="ml-1.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-warm-100 text-warm-700 transition-colors group-hover:bg-white/20 group-hover:text-white">
                          <ArrowRight className="h-3.5 w-3.5 text-amber-500 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-300" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* DESKTOP LAYOUT (lg screen and up): Side-by-Side Interactive View */}
        <div className="hidden items-stretch gap-10 lg:flex">
          {/* Left Column: Vertical Tabs + Destinations on Active state */}
          <div className="flex max-h-[70vh] w-6/12 [scrollbar-gutter:stable] flex-col gap-2 overflow-y-auto pt-6 pr-4 pb-4">
            {activeCities.map((city) => {
              const isActive = activeCity.id === city.id

              return (
                <div
                  key={city.id}
                  onMouseEnter={() => {
                    setHoveredTab(city.id)
                    setActiveTab(city)
                  }}
                  onMouseLeave={() => setHoveredTab(null)}
                  onClick={() => setActiveTab(city)}
                  className={`relative cursor-pointer rounded-2xl border p-4 transition-all duration-200 ${
                    isActive
                      ? "border-warm-300 bg-warm-50 shadow-sm"
                      : "border-transparent bg-transparent hover:bg-warm-50/50"
                  }`}
                >
                  {/* Tab Title Header */}
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      className={`flex items-center gap-1.5 text-lg font-extrabold tracking-tight transition-colors ${
                        isActive
                          ? "text-warm-950"
                          : "text-warm-700 hover:text-warm-900"
                      }`}
                    >
                      <MapPin
                        className={`h-3.5 w-3.5 ${isActive ? "text-amber-500" : "text-warm-400"}`}
                      />
                      {city.name.replace("Keberangkatan ", "")}
                    </h3>
                    <span
                      className={`shrink-0 rounded-full px-2 py-0.75 text-[9px] font-bold tracking-wider uppercase transition-colors ${
                        isActive
                          ? "bg-amber-400 font-black text-sagara-950"
                          : "bg-warm-100 text-warm-500"
                      }`}
                    >
                      {city.destinations.length} Rute
                    </span>
                  </div>

                  {/* Expanded Content on Active State (Tagline + Route Buttons) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: "auto", marginTop: 8 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-2 overflow-hidden"
                      >
                        <p className="text-[10px] leading-relaxed font-medium text-warm-600">
                          {city.tagline}
                        </p>

                        {/* List of Destination Route Pills */}
                        <div className="border-t border-warm-200/80 pt-1">
                          <span className="mb-1.5 block text-[9px] font-black tracking-widest text-warm-500 uppercase">
                            Pilih Rute Tujuan Dari{" "}
                            {city.name.replace("Keberangkatan ", "")}:
                          </span>

                          <div className="flex flex-wrap gap-1.5">
                            {city.destinations.map((dest) => (
                              <Link
                                key={dest.city}
                                href={`/booking?origin=${encodeURIComponent(city.name.replace("Keberangkatan ", ""))}&destination=${encodeURIComponent(dest.city)}`}
                                className="group flex cursor-pointer items-center gap-1 rounded-xl border border-warm-200 bg-white px-2.5 py-1.5 text-[10px] font-bold whitespace-nowrap text-warm-800 shadow-sm transition-all duration-200 hover:border-sagara-600 hover:bg-sagara-600 hover:text-white active:scale-95"
                              >
                                <span>Ke {dest.city}</span>
                                <span className="flex items-center gap-0.5 text-[9px] font-normal text-warm-400 group-hover:text-amber-300">
                                  <Clock className="h-2.5 w-2.5" />
                                  {dest.duration}
                                </span>
                                <ArrowRight className="h-2.5 w-2.5 text-amber-500 transition-transform group-hover:translate-x-0.5 group-hover:text-amber-300" />
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Right Column: Crisp City Photo Display with Badge overlay */}
          <div className="flex w-6/12 items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCity.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="group relative h-[580px] w-full overflow-hidden rounded-[36px] border border-warm-200 bg-warm-100 shadow-2xl"
              >
                <Image
                  src={activeCity.image}
                  alt={`Rute travel door-to-door Bear Trans ${activeCity.name}`}
                  fill
                  sizes="50vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-warm-950/80 via-transparent to-black/20" />
                <div className="pointer-events-none absolute top-6 right-6 left-6 flex items-center justify-between">
                  <span className="rounded-full border border-amber-400/30 bg-sagara-950/80 px-3.5 py-1.5 text-xs font-black tracking-wider text-amber-300 uppercase shadow backdrop-blur-md">
                    {activeCity.badge}
                  </span>
                </div>
                <div className="pointer-events-none absolute right-6 bottom-6 left-6 text-white">
                  <h3 className="flex items-center gap-2 text-2xl font-black tracking-tight text-white">
                    <MapPin className="h-6 w-6 text-amber-400" />
                    {activeCity.name}
                  </h3>
                  <p className="mt-1 max-w-md text-xs font-medium text-warm-200">
                    {activeCity.tagline}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
