"use client"

import React, { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal"
import {
  TicketData,
  formatTicketToWhatsAppMessage,
  getWhatsAppShareUrl,
} from "@/lib/whatsapp"

function BookingWizard() {
  const searchParams = useSearchParams()
  const origin = searchParams.get("origin") || "Jakarta"
  const destination = searchParams.get("destination") || "Bandung"
  const date = searchParams.get("date") || ""
  const passengers = Number(searchParams.get("passengers")) || 1
  const operator = searchParams.get("operator") || "Bear Trans Executive Class"
  const vehicle = searchParams.get("vehicle") || "Toyota Hiace Premio"
  const depTime = searchParams.get("depTime") || "07:30"

  const [isWAModalOpen, setIsWAModalOpen] = useState(false)

  const currentTicketData: TicketData = {
    serviceType: "reguler",
    origin,
    destination,
    date,
    passengers,
    operator,
    vehicle,
    depTime,
    seats: [`${passengers} Seat`],
  }

  const handleOpenWhatsApp = () => {
    const whatsappMessage = formatTicketToWhatsAppMessage(currentTicketData)
    const waLink = getWhatsAppShareUrl(undefined, whatsappMessage)
    window.open(waLink, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="min-h-screen bg-warm-50 pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left Content: Direct WhatsApp Hook Card */}
          <div className="space-y-6 rounded-3xl border border-warm-200 bg-white p-6 shadow-xl shadow-sagara-950/5 sm:p-8 lg:col-span-8">
            <div>
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-extrabold tracking-wider text-emerald-700 uppercase">
                ✅ Tanpa Isi Formulir Panjang
              </span>
              <h1 className="text-2xl leading-tight font-extrabold text-warm-900 sm:text-3xl">
                Pesan Tiket Langsung via WhatsApp
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-warm-600">
                Klik tombol hijau di bawah ini. Pesan berisi rute dan jadwal
                Anda sudah kami siapkan otomatis — Anda tinggal tekan{" "}
                <strong className="text-warm-900">Kirim</strong> di WhatsApp,
                lalu Admin kami akan langsung membantu titik jemput dan
                kursinya.
              </p>
            </div>

            {/* 3 Simple Steps for Non-Tech-Savvy Users */}
            <div className="space-y-3 rounded-2xl border border-warm-200 bg-warm-50 p-5">
              <p className="text-xs font-extrabold tracking-wider text-warm-800 uppercase">
                Cara Pesannya Sangat Mudah:
              </p>
              <ul className="space-y-2.5 text-sm text-warm-700">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                    1
                  </span>
                  <span>
                    Klik tombol{" "}
                    <strong className="text-warm-900">
                      Klik di Sini untuk Pesan via WhatsApp
                    </strong>{" "}
                    di bawah.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                    2
                  </span>
                  <span>
                    Aplikasi WhatsApp akan terbuka dengan pesan perjalanan yang
                    sudah tertulis otomatis.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">
                    3
                  </span>
                  <span>
                    Tekan <strong className="text-warm-900">Kirim</strong>, lalu
                    kirim lokasi jemput (bisa shareloc) langsung ke Admin CS
                    kami.
                  </span>
                </li>
              </ul>
            </div>

            {/* Primary WhatsApp CTA Hook */}
            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={handleOpenWhatsApp}
                className="flex w-full cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl bg-[#25D366] px-6 py-4 text-base font-extrabold text-white shadow-lg shadow-emerald-600/25 transition-all hover:bg-[#1ebe5d] active:scale-[0.99] sm:text-lg"
              >
                <span>💬 Klik di Sini untuk Pesan via WhatsApp</span>
                <span className="text-xs font-semibold text-emerald-50">
                  Langsung terhubung ke Admin CS • Pesan sudah terisi otomatis
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsWAModalOpen(true)}
                className="w-full cursor-pointer rounded-xl border border-warm-200 bg-warm-100 px-4 py-3 text-xs font-bold text-warm-700 transition-all hover:bg-warm-200"
              >
                🔍 Lihat Contoh Pesan yang Akan Dikirim
              </button>
            </div>
          </div>

          {/* Right sidebar: Booking summary */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-warm-200 bg-white p-6 shadow-lg">
              <h2 className="border-b border-warm-100 pb-3 text-sm font-bold text-warm-900">
                Detail Keberangkatan
              </h2>
              <div className="mt-4 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-warm-500">Operator</span>
                  <span className="text-right font-bold text-sagara-800">
                    {operator}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-warm-500">Armada</span>
                  <span className="text-right font-medium text-warm-700">
                    {vehicle}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-warm-500">Rute</span>
                  <span className="text-right font-bold text-warm-800">
                    {origin} ➔ {destination}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-warm-500">Jadwal</span>
                  <span className="text-warm-850 text-right font-bold">
                    {depTime} WIB
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-warm-500">
                    Jumlah Penumpang
                  </span>
                  <span className="text-right font-bold text-sagara-600">
                    {passengers} Orang
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-warm-500">Tanggal</span>
                  <span className="text-right font-medium text-warm-700">
                    {date || "Sesuai Konfirmasi"}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-warm-200 bg-white p-6 shadow-lg">
              <h2 className="border-b border-warm-100 pb-3 text-sm font-bold text-warm-900">
                Informasi Pembayaran
              </h2>
              <div className="mt-4 space-y-3">
                <p className="text-xs leading-relaxed text-warm-500">
                  Semua transaksi pembayaran dan konfirmasi tiket Bear Trans
                  dilakukan langsung oleh CS operator via WhatsApp.
                </p>
                <div className="mt-4 border-t border-warm-100 pt-3">
                  <span className="block text-[10px] font-bold tracking-wider text-sagara-600 uppercase">
                    Metode Pembayaran
                  </span>
                  <span className="mt-1 block text-xs font-bold text-warm-700">
                    Transfer Bank &amp; Digital Wallet (E-Wallet)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <WhatsAppTicketModal
        isOpen={isWAModalOpen}
        onClose={() => setIsWAModalOpen(false)}
        data={currentTicketData}
      />
    </div>
  )
}

function BookingLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-warm-50">
      <div className="text-center">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-sagara-600 border-t-transparent" />
        <p className="font-medium text-warm-500">Memuat Halaman Pemesanan...</p>
      </div>
    </div>
  )
}

export default function BookingPage() {
  return (
    <Suspense fallback={<BookingLoading />}>
      <BookingWizard />
    </Suspense>
  )
}
