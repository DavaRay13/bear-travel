"use client"

import React, { useState } from "react"
import Image from "next/image"
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal"
import { TicketData } from "@/lib/whatsapp"

const packageTypes = [
  "📄 Dokumen Penting (Same-Day Express)",
  "📦 Paket Makanan / Kuliner (<5 kg)",
  "📦 Paket Elektronik & Barang (<10 kg)",
  "🚚 Paket Besar / Koli (>15 kg)",
  "✨ Lain-lain",
]

export default function LayananPaketKilatPage() {
  const [senderCity, setSenderCity] = useState("Jakarta")
  const [receiverCity, setReceiverCity] = useState("Bandung")
  const [date, setDate] = useState("")
  const [pkgType, setPkgType] = useState(
    "📄 Dokumen Penting (Same-Day Express)"
  )
  const [senderName, setSenderName] = useState("")
  const [phone, setPhone] = useState("")
  const [pickupAddr, setPickupAddr] = useState("")
  const [dropoffAddr, setDropoffAddr] = useState("")
  const [packageDesc, setPackageDesc] = useState("")

  const [isWAModalOpen, setIsWAModalOpen] = useState(false)
  const [ticketData, setTicketData] = useState<TicketData | null>(null)

  const today = new Date().toISOString().split("T")[0]

  const isFormValid =
    senderName.trim() !== "" &&
    phone.trim() !== "" &&
    senderCity.trim() !== "" &&
    receiverCity.trim() !== "" &&
    date.trim() !== "" &&
    packageDesc.trim() !== ""

  const prepareTicketData = (): TicketData => ({
    serviceType: "paket_kilat",
    origin: senderCity,
    destination: receiverCity,
    date: date || today,
    passengers: 1,
    operator: "Bear Trans Express Parcel",
    vehicle: "Travel Shuttle Same-Day",
    packageType: `${pkgType} (${packageDesc})`,
    name: senderName,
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

  return (
    <div className="min-h-screen bg-warm-50">
      {/* Immersive Side-Form Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-warm-950 via-emerald-950 to-warm-950 pt-24 pb-16 text-white sm:pt-32 sm:pb-24">
        {/* Ambient Glow & Radial Mesh */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-1/3 h-[600px] w-[600px] rounded-full bg-emerald-500/15 blur-[140px]" />
          <div className="absolute bottom-0 left-10 h-[450px] w-[450px] rounded-full bg-sagara-500/15 blur-[120px]" />
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* LEFT COLUMN: Compact Side Resi Form (5/12 columns) */}
            <div className="order-2 lg:order-1 lg:col-span-5 xl:col-span-5">
              <div className="space-y-4 rounded-3xl border border-emerald-400/30 bg-white/10 p-5 shadow-2xl backdrop-blur-xl sm:p-6">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div>
                    <span className="flex items-center gap-1 text-[10px] font-black tracking-widest text-emerald-300 uppercase">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                      FORM RESI PAKET KILAT
                    </span>
                    <p className="mt-0.5 text-base font-extrabold text-white">
                      Kirim Paket Express
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-400/40 bg-emerald-500/30 px-2.5 py-1 text-xs font-extrabold text-emerald-300">
                    Same-Day
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                      Nama Pengirim *
                    </label>
                    <input
                      type="text"
                      placeholder="Nama Pengirim Paket"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-emerald-400 focus:outline-none"
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                      No. WhatsApp Pengirim *
                    </label>
                    <input
                      type="tel"
                      placeholder="0812xxxxxxx"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-emerald-400 focus:outline-none"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Kota Asal *
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Jakarta"
                        value={senderCity}
                        onChange={(e) => setSenderCity(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-emerald-400 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Kota Tujuan *
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: Bandung"
                        value={receiverCity}
                        onChange={(e) => setReceiverCity(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-emerald-400 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Alamat Jemput Paket
                      </label>
                      <input
                        type="text"
                        placeholder="Alamat Pengambilan"
                        value={pickupAddr}
                        onChange={(e) => setPickupAddr(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-emerald-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Alamat Antar Paket
                      </label>
                      <input
                        type="text"
                        placeholder="Alamat Penerima"
                        value={dropoffAddr}
                        onChange={(e) => setDropoffAddr(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:border-emerald-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Tanggal Pengiriman *
                      </label>
                      <input
                        type="date"
                        value={date}
                        min={today}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl border border-white/20 bg-white/15 px-3 py-2 text-xs font-medium text-white transition-all focus:border-emerald-400 focus:outline-none"
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10px] font-bold tracking-wider text-warm-300 uppercase">
                        Kategori Paket
                      </label>
                      <select
                        value={pkgType}
                        onChange={(e) => setPkgType(e.target.value)}
                        className="w-full cursor-pointer rounded-xl border border-white/20 bg-warm-900 px-3 py-2 text-xs font-bold text-emerald-300 focus:border-emerald-400 focus:outline-none"
                      >
                        {packageTypes.map((pt) => (
                          <option
                            key={pt}
                            value={pt}
                            className="bg-warm-950 text-white"
                          >
                            {pt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5 transition-all duration-300">
                    <label className="block text-[10px] font-bold tracking-wider text-amber-300 uppercase">
                      Deskripsi Detail Barang *
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Sebutkan isi paket secara detail (cth: Kemeja Batik, Ijazah Asli, Laptop ASUS, Sambal Goreng, dll.)"
                      value={packageDesc}
                      onChange={(e) => setPackageDesc(e.target.value)}
                      className="focus:border-amber-450 w-full rounded-xl border border-amber-400/50 bg-white/15 px-3 py-2 text-xs font-medium text-white placeholder-warm-400 transition-all focus:ring-1 focus:ring-amber-400 focus:outline-none"
                      required
                    />
                    <span className="block text-[9.5px] leading-normal font-semibold text-amber-300">
                      ⚠️ Dilarang keras mengirim barang ilegal, narkoba, benda
                      mudah meledak/terbakar, senjata, hewan, atau barang
                      curian.
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={!isFormValid}
                    className={`mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-xs font-extrabold shadow-lg transition-all ${
                      isFormValid
                        ? "cursor-pointer bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-emerald-600/20 hover:from-emerald-600 hover:to-emerald-700 active:scale-95"
                        : "cursor-not-allowed bg-white/20 text-white/50"
                    }`}
                  >
                    <span>💬</span>
                    <span>Kirim Resi via WA Admin</span>
                  </button>
                </form>
              </div>
            </div>

            {/* RIGHT COLUMN: DOMINANT Visual Cargo Showcase (Takes 7 columns on desktop) */}
            <div className="order-1 space-y-6 lg:order-2 lg:col-span-7 xl:col-span-7">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-extrabold tracking-widest text-emerald-300 uppercase backdrop-blur-md">
                  <span>📦</span> LAYANAN UTAMA 04 • PAKET KILAT SAME-DAY
                </div>
                <h1 className="text-3xl leading-[1.1] font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Titip Paket Kilat <br className="hidden sm:block" />
                  <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-emerald-500 bg-clip-text text-transparent">
                    1 Hari Sampai (Same-Day)
                  </span>
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-relaxed font-medium text-warm-200 sm:text-base">
                  Pengiriman dokumen penting, kuliner makanan, dan paket barang
                  kilat antar kota dikirim langsung via armada travel harian.
                  Tiba di kota tujuan pada hari yang sama.
                </p>
              </div>

              {/* DOMINANT Showcase Image Banner */}
              <div className="group relative overflow-hidden rounded-[32px] border border-emerald-400/30 bg-gradient-to-b from-white/15 to-white/5 p-3 shadow-2xl backdrop-blur-xl">
                <div className="relative h-72 w-full overflow-hidden rounded-[24px] bg-warm-900 sm:h-96 md:h-[420px]">
                  <Image
                    src="/images/services/paket-kilat.jpeg"
                    alt="Layanan titip paket kilat same-day antar kota Bear Trans Tour & Travel"
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    loading="eager"
                    fetchPriority="high"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-950 via-transparent to-black/20" />

                  {/* Top Overlay Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-full border border-emerald-400/40 bg-sagara-950/90 px-3.5 py-1.5 text-[11px] font-black tracking-wider text-emerald-300 uppercase shadow backdrop-blur-md">
                      ★ BEAR TRANS EXPRESS PARCEL
                    </span>
                  </div>

                  {/* Floating Right Overlay Badge */}
                  <div className="absolute top-4 right-4 hidden items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-md sm:flex">
                    <span>⚡ Hitungan Jam Sampai</span>
                  </div>

                  {/* Bottom Image Caption Overlay */}
                  <div className="absolute right-5 bottom-5 left-5 flex flex-col justify-between gap-3 text-white sm:flex-row sm:items-end">
                    <div>
                      <span className="block text-[10px] font-extrabold tracking-widest text-emerald-300 uppercase">
                        JAMINAN LAYANAN PAKET:
                      </span>
                      <h2 className="text-xl font-black tracking-tight text-white sm:text-2xl">
                        Same-Day Direct Travel Delivery
                      </h2>
                      <p className="mt-0.5 text-xs font-medium text-warm-200">
                        Bagasi Khusus Tertutup • Bebas Hujan &amp; Panas • Resi
                        Digital WA
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info Highlights */}
      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="sr-only">
          Keunggulan Titip Paket Kilat Same-Day Bear Trans
        </h2>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">⚡</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Same-Day 1 Hari Sampai
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Dikirim langsung menggunakan jadwal perjalanan shuttle travel pada
              hari yang sama tanpa inap di gudang.
            </p>
          </div>
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">🏷️</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Resi Digital WhatsApp
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Dilengkapi resi digital unik yang langsung terkirim ke WhatsApp
              untuk pelacakan barang secara presisi.
            </p>
          </div>
          <div className="rounded-2xl border border-warm-200 bg-white p-6 shadow-sm">
            <span className="mb-2 block text-3xl">📦</span>
            <h3 className="text-base font-extrabold text-warm-900">
              Aman &amp; Terjaga
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-warm-500">
              Paket diletakkan di bagasi mobil yang tertutup aman dari panas dan
              hujan.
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
