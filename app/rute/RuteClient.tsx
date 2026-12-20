"use client"

import React, { useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import PopularRoutes from "@/components/home/PopularRoutes"

const CircularGallery = dynamic(
  () => import("@/components/ui/CircularGallery"),
  { ssr: false }
)

interface CityOrigin {
  id: string
  name: string
  image: string
  badge: string
  destinations: {
    city: string
    duration: string
    frequency: string
    priceNote: string
  }[]
}

const originCities: CityOrigin[] = [
  {
    id: "bandung",
    name: "Bandung",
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
        city: "Tasikmalaya",
        duration: "3.5 jam",
        frequency: "4 Keberangkatan / hari",
        priceNote: "Executive",
      },
      {
        city: "Surabaya",
        duration: "10 jam",
        frequency: "2 Keberangkatan / hari",
        priceNote: "Executive",
      },
    ],
  },
  {
    id: "jakarta",
    name: "Jakarta",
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
        city: "Cianjur",
        duration: "3 jam",
        frequency: "4 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bandara Soekarno Hatta",
        duration: "45 menit",
        frequency: "Setiap 30 Menit",
        priceNote: "Express",
      },
      {
        city: "Garut",
        duration: "4.5 jam",
        frequency: "4 Keberangkatan / hari",
        priceNote: "Executive",
      },
      {
        city: "Semarang",
        duration: "6 jam",
        frequency: "3 Keberangkatan / hari",
        priceNote: "Executive",
      },
    ],
  },
  {
    id: "bandara-soetta",
    name: "Bandara Soekarno Hatta",
    image: "/images/cities/bandara-soetta.jpg",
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
      {
        city: "Jakarta",
        duration: "45 menit",
        frequency: "Setiap 30 Menit",
        priceNote: "Shuttle City",
      },
    ],
  },
  {
    id: "sukabumi",
    name: "Sukabumi",
    image: "/images/cities/sukabumi.jpg",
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
        city: "Bekasi",
        duration: "3.5 jam",
        frequency: "3 Keberangkatan / hari",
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
    name: "Bogor",
    image: "/images/cities/bogor.jpg",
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
      {
        city: "Bekasi",
        duration: "1.5 jam",
        frequency: "Setiap 1.5 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Cianjur",
        duration: "2 jam",
        frequency: "4 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "bekasi",
    name: "Bekasi",
    image: "/images/cities/bekasi.jpg",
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
        duration: "3.5 jam",
        frequency: "3 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bogor",
        duration: "1.5 jam",
        frequency: "Setiap 1.5 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Garut",
        duration: "4 jam",
        frequency: "3 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "cianjur",
    name: "Cianjur",
    image: "/images/cities/cianjur.jpg",
    badge: "Jawa Barat",
    destinations: [
      {
        city: "Bandung",
        duration: "2 jam",
        frequency: "Setiap 2 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Jakarta",
        duration: "3 jam",
        frequency: "4 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
      {
        city: "Sukabumi",
        duration: "1.5 jam",
        frequency: "Setiap 1.5 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bogor",
        duration: "2 jam",
        frequency: "4 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bandara Soekarno Hatta",
        duration: "3.5 jam",
        frequency: "3 Keberangkatan / hari",
        priceNote: "Shuttle Direct",
      },
    ],
  },
  {
    id: "garut",
    name: "Garut",
    image: "/images/cities/sukabumi.jpg",
    badge: "Jawa Barat",
    destinations: [
      {
        city: "Bandung",
        duration: "2.5 jam",
        frequency: "4 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
      {
        city: "Jakarta",
        duration: "4.5 jam",
        frequency: "3 Keberangkatan / hari",
        priceNote: "Executive",
      },
      {
        city: "Bekasi",
        duration: "4 jam",
        frequency: "3 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
      {
        city: "Sukabumi",
        duration: "3.5 jam",
        frequency: "2 Keberangkatan / hari",
        priceNote: "Door-to-Door",
      },
    ],
  },
  {
    id: "semarang",
    name: "Semarang",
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
        city: "Sukabumi",
        duration: "7 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bogor",
        duration: "6 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bekasi",
        duration: "7 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Cianjur",
        duration: "6.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Garut",
        duration: "7 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Executive",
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
    name: "Solo",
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
        city: "Sukabumi",
        duration: "7.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bogor",
        duration: "6.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bekasi",
        duration: "7.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Cianjur",
        duration: "7 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Garut",
        duration: "7.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Executive",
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
    name: "Pekalongan",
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
        city: "Sukabumi",
        duration: "6 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bogor",
        duration: "5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bekasi",
        duration: "6 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Cianjur",
        duration: "5.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Garut",
        duration: "6 jam",
        frequency: "Setiap 4 Jam",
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
    name: "Tegal",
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
        city: "Sukabumi",
        duration: "6 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bogor",
        duration: "5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bekasi",
        duration: "6 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Cianjur",
        duration: "5.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Garut",
        duration: "6 jam",
        frequency: "Setiap 4 Jam",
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
    name: "Pemalang",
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
        city: "Sukabumi",
        duration: "6.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bogor",
        duration: "5.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Bekasi",
        duration: "6.5 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Cianjur",
        duration: "6 jam",
        frequency: "Setiap 4 Jam",
        priceNote: "Door-to-Door",
      },
      {
        city: "Garut",
        duration: "6.5 jam",
        frequency: "Setiap 4 Jam",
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

export default function RutePage() {
  const [selectedOrigin, setSelectedOrigin] = useState<CityOrigin | null>(null)

  const galleryItems = originCities.map((city) => ({
    id: city.id,
    image: city.image,
    text: city.name,
  }))

  const handleGalleryItemClick = (item: { text: string }) => {
    const found = originCities.find(
      (c) => c.name.toLowerCase() === item.text.toLowerCase()
    )
    if (found) {
      setSelectedOrigin(found)
    }
  }

  return (
    <div className="flex min-h-screen w-full flex-col justify-between overflow-x-hidden bg-warm-950 pt-24 pb-12 text-white">
      {/* Header Info */}
      <div className="z-10 mx-auto w-full max-w-7xl px-4 pt-4 text-center sm:px-6 sm:pt-6 lg:px-8">
        <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-bold tracking-wide text-amber-400 uppercase sm:gap-2 sm:px-3.5 sm:text-xs sm:tracking-widest">
          <span>🛣️</span>
          <span className="hidden sm:inline">
            KATALOG RUTE AKTIF BEAR TRAVEL
          </span>
          <span className="sm:hidden">KATALOG RUTE BEAR TRAVEL</span>
        </span>
        <h1 className="mt-3 px-2 text-xl leading-tight font-black tracking-tight text-white sm:mt-4 sm:text-5xl">
          Pilih Kota Asal Keberangkatan
        </h1>
        <p className="mx-auto mt-2 max-w-xl px-4 text-xs leading-relaxed font-medium text-warm-300 sm:px-2 sm:text-base">
          Geser atau ketuk gambar kota asal untuk melihat rute tujuan.
        </p>

        {/* Quick Origin Selector Pills (Horizontal Scrollable on Mobile) */}
        <div className="mx-auto mt-4 no-scrollbar flex w-full max-w-4xl items-center justify-start gap-2 overflow-x-auto px-4 py-2 sm:mt-6 sm:justify-center">
          {originCities.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedOrigin(c)}
              className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-extrabold text-white transition-all hover:bg-amber-400 hover:text-sagara-950 active:scale-95"
            >
              <span>📍</span>
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3D Circular WebGL Gallery (Responsive Mobile & Desktop) */}
      <div className="relative my-2 h-[460px] w-full max-w-full overflow-hidden sm:my-4 sm:h-[600px]">
        <CircularGallery
          items={galleryItems}
          bend={3}
          textColor="#ffffff"
          borderRadius={0.05}
          scrollSpeed={2}
          scrollEase={0.05}
          fontUrl="https://fonts.googleapis.com/css2?family=Orbitron:wght@700&display=swap"
          font="bold 28px Orbitron"
          onItemClick={handleGalleryItemClick}
        />
      </div>

      {/* Bottom Action Footer */}
      <div className="z-10 mx-auto mb-12 w-full max-w-4xl px-4 text-center">
        <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-white/20 bg-white/10 p-4 backdrop-blur-xl sm:flex-row sm:justify-between sm:gap-4 sm:p-6">
          <div className="text-center sm:text-left">
            <h2 className="text-xs font-extrabold text-white sm:text-base">
              Ketuk Kota Asal di Galeri untuk Pilih Tujuan
            </h2>
            <p className="mt-0.5 text-[11px] text-warm-300 sm:text-xs">
              Sistem door-to-door menjemput Anda langsung dari rumah.
            </p>
          </div>
          <Link
            href="/#cari"
            className="w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-6 py-3.5 text-center text-xs font-black whitespace-nowrap text-sagara-950 shadow-lg shadow-amber-500/20 transition-all hover:from-amber-500 hover:to-amber-600 active:scale-95 sm:w-auto"
          >
            🔍 Cari Jadwal &amp; Pesan Tiket
          </Link>
        </div>
      </div>

      {/* Switch on Hover Tabs Section on /rute */}
      <div className="w-full rounded-t-3xl bg-warm-50 py-12 text-warm-900">
        <PopularRoutes />
      </div>

      {/* Modal Interactive Destination Overlay (Mobile Bottom Sheet / Desktop Modal) */}
      {selectedOrigin && (
        <div className="animate-fade-in fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-md sm:items-center sm:p-4">
          <div className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-warm-200 bg-white p-5 text-warm-900 shadow-2xl sm:max-h-[90vh] sm:rounded-3xl sm:p-8">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between border-b border-warm-100 pb-3 sm:mb-6 sm:pb-4">
              <div>
                <span className="text-[10px] font-black tracking-widest text-sagara-600 uppercase sm:text-xs">
                  Langkah 2: Pilih Kota Tujuan
                </span>
                <h2 className="mt-0.5 flex flex-wrap items-center gap-1.5 text-lg font-black text-warm-900 sm:text-2xl">
                  <span>📍 Keberangkatan dari</span>
                  <span className="rounded-xl border border-sagara-100 bg-sagara-50 px-2.5 py-0.5 text-base text-sagara-700 sm:text-2xl">
                    {selectedOrigin.name}
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedOrigin(null)}
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-warm-100 text-base font-bold text-warm-700 transition-colors hover:bg-warm-200 sm:h-10 sm:w-10 sm:text-lg"
              >
                ✕
              </button>
            </div>

            {/* Destination Cities Grid */}
            <div className="flex-1 space-y-2.5 overflow-y-auto pr-1 sm:space-y-3">
              {selectedOrigin.destinations.map((dest) => (
                <Link
                  key={dest.city}
                  href={`/booking?origin=${encodeURIComponent(selectedOrigin.name)}&destination=${encodeURIComponent(dest.city)}`}
                  className="group flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-warm-200 bg-warm-50 p-3.5 shadow-sm transition-all duration-300 hover:border-sagara-600 hover:bg-sagara-600 hover:text-white hover:shadow-lg sm:p-4"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-warm-200 bg-white text-base group-hover:border-white/30 group-hover:bg-white/20 sm:h-10 sm:w-10 sm:text-lg">
                      📌
                    </div>
                    <div>
                      <h3 className="text-xs font-extrabold text-warm-900 transition-colors group-hover:text-white sm:text-sm">
                        Ke {dest.city}
                      </h3>
                      <div className="mt-0.5 flex items-center gap-2 text-[10px] font-medium text-warm-500 group-hover:text-sagara-100 sm:gap-3 sm:text-[11px]">
                        <span>⏱️ {dest.duration}</span>
                        <span>•</span>
                        <span>📅 {dest.frequency}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                    <span className="rounded-md bg-amber-100 px-2 py-1 text-[9px] font-extrabold tracking-wider text-amber-900 uppercase group-hover:bg-amber-400 group-hover:text-sagara-950 sm:px-2.5 sm:text-[10px]">
                      {dest.priceNote}
                    </span>
                    <span className="text-xs font-bold text-sagara-600 transition-transform group-hover:translate-x-1 group-hover:text-white sm:text-sm">
                      ➔
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {/* Modal Footer Note */}
            <div className="mt-4 flex items-center justify-between border-t border-warm-100 pt-3 text-[11px] text-warm-500 sm:mt-6 sm:pt-4 sm:text-xs">
              <span>💡 Klik kota tujuan untuk langsung pesan.</span>
              <button
                type="button"
                onClick={() => setSelectedOrigin(null)}
                className="font-bold text-sagara-700 hover:underline"
              >
                Ganti Kota Asal
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
