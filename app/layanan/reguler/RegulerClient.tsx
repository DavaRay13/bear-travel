"use client"

import React, { useState } from "react"
import Image from "next/image"
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal"
import { TicketData } from "@/lib/whatsapp"

const cities = [
  "Jakarta",
  "Bandung",
  "Sukabumi",
  "Tangerang",
  "Bekasi",
  "Bogor",
  "Surabaya",
  "Cirebon",
  "Garut",
  "Tasikmalaya",
  "Semarang",
  "Solo",
  "Pekalongan",
  "Tegal",
  "Pemalang",
  "Lainnya (Ketik Custom)",
]

const popularRoutes = [
  { origin: "Jakarta", destination: "Bandung" },
  { origin: "Bandung", destination: "Jakarta" },
  { origin: "Tangerang", destination: "Bandung" },
  { origin: "Jakarta", destination: "Cirebon" },
  { origin: "Bandung", destination: "Tasikmalaya" },
]

const departureSessions = [
  {
    id: "pagi",
    name: "Sesi Pagi",
    time: "06:00 - 12:00 WIB",
    icon: "🌅",
    badge: "Paling Populer",
    desc: "Penjemputan pagi hari, tiba di kota tujuan menjelang siang.",
  },
  {
    id: "siang",
    name: "Sesi Siang",
    time: "12:00 - 17:00 WIB",
    icon: "☀️",
    badge: "Fleksibel",
    desc: "Perjalanan siang santai cocok untuk acara sore atau urusan dinas.",
  },
  {
    id: "malam",
    name: "Sesi Malam",
    time: "18:00 - 23:00 WIB",
    icon: "🌙",
    badge: "Bebas Macet",
    desc: "Perjalanan malam yang tenang, lebih cepat sampai di tujuan.",
  },
  {
    id: "midnight",
    name: "Sesi Midnight",
    time: "23:00 - 05:00 WIB",
    icon: "🌌",
    badge: "Express",
    desc: "Tiba subuh hari di lokasi tujuan, siap untuk aktivitas pagi.",
  },
]

export default function LayananRegulerPage() {
  const [origin, setOrigin] = useState("Jakarta")
  const [customOrigin, setCustomOrigin] = useState("")
  const [destination, setDestination] = useState("Bandung")
  const [customDestination, setCustomDestination] = useState("")
  const [date, setDate] = useState("")
  const [passengers, setPassengers] = useState(1)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [selectedSession, setSelectedSession] = useState("Sesi Pagi")

  const [isWAModalOpen, setIsWAModalOpen] = useState(false)
  const [ticketData, setTicketData] = useState<TicketData | null>(null)

  const today = new Date().toISOString().split("T")[0]

  const effectiveOrigin =
    origin === "Lainnya (Ketik Custom)" ? customOrigin : origin
  const effectiveDestination =
    destination === "Lainnya (Ketik Custom)" ? customDestination : destination

  const isFormValid =
    effectiveOrigin.trim() !== "" &&
    effectiveDestination.trim() !== "" &&
    date.trim() !== ""

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isFormValid) return
    setTicketData(prepareTicketData())
    setIsWAModalOpen(true)
  }

  const handleSwapCities = () => {
    const temp = origin
    setOrigin(destination)
    setDestination(temp)
  }

  const prepareTicketData = (): TicketData => ({
    serviceType: "reguler",
    origin: effectiveOrigin,
    destination: effectiveDestination,
    date: date || today,
    passengers,
    operator: "Bear Trans Travel",
    vehicle: "Disesuaikan Armada",
    depTime: `${selectedSession} / Fleksibel WA`,
    name: name || "Pelanggan Travel",
    phone: phone || "-",
  })

  const handleSelectPopularRoute = (orig: string, dest: string) => {
    setOrigin(orig)
    setDestination(dest)
  }

  return (
    <div className="min-h-screen bg-warm-50">
      {/* Option 2: Split Destination Panorama Hero & Horizontal Glass Search Bar */}
      <section className="relative overflow-hidden bg-gradient-to-b from-warm-950 via-sagara-950 to-warm-900 pt-28 pb-16 text-white sm:pt-36 sm:pb-20">
        {/* Background Panorama Collage */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-35">
          <div className="grid h-full w-full grid-cols-2">
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url('/images/cities/jakarta.jpg')` }}
            />
            <div
              className="h-full w-full bg-cover bg-center"
              style={{ backgroundImage: `url('/images/cities/bandung.jpg')` }}
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-warm-950 via-sagara-950/90 to-warm-950" />
        </div>

        {/* Ambient Radial Mesh Overlay */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 h-[600px] w-[600px] rounded-full bg-sagara-500/20 blur-[150px]" />
          <div className="absolute right-10 bottom-0 h-[500px] w-[500px] rounded-full bg-amber-500/15 blur-[140px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Hero Header Title */}
          <div className="mx-auto mb-10 max-w-3xl space-y-4 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-extrabold tracking-widest text-amber-300 uppercase backdrop-blur-md">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              SHUTTLE TRAVEL REGULER DOOR-TO-DOOR HARIAN
            </div>

            <h1 className="text-3xl leading-[1.15] font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Perjalanan Antar Kota <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                Dijemput &amp; Diantar Depan Rumah
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-sm leading-relaxed font-medium text-warm-200 sm:text-base">
              Jadwal harian terpola rapi dari Sesi Pagi, Siang, Malam, hingga
              Midnight. Bebas repot ke terminal, pengemudi kami siap menjemput
              presisi di alamat Anda.
            </p>

            {/* Quick Service Highlights */}
            <div className="flex flex-wrap justify-center gap-2 pt-2">
              <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-extrabold text-warm-100 backdrop-blur-sm">
                <span className="text-amber-400">🏡</span> 100% Door-to-Door
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-extrabold text-warm-100 backdrop-blur-sm">
                <span className="text-amber-400">⚡</span> Pasti Berangkat 4
                Sesi
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-extrabold text-warm-100">
                <span className="text-amber-400">✨</span> Armada Nyaman &
                Terawat
              </span>
            </div>
          </div>

          {/* Image Showcase Banner Frame (Wider & More Spacious) */}
          <div className="mx-auto mb-10 max-w-6xl">
            <div className="group relative overflow-hidden rounded-[36px] border border-amber-400/30 bg-gradient-to-b from-white/15 to-white/5 p-3 shadow-2xl backdrop-blur-xl sm:p-4">
              <div className="relative h-80 w-full overflow-hidden rounded-[28px] bg-warm-900 sm:h-[440px] md:h-[500px] lg:h-[540px]">
                <Image
                  src="/images/services/travel-reguler.png"
                  alt="Layanan shuttle travel reguler door-to-door jemput depan rumah Bear Trans Tour & Travel"
                  fill
                  sizes="(max-width: 1280px) 100vw, 1152px"
                  loading="eager"
                  fetchPriority="high"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-transparent to-black/20" />

                {/* Top Overlay Badge */}
                <div className="absolute top-5 left-5 flex items-center gap-2">
                  <span className="rounded-full border border-amber-400/40 bg-sagara-950/90 px-4 py-2 text-xs font-black tracking-wider text-amber-300 uppercase shadow-lg backdrop-blur-md">
                    ★ SHUTTLE TRAVEL DOOR-TO-DOOR
                  </span>
                </div>

                {/* Floating Right Overlay Badge */}
                <div className="absolute top-5 right-5 hidden items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-xs font-extrabold text-white shadow-lg backdrop-blur-md sm:flex">
                  <span>⭐ 4.8/5 Rating Trip Success</span>
                </div>

                {/* Bottom Image Caption Overlay */}
                <div className="absolute right-6 bottom-6 left-6 flex flex-col justify-between gap-4 text-white sm:flex-row sm:items-end">
                  <div>
                    <span className="block text-[11px] font-black tracking-widest text-amber-300 uppercase">
                      LAYANAN SHUTTLE ANTA KOTA:
                    </span>
                    <h2 className="mt-0.5 text-2xl font-black tracking-tight text-white sm:text-3xl">
                      Penjemputan Presisi di Depan Rumah Anda
                    </h2>
                    <p className="mt-1 text-xs font-medium text-warm-200 sm:text-sm">
                      Driver Profesional Berpengalaman • Armada Disesuaikan
                      Ketersediaan
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal Glass Floating Search Bar (Airport Terminal Style Bar) */}
          <div className="mx-auto max-w-5xl">
            <div className="space-y-4 rounded-3xl border border-amber-400/30 bg-white/15 p-5 shadow-2xl backdrop-blur-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-base">🚐</span>
                  <h2 className="text-sm font-extrabold text-white">
                    Form Cari &amp; Pesan Tiket Reguler
                  </h2>
                </div>
                <span className="text-[11px] font-extrabold tracking-wider text-amber-300 uppercase">
                  Direct Booking
                </span>
              </div>

              <form onSubmit={handleSearch} className="space-y-4">
                <div className="grid grid-cols-1 items-end gap-3 md:grid-cols-12">
                  {/* Kota Asal */}
                  <div className="md:col-span-3">
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                      📍 Kota Asal Penjemputan
                    </label>
                    <select
                      value={origin}
                      onChange={(e) => setOrigin(e.target.value)}
                      className="w-full cursor-pointer rounded-xl border border-white/20 bg-warm-900 px-3 py-2.5 text-xs font-bold text-amber-300 shadow-sm focus:border-amber-400 focus:outline-none"
                    >
                      {cities.map((c) => (
                        <option
                          key={c}
                          value={c}
                          className="bg-warm-950 text-white"
                        >
                          {c}
                        </option>
                      ))}
                    </select>
                    {origin === "Lainnya (Ketik Custom)" && (
                      <input
                        type="text"
                        placeholder="Ketik Kota Asal Custom..."
                        value={customOrigin}
                        onChange={(e) => setCustomOrigin(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-amber-400/50 bg-warm-900 px-3 py-2 text-xs font-bold text-amber-300 placeholder-warm-400 focus:border-amber-400 focus:outline-none"
                        required
                      />
                    )}
                  </div>

                  {/* Swap Button */}
                  <div className="flex justify-center pb-0.5 md:col-span-1">
                    <button
                      type="button"
                      onClick={handleSwapCities}
                      title="Tukar Kota Asal & Tujuan"
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/20 bg-white/15 text-sm font-bold text-white transition-all hover:bg-amber-400 hover:text-sagara-950 active:scale-90"
                    >
                      ⇄
                    </button>
                  </div>

                  {/* Kota Tujuan */}
                  <div className="md:col-span-3">
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                      📌 Kota Tujuan Pengantaran
                    </label>
                    <select
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full cursor-pointer rounded-xl border border-white/20 bg-warm-900 px-3 py-2.5 text-xs font-bold text-amber-300 shadow-sm focus:border-amber-400 focus:outline-none"
                    >
                      {cities.map((c) => (
                        <option
                          key={c}
                          value={c}
                          className="bg-warm-950 text-white"
                        >
                          {c}
                        </option>
                      ))}
                    </select>
                    {destination === "Lainnya (Ketik Custom)" && (
                      <input
                        type="text"
                        placeholder="Ketik Kota Tujuan Custom..."
                        value={customDestination}
                        onChange={(e) => setCustomDestination(e.target.value)}
                        className="mt-2 w-full rounded-xl border border-amber-400/50 bg-warm-900 px-3 py-2 text-xs font-bold text-amber-300 placeholder-warm-400 focus:border-amber-400 focus:outline-none"
                        required
                      />
                    )}
                  </div>

                  {/* Tanggal Pergi */}
                  <div className="md:col-span-3">
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                      📅 Tanggal Pergi
                    </label>
                    <input
                      type="date"
                      value={date}
                      min={today}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white shadow-sm transition-all focus:border-amber-400 focus:outline-none"
                      required
                    />
                  </div>

                  {/* Jumlah Seat */}
                  <div className="md:col-span-2">
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                      👥 Seat
                    </label>
                    <select
                      value={passengers}
                      onChange={(e) => setPassengers(Number(e.target.value))}
                      className="w-full cursor-pointer rounded-xl border border-white/20 bg-warm-900 px-3 py-2.5 text-xs font-bold text-amber-300 shadow-sm focus:border-amber-400 focus:outline-none"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option
                          key={n}
                          value={n}
                          className="bg-warm-950 text-white"
                        >
                          {n} Seat
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Optional Name & WA Row for Instant Booking */}
                <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-2 md:grid-cols-2">
                  <div>
                    <input
                      type="text"
                      placeholder="Nama Pemesan (Opsional)"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="No. WhatsApp (Opsional)"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Pilih Sesi Keberangkatan — inside form */}
                <div className="border-t border-white/10 pt-2">
                  <label className="mb-2 block text-[10px] font-bold tracking-wider text-amber-300 uppercase">
                    🕐 Jadwal Reguler Harian — Pilih Sesi Keberangkatan
                  </label>
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
                    {departureSessions.map((session) => (
                      <button
                        key={session.id}
                        type="button"
                        onClick={() => setSelectedSession(session.name)}
                        className={`flex cursor-pointer flex-col items-start gap-0.5 rounded-xl border px-3 py-2.5 text-left transition-all ${
                          selectedSession === session.name
                            ? "border-amber-400 bg-sagara-600/80 text-white shadow-md"
                            : "border-white/20 bg-white/10 text-warm-200 hover:border-white/30 hover:bg-white/20"
                        }`}
                      >
                        <span className="text-base leading-none">
                          {session.icon}
                        </span>
                        <span className="mt-1 text-[11px] leading-tight font-black">
                          {session.name}
                        </span>
                        <span
                          className={`text-[9px] leading-tight font-bold ${
                            selectedSession === session.name
                              ? "text-amber-300"
                              : "text-warm-400"
                          }`}
                        >
                          {session.time}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit Action Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={!isFormValid}
                    className={`flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-xs font-black shadow-xl transition-all sm:text-sm ${
                      isFormValid
                        ? "cursor-pointer bg-gradient-to-r from-emerald-500 via-amber-400 to-amber-500 text-sagara-950 shadow-amber-500/20 hover:from-emerald-600 hover:to-amber-600 active:scale-95"
                        : "cursor-not-allowed bg-white/20 text-white/50"
                    }`}
                  >
                    <span>💬</span>
                    <span>Cari &amp; Pesan Tiket via WhatsApp</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Popular Routes Pills Bar */}
      <section className="border-b border-warm-200 bg-white py-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-center gap-2">
              <span className="text-lg">🔥</span>
              <span className="text-xs font-black tracking-widest text-warm-900 uppercase">
                Rute Favorit Paling Sering Dipesan:
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {popularRoutes.map((r, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() =>
                    handleSelectPopularRoute(r.origin, r.destination)
                  }
                  className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-extrabold transition-all ${
                    origin === r.origin && destination === r.destination
                      ? "border-sagara-600 bg-sagara-600 text-white shadow-md shadow-sagara-600/20"
                      : "border-warm-200 bg-warm-50 text-warm-700 hover:border-sagara-300 hover:bg-sagara-50"
                  }`}
                >
                  {r.origin} ➔ {r.destination}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Features Grid */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <h2 className="sr-only">
          Keunggulan Travel Reguler Door-to-Door Bear Trans
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">🏡</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Jemput-Antar Sampai Alamat
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Pengemudi berpengalaman kami menjemput tepat di depan rumah Anda
              dan mengantar hingga depan titik lokasi tujuan.
            </p>
          </div>
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">⏰</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Keberangkatan Tepat Waktu
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Jadwal harian terpola rapi dari sesi pagi hingga malam dengan
              jaminan pasti berangkat.
            </p>
          </div>
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">✨</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Armada Nyaman & Terawat
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Kendaraan kami dijaga kebersihannya, kenyamanannya, dan dirawat
              secara berkala. Jenis armada disesuaikan ketersediaan dan
              kapasitas perjalanan.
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
