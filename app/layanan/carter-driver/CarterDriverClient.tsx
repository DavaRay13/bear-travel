"use client"

import React, { useState } from "react"
import Image from "next/image"
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal"
import { TicketData } from "@/lib/whatsapp"

const fleetGalleryMap: Record<
  string,
  { image: string; badge: string; desc: string }
> = {
  "Toyota Hiace Premio": {
    image: "/images/fleet/hiace-premio.png",
    badge: "Flagship Luxury Minibus",
    desc: "Kabin Luas Executive • Suspensi Empuk • Nyaman Luar Kota",
  },
  "Toyota Hiace Commuter": {
    image: "/images/fleet/hiace-commuter.png",
    badge: "Popular Microbus",
    desc: "Armada Handal • AC Louver Dingin • Cocok Rombongan",
  },
  "Isuzu Elf Long": {
    image: "/images/fleet/elf-long.png",
    badge: "Max Capacity Minibus",
    desc: "Kapasitas Rombongan Besar • Bagasi Ekstra Luas",
  },
  "Toyota Innova": {
    image: "/images/fleet/innova-reborn.png",
    badge: "Premium Executive MPV",
    desc: "Kenyamanan Kelas Atas • Kabin Senyap • Ideal Dinas",
  },
  "Toyota Avanza": {
    image: "/images/fleet/avanza.png",
    badge: "Family MPV",
    desc: "Irit & Lincah • Perjalanan Keluarga & Dalam Kota",
  },
  "Toyota Calya": {
    image: "/images/fleet/calya.png",
    badge: "Economic MPV",
    desc: "Hemat & Praktis • Perjalanan Singkat & Luar Kota",
  },
  "Suzuki XL7": {
    image: "/images/fleet/xl7.png",
    badge: "Crossover SUV",
    desc: "SUV Modern • Ground Clearance Tinggi • Tangguh",
  },
  "Mitsubishi Xpander": {
    image: "/images/fleet/xpander.png",
    badge: "Modern MPV",
    desc: "Desain Dynamic Shield • Kabin Senyap • Suspensi Nyaman",
  },
}

const fleetOptions = Object.keys(fleetGalleryMap)

export default function LayananCarterDriverPage() {
  const [city, setCity] = useState("Bandung & Sekitarnya")
  const [durationDays, setDurationDays] = useState(1)
  const [startDate, setStartDate] = useState("")
  const [vehicle, setVehicle] = useState("Toyota Hiace Premio")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")

  const [isWAModalOpen, setIsWAModalOpen] = useState(false)
  const [ticketData, setTicketData] = useState<TicketData | null>(null)

  const today = new Date().toISOString().split("T")[0]

  const isFormValid =
    name.trim() !== "" &&
    phone.trim() !== "" &&
    city.trim() !== "" &&
    startDate.trim() !== ""

  const activeFleet =
    fleetGalleryMap[vehicle] || fleetGalleryMap["Toyota Hiace Premio"]

  const prepareTicketData = (): TicketData => ({
    serviceType: "carter_driver",
    origin: city,
    destination: `Area Perjalanan ${durationDays} Hari`,
    date: startDate || today,
    passengers: 1,
    operator: "Bear Trans Charter & Tour",
    vehicle,
    durationDays,
    name,
    phone,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isFormValid) return
    setTicketData(prepareTicketData())
    setIsWAModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-warm-50">
      {/* Immersive Side-Form Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-warm-950 via-rose-950 to-warm-950 pt-24 pb-16 text-white sm:pt-32 sm:pb-24">
        {/* Ambient Glow & Radial Mesh */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-1/3 h-[600px] w-[600px] rounded-full bg-rose-500/10 blur-[140px]" />
          <div className="absolute bottom-0 left-10 h-[450px] w-[450px] rounded-full bg-sagara-500/15 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* LEFT COLUMN: Compact Side Form (Takes 5/12 columns on desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-5 xl:col-span-5">
              <div className="space-y-4 rounded-3xl border border-rose-400/30 bg-white/10 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <span className="flex items-center gap-1 text-[10px] font-black tracking-widest text-rose-300 uppercase">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                      RESERVASI MOBIL + DRIVER
                    </span>
                    <p className="mt-0.5 text-base font-extrabold text-white">
                      Pesan Sewa Harian
                    </p>
                  </div>
                  <span className="rounded-full border border-rose-400/40 bg-rose-500/20 px-2.5 py-1 text-xs font-extrabold text-rose-300">
                    Driver Included
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                      Nama Pemesan *
                    </label>
                    <input
                      type="text"
                      placeholder="Nama Lengkap Anda"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-rose-400 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                      No. WhatsApp *
                    </label>
                    <input
                      type="tel"
                      placeholder="0812xxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-rose-400 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                      Kota / Area Penjemputan *
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: Bandung, Jakarta, Sukabumi"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-rose-400 focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Durasi Sewa Harian
                      </label>
                      <select
                        value={durationDays}
                        onChange={(e) =>
                          setDurationDays(Number(e.target.value))
                        }
                        className="w-full cursor-pointer rounded-xl border border-white/20 bg-warm-900 px-3 py-2 text-xs font-bold text-rose-300 focus:border-rose-400 focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 7, 10, 14].map((d) => (
                          <option
                            key={d}
                            value={d}
                            className="bg-warm-950 text-white"
                          >
                            {d} Hari Sewa
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Tanggal Mulai *
                      </label>
                      <input
                        type="date"
                        value={startDate}
                        min={today}
                        onChange={(e) => setStartDate(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white transition-all focus:border-rose-400 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                      Pilihan Armada *
                    </label>
                    <select
                      value={vehicle}
                      onChange={(e) => setVehicle(e.target.value)}
                      className="w-full cursor-pointer rounded-xl border border-white/20 bg-warm-900 px-3 py-2 text-xs font-bold text-amber-300 focus:border-rose-400 focus:outline-none"
                    >
                      {fleetOptions.map((f) => (
                        <option
                          key={f}
                          value={f}
                          className="bg-warm-950 text-white"
                        >
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={!isFormValid}
                    className={`mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-xs font-extrabold shadow-lg transition-all ${
                      isFormValid
                        ? "cursor-pointer bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-rose-600/20 hover:from-rose-600 hover:to-rose-700 active:scale-95"
                        : "cursor-not-allowed bg-white/20 text-white/50"
                    }`}
                  >
                    <span>💬</span>
                    <span>Kirim Tiket via WA Admin</span>
                  </button>
                </form>
              </div>
            </div>

            {/* RIGHT COLUMN: DOMINANT Visual Showcase (Takes 7 columns on desktop) */}
            <div className="order-1 space-y-6 lg:order-2 lg:col-span-7 xl:col-span-7">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-extrabold tracking-widest text-rose-300 uppercase backdrop-blur-md">
                  <span>🚘</span> LAYANAN CARTER MOBIL + DRIVER
                </div>
                <h1 className="text-3xl leading-[1.1] font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Sewa Mobil + Driver <br className="hidden sm:block" />
                  <span className="bg-gradient-to-r from-rose-300 via-rose-400 to-rose-500 bg-clip-text text-transparent">
                    Wisata &amp; Perjalanan Dinas
                  </span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed font-medium text-warm-200 sm:text-base">
                  Sewa armada harian lengkap dengan pengemudi berpengalaman.
                  Bebas tentukan rute objek wisata, kunjungan kerja kantor,
                  maupun agenda keliling luar kota Anda.
                </p>
              </div>

              {/* DOMINANT Showcase Image Banner */}
              <div className="group relative overflow-hidden rounded-[32px] border border-rose-400/30 bg-gradient-to-b from-white/15 to-white/5 p-3 shadow-2xl backdrop-blur-xl">
                <div className="relative h-72 w-full overflow-hidden rounded-[24px] bg-warm-900 sm:h-96 md:h-[420px]">
                  <Image
                    src={activeFleet.image}
                    alt={`Sewa mobil plus driver ${vehicle} Bear Trans Tour & Travel`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    loading="eager"
                    fetchPriority="high"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-transparent to-black/20" />

                  {/* Top Overlay Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full border border-rose-400/40 bg-sagara-950/90 px-3.5 py-1.5 text-[11px] font-black tracking-wider text-rose-300 uppercase shadow backdrop-blur-md">
                      ★ {activeFleet.badge}
                    </span>
                  </div>

                  {/* Floating Right Overlay Badge */}
                  <div className="absolute top-4 right-4 hidden items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md sm:flex">
                    <span>👨‍✈️ Driver Professional</span>
                  </div>

                  {/* Bottom Image Caption Overlay */}
                  <div className="absolute right-5 bottom-5 left-5 flex flex-col justify-between gap-3 text-white sm:flex-row sm:items-end">
                    <div>
                      <span className="block text-[10px] font-extrabold tracking-widest text-rose-300 uppercase">
                        ARMADA CARTER TERPILIH:
                      </span>
                      <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">
                        {vehicle}
                      </h2>
                      <p className="mt-0.5 text-xs font-medium text-warm-200">
                        {activeFleet.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Highlights Section */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="sr-only">
          Keunggulan Sewa Mobil Plus Driver Bear Trans
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">👨‍✈️</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Pengemudi Berpengalaman
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Pengemudi yang paham rute wisata &amp; luar kota, ramah, dan
              mengutamakan keselamatan penumpang.
            </p>
          </div>
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">🗺️</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Rute Fleksibel Kustom
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Bebas menentukan objek wisata, restoran, atau destinasi dinas
              sesuai rencana acara Anda.
            </p>
          </div>
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">🚌</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Kondisi Armada Prima
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Armada selalu bersih, diservis rutin, dingin, dan siap menempuh
              rute jarak jauh dengan nyaman.
            </p>
          </div>
        </div>
      </section>

      {ticketData && (
        <WhatsAppTicketModal
          isOpen={isWAModalOpen}
          onClose={() => setIsWAModalOpen(false)}
          data={ticketData}
        />
      )}
    </div>
  )
}
