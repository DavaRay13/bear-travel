"use client"

import React, { useState } from "react"
import Image from "next/image"
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal"
import AccordionGallery, {
  AccordionGalleryItem,
} from "@/components/ui/AccordionGallery"
import { TicketData } from "@/lib/whatsapp"
import { Sparkles, CheckCircle2, Car } from "lucide-react"

const fleetOptions = [
  "Toyota Hiace Premio",
  "Toyota Hiace Commuter",
  "Isuzu Elf Long",
  "Toyota Innova",
  "Toyota Avanza",
  "Toyota Calya",
  "Suzuki XL7",
  "Mitsubishi Xpander",
]

const fleetGalleryItems: (AccordionGalleryItem & {
  id: string
  badge: string
  desc: string
})[] = [
  {
    id: "Toyota Hiace Premio",
    image: "/images/fleet/hiace-premio.png",
    label: "Toyota Hiace Premio",
    alt: "Armada carter drop privat Toyota Hiace Premio Bear Trans Tour & Travel",
    badge: "Executive Class",
    desc: "Armada Eksekutif • Interior Mewah • AC Double Blower",
  },
  {
    id: "Toyota Hiace Commuter",
    image: "/images/fleet/hiace-commuter.png",
    label: "Toyota Hiace Commuter",
    alt: "Armada carter drop privat Toyota Hiace Commuter Bear Trans Tour & Travel",
    badge: "Standard Class",
    desc: "Armada Reguler • Nyaman & Lapang • Rombongan Medium",
  },
  {
    id: "Isuzu Elf Long",
    image: "/images/fleet/elf-long.png",
    label: "Isuzu Elf Long",
    alt: "Armada carter drop privat Isuzu Elf Long Bear Trans Tour & Travel",
    badge: "Big Group",
    desc: "Armada Besar • Bagasi Luas • Perjalanan Rombongan",
  },
  {
    id: "Toyota Innova",
    image: "/images/fleet/innova-reborn.png",
    label: "Toyota Innova",
    alt: "Armada carter drop privat Toyota Innova Bear Trans Tour & Travel",
    badge: "VVIP Private",
    desc: "Privat Eksekutif • Nyaman & Senyap • Keluarga & Bisnis",
  },
  {
    id: "Toyota Avanza",
    image: "/images/fleet/avanza.png",
    label: "Toyota Avanza",
    alt: "Armada carter drop privat Toyota Avanza Bear Trans Tour & Travel",
    badge: "Family MPV",
    desc: "Keluarga & Hemat • Bebas Ganjil Genap • Door-to-Door",
  },
  {
    id: "Toyota Calya",
    image: "/images/fleet/calya.png",
    label: "Toyota Calya",
    alt: "Armada carter drop privat Toyota Calya Bear Trans Tour & Travel",
    badge: "Economic MPV",
    desc: "Hemat & Praktis • Perjalanan Singkat & Luar Kota",
  },
  {
    id: "Suzuki XL7",
    image: "/images/fleet/xl7.png",
    label: "Suzuki XL7",
    alt: "Armada carter drop privat Suzuki XL7 Bear Trans Tour & Travel",
    badge: "Crossover SUV",
    desc: "SUV Modern • Ground Clearance Tinggi • Tangguh & Nyaman",
  },
  {
    id: "Mitsubishi Xpander",
    image: "/images/fleet/xpander.png",
    label: "Mitsubishi Xpander",
    alt: "Armada carter drop privat Mitsubishi Xpander Bear Trans Tour & Travel",
    badge: "Modern MPV",
    desc: "Desain Dynamic Shield • Kabin Senyap • Suspensi Nyaman",
  },
]

export default function LayananCarterDropPage() {
  const [pickupAddr, setPickupAddr] = useState("")
  const [dropoffAddr, setDropoffAddr] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("08:00")
  const [vehicle, setVehicle] = useState("Toyota Hiace Premio")
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")

  const [isWAModalOpen, setIsWAModalOpen] = useState(false)
  const [ticketData, setTicketData] = useState<TicketData | null>(null)

  const today = new Date().toISOString().split("T")[0]

  const selectedFleetIndex = Math.max(
    0,
    fleetGalleryItems.findIndex((f) => f.id === vehicle)
  )
  const activeFleetInfo =
    fleetGalleryItems[selectedFleetIndex] || fleetGalleryItems[0]

  const isFormValid =
    name.trim() !== "" &&
    phone.trim() !== "" &&
    pickupAddr.trim() !== "" &&
    dropoffAddr.trim() !== "" &&
    date.trim() !== ""

  const prepareTicketData = (): TicketData => ({
    serviceType: "carter_drop",
    origin: pickupAddr || "Alamat Jemput",
    destination: dropoffAddr || "Alamat Antar",
    date: date || today,
    passengers: 1,
    operator: "Bear Trans Charter Private Class",
    vehicle,
    depTime: time,
    name,
    phone,
    pickupAddr,
    dropoffAddr,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!isFormValid) return
    setTicketData(prepareTicketData())
    setIsWAModalOpen(true)
  }

  const handleSelectVehicle = (item: AccordionGalleryItem, idx: number) => {
    const foundId = item.id || item.label || fleetOptions[idx]
    if (foundId) {
      setVehicle(foundId)
    }
  }

  return (
    <div className="min-h-screen bg-warm-50">
      {/* Immersive Side-Form Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-warm-950 via-red-950 to-warm-950 pt-24 pb-16 text-white sm:pt-32 sm:pb-24">
        {/* Ambient Glow & Radial Mesh */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-1/3 h-[600px] w-[600px] rounded-full bg-red-500/15 blur-[140px]" />
          <div className="absolute bottom-0 left-10 h-[450px] w-[450px] rounded-full bg-rose-600/15 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* LEFT COLUMN: Compact Side Form (Takes 5/12 columns on desktop) */}
            <div className="order-2 lg:order-1 lg:col-span-5 xl:col-span-5">
              <div className="space-y-4 rounded-3xl border border-red-400/30 bg-white/10 p-5 shadow-2xl sm:p-6">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <span className="flex items-center gap-1 text-[10px] font-black tracking-widest text-red-300 uppercase">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-red-400" />
                      RESERVASI QUICK DROP
                    </span>
                    <p className="mt-0.5 text-base font-extrabold text-white">
                      Pesan Carter Privat
                    </p>
                  </div>
                  <span className="rounded-full border border-red-400/40 bg-red-500/20 px-2.5 py-1 text-xs font-extrabold text-red-300">
                    All-In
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
                      className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-red-400 focus:outline-none"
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
                      className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-red-400 focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Alamat/Kota Jemput *
                      </label>
                      <input
                        type="text"
                        placeholder="Alamat Jemput"
                        value={pickupAddr}
                        onChange={(e) => setPickupAddr(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-red-400 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Alamat/Kota Antar *
                      </label>
                      <input
                        type="text"
                        placeholder="Alamat Tujuan"
                        value={dropoffAddr}
                        onChange={(e) => setDropoffAddr(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-red-400 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Tanggal Pergi *
                      </label>
                      <input
                        type="date"
                        value={date}
                        min={today}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white transition-all focus:border-amber-400 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Jam Penjemputan
                      </label>
                      <input
                        type="time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white transition-all focus:border-amber-400 focus:outline-none"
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
                      className="w-full cursor-pointer rounded-xl border border-white/20 bg-warm-900 px-3 py-2 text-xs font-bold text-red-300 focus:border-red-400 focus:outline-none"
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
                        ? "cursor-pointer bg-gradient-to-r from-red-500 to-red-600 text-white shadow-red-600/20 hover:from-red-600 hover:to-red-700 active:scale-95"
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
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-extrabold tracking-widest text-red-300 uppercase">
                  <span>🚖</span> LAYANAN EXCLUSIVE CARTER DROP PRIVAT
                </div>
                <h1 className="text-3xl leading-[1.1] font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Perjalanan Privat <br className="hidden sm:block" />
                  <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 bg-clip-text text-transparent">
                    Eksklusif &amp; Bebas Oper
                  </span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed font-medium text-warm-200 sm:text-base">
                  Nikmati keleluasaan armada pribadi untuk rombongan keluarga
                  atau dinas Anda. Penjemputan presisi di depan pintu rumah
                  &amp; waktu berangkat seratus persen sesuai permintaan Anda.
                </p>
              </div>

              {/* DOMINANT Showcase Image Banner */}
              <div className="group relative overflow-hidden rounded-[32px] border border-amber-400/30 bg-gradient-to-b from-white/15 to-white/5 p-3 shadow-2xl backdrop-blur-xl">
                <div className="relative h-72 w-full overflow-hidden rounded-[24px] bg-warm-900 sm:h-96 md:h-[420px]">
                  <Image
                    src={activeFleetInfo.image}
                    alt={`Armada carter drop privat ${activeFleetInfo.label || vehicle} Bear Trans Tour & Travel`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    loading="eager"
                    fetchPriority="high"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-transparent to-black/20" />

                  {/* Top Overlay Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full border border-amber-400/40 bg-sagara-950/90 px-3.5 py-1.5 text-[11px] font-black tracking-wider text-amber-300 uppercase shadow backdrop-blur-md">
                      ★ {activeFleetInfo.badge}
                    </span>
                  </div>

                  {/* Floating Right Overlay Badge */}
                  <div className="absolute top-4 right-4 hidden items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md sm:flex">
                    <span>⭐ 4.9/5 Rating</span>
                  </div>

                  {/* Bottom Image Caption Overlay */}
                  <div className="absolute right-5 bottom-5 left-5 flex flex-col justify-between gap-3 text-white sm:flex-row sm:items-end">
                    <div>
                      <span className="block text-[10px] font-extrabold tracking-widest text-amber-300 uppercase">
                        ARMADA PILIHAN ANDA:
                      </span>
                      <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">
                        {activeFleetInfo.label}
                      </h2>
                      <p className="mt-0.5 text-xs font-medium text-warm-200">
                        {activeFleetInfo.desc}
                      </p>
                    </div>

                    <a
                      href="#pilih-mobil"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-extrabold text-sagara-950 shadow transition-all hover:bg-amber-500"
                    >
                      <span>🚗</span>
                      <span>Ganti Armada</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Reservation Section */}
      <section
        className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
        id="pilih-mobil"
      >
        {/* Accordion Gallery Car Selector Section */}
        <div className="mb-10 overflow-hidden rounded-3xl border border-warm-800 bg-warm-950 p-6 text-white shadow-2xl sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="flex items-center gap-1.5 text-[11px] font-black tracking-widest text-amber-400 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                PILIHAN ARMADA CARTER EXCLUSIVE
              </span>
              <h2 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-3xl">
                Pilih Mobil Carter Drop Anda
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed font-medium text-warm-300">
              Ketuk atau geser foto armada di bawah ini untuk memilih tipe
              kendaraan reservasi Anda.
            </p>
          </div>

          {/* Interactive Accordion Gallery */}
          <div className="my-4 w-full">
            <AccordionGallery
              items={fleetGalleryItems}
              defaultIndex={selectedFleetIndex}
              accentColor="#f5a623"
              overlayColor="#0d0d0c"
              textColor="#ffffff"
              height={420}
              gap={12}
              radius={20}
              expandRatio={0.55}
              trigger="click"
              onSelect={handleSelectVehicle}
            />
          </div>

          {/* Active Car Selection Confirmation Bar */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-amber-400/30 bg-white/10 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-lg font-black text-sagara-950 shadow">
                <Car className="h-5 w-5" />
              </div>
              <div>
                <span className="block text-[10px] font-extrabold tracking-widest text-amber-300 uppercase">
                  Armada Terpilih:
                </span>
                <h3 className="flex items-center gap-2 text-sm font-extrabold text-white sm:text-base">
                  <span>{activeFleetInfo.id}</span>
                  <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-black text-sagara-950 uppercase">
                    {activeFleetInfo.badge}
                  </span>
                </h3>
                <p className="mt-0.5 text-xs font-medium text-warm-300">
                  {activeFleetInfo.desc}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-sagara-900/90 px-3.5 py-2 text-xs font-extrabold text-amber-300">
                <CheckCircle2 className="h-4 w-4 text-amber-400" />
                Siap Diorder
              </span>
            </div>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">🔒</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Privat &amp; Eksklusif
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Layanan perjalanan privat yang menjamin kenyamanan penuh serta
              keleluasaan armada sepanjang rute tujuan Anda.
            </p>
          </div>
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">🕒</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Bebas Atur Jam
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Anda menentukan sendiri jam penjemputan sesuai kebutuhan jadwal
              acara atau penerbangan Anda.
            </p>
          </div>
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">💼</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Termasuk Driver &amp; BBM
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Tarif carter drop sudah termasuk armada prima, pengemudi
              profesional, dan BBM untuk rute Anda.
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
