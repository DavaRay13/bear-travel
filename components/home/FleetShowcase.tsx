"use client"

import React, { useState } from "react"
import Image from "next/image"
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal"
import { TicketData } from "@/lib/whatsapp"

interface Vehicle {
  id: string
  name: string
  category: string
  image: string
  badge: string
  features: string[]
  description: string
}

const fleets: Vehicle[] = [
  {
    id: "hiace-premio",
    name: "Toyota Hiace Premio",
    category: "Executive Shuttle",
    image: "/images/fleet/hiace-premio.png",
    badge: "Kelas Utama",
    features: [
      "Kabin Mewah & Senyap",
      "AC Double Blower",
      "Reclining Executive Seat",
      "USB Port Charger",
    ],
    description:
      "Armada flagship kelas eksekutif dengan kenyamanan maksimal untuk perjalanan antar kota.",
  },
  {
    id: "hiace-commuter",
    name: "Toyota Hiace Commuter",
    category: "Standard Shuttle",
    image: "/images/fleet/hiace-commuter.png",
    badge: "Terfavorit",
    features: [
      "Kabin Luas",
      "Full AC Cold",
      "Reclining Seat",
      "Bagasi Barang Stabilitas Tinggi",
    ],
    description:
      "Pilihan utama shuttle travel reguler harian yang tangguh, aman, dan sangat nyaman.",
  },
  {
    id: "innova-reborn",
    name: "Toyota Innova Reborn",
    category: "Luxury MPV",
    image: "/images/fleet/innova-reborn.png",
    badge: "Privat Class",
    features: [
      "Suspensi Empuk",
      "Kabin Full AC",
      "Captain Seat Felt",
      "Audio Entertainment",
    ],
    description:
      "Mobil MPV premium favorit untuk carter privat drop & sewa harian antar kota.",
  },
  {
    id: "xpander",
    name: "Mitsubishi Xpander",
    category: "Modern Family MPV",
    image: "/images/fleet/xpander.png",
    badge: "Modern Comfort",
    features: [
      "Kabin Senyap & Modern",
      "Full AC Cold",
      "Suspensi Nyaman",
      "Interior Clean",
    ],
    description:
      "MPV bergaya modern dan sporty dengan tingkat kenyamanan berkendara yang tinggi.",
  },
  {
    id: "xl7",
    name: "Suzuki XL7",
    category: "Crossover SUV MPV",
    image: "/images/fleet/xl7.png",
    badge: "Tangguh & Safe",
    features: [
      "Ground Clearance Tinggi",
      "Full AC Double Blower",
      "Kursi Empuk",
      "Bagasi Luas",
    ],
    description:
      "Kendaraan tangguh dan stabil untuk perjalanan antar kota dengan medan bervariasi.",
  },
  {
    id: "avanza",
    name: "Toyota Avanza",
    category: "Family MPV",
    image: "/images/fleet/avanza.png",
    badge: "Ekonomis",
    features: [
      "Full AC Double Blower",
      "Interior Clean & Fragrant",
      "Bagasi Fleksibel",
      "Perjalanan Halus",
    ],
    description:
      "Kendaraan MPV keluarga terlaris yang efisien dan nyaman untuk carter privat.",
  },
  {
    id: "calya",
    name: "Toyota Calya",
    category: "Compact MPV",
    image: "/images/fleet/calya.png",
    badge: "Hemat",
    features: [
      "Full AC",
      "Hemat & Efisien",
      "Interior Bersih",
      "Bagasi Praktis",
    ],
    description:
      "Pilihan fleksibel dan ekonomis untuk perjalanan jarak dekat maupun menengah.",
  },
  {
    id: "elf-long",
    name: "Isuzu Elf Long",
    category: "Microbus Rombongan",
    image: "/images/fleet/elf-long.png",
    badge: "Kapasitas Besar",
    features: [
      "Kabin Sangat Luas",
      "AC Ducting Tiap Baris",
      "Reclining Seat",
      "Bagasi Belakang Khusus",
    ],
    description:
      "Solusi utama perjalanan rombongan besar, acara keluarga, dan wisata luar kota.",
  },
]

export default function FleetShowcase() {
  const [isWAModalOpen, setIsWAModalOpen] = useState(false)
  const [ticketData, setTicketData] = useState<TicketData | null>(null)

  const today = new Date().toISOString().split("T")[0]

  const handleOrderVehicle = (vehicle: Vehicle) => {
    setTicketData({
      serviceType: "carter_driver",
      origin: "Jakarta",
      destination: "Bandung",
      date: today,
      passengers: 1,
      operator: "Saraga Private Class",
      vehicle: vehicle.name,
    })
    setIsWAModalOpen(true)
  }

  return (
    <section
      id="armada"
      className="border-y border-warm-200 bg-white py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-2 block text-xs font-black tracking-widest text-sagara-600 uppercase">
            PILIHAN KENDARAAN PRIMA
          </span>
          <h2 className="text-3xl font-black tracking-tight text-warm-900 sm:text-4xl lg:text-5xl">
            Armada Pilihan Saraga Wisata
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-warm-500 sm:text-base">
            Seluruh unit dirawat secara berkala, selalu dalam kondisi bersih,
            harum, dan siap mengantar perjalanan Anda dengan nyaman.
          </p>
        </div>

        {/* Fleet Grid Showcase */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {fleets.map((car) => (
            <div
              key={car.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-warm-200/90 bg-warm-50/80 shadow-sm transition-all duration-300 hover:border-sagara-400 hover:shadow-xl"
            >
              <div>
                {/* Vehicle Image Banner */}
                <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-gradient-to-b from-warm-200/40 to-warm-100/20 p-4 sm:h-52">
                  <Image
                    src={car.image}
                    alt={car.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    loading="lazy"
                    className="object-contain p-4 drop-shadow-md transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 right-3 rounded-full border border-amber-400/30 bg-sagara-950 px-2.5 py-1 text-[10px] font-black tracking-wider text-amber-300 uppercase shadow-sm">
                    {car.badge}
                  </span>
                </div>

                {/* Content Details */}
                <div className="p-5">
                  <span className="block text-[10px] font-extrabold tracking-wider text-sagara-600 uppercase">
                    {car.category}
                  </span>
                  <h3 className="mt-0.5 text-lg font-black text-warm-900 transition-colors group-hover:text-sagara-700">
                    {car.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-warm-500">
                    {car.description}
                  </p>

                  {/* Feature Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-warm-200/60 pt-3">
                    {car.features.map((feat, idx) => (
                      <span
                        key={idx}
                        className="rounded-md border border-warm-200 bg-white px-2 py-0.5 text-[10px] font-bold text-warm-700"
                      >
                        ✓ {feat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-5 pt-0">
                <button
                  type="button"
                  onClick={() => handleOrderVehicle(car)}
                  className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-sagara-600 px-4 py-3 text-xs font-extrabold text-white shadow-md transition-all hover:bg-sagara-500 active:scale-95"
                >
                  <span>💬</span>
                  <span>Pesan Armada Ini via WA</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {ticketData && (
        <WhatsAppTicketModal
          isOpen={isWAModalOpen}
          onClose={() => setIsWAModalOpen(false)}
          data={ticketData}
        />
      )}
    </section>
  )
}
