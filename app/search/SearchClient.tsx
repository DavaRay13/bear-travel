"use client"

import React, { useState, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import WhatsAppTicketModal from "@/components/WhatsAppTicketModal"
import { TicketData } from "@/lib/whatsapp"

const mockSchedules = [
  {
    id: "SCH-001",
    operator: "Bear Trans Executive Class",
    vehicle: "Toyota Hiace Commuter",
    depTime: "Sesi Pagi",
    timeNote: "06:00 - 12:00 (Jam Fleksibel)",
    arrTime: "Estimasi 3 jam",
    duration: "Door-to-Door",
    remainingSeats: 8,
    facilities: ["AC", "USB Charger", "Reclining Seat", "Air Minum"],
    rating: "4.8",
  },
  {
    id: "SCH-002",
    operator: "Bear Trans Royal Class",
    vehicle: "Toyota Hiace Premio",
    depTime: "Sesi Siang",
    timeNote: "12:00 - 17:00 (Jam Fleksibel)",
    arrTime: "Estimasi 3 jam",
    duration: "Door-to-Door",
    remainingSeats: 4,
    facilities: [
      "AC",
      "USB Charger",
      "Premium Reclining Seat",
      "Wifi",
      "Snack",
    ],
    rating: "4.9",
  },
  {
    id: "SCH-003",
    operator: "Bear Trans Executive Class",
    vehicle: "Toyota Hiace Commuter",
    depTime: "Sesi Malam",
    timeNote: "18:00 - 23:00 (Jam Fleksibel)",
    arrTime: "Estimasi 3 jam",
    duration: "Door-to-Door",
    remainingSeats: 11,
    facilities: ["AC", "USB Charger", "Reclining Seat", "Air Minum"],
    rating: "4.8",
  },
  {
    id: "SCH-004",
    operator: "Bear Trans Royal VIP Class",
    vehicle: "Toyota Hiace Premio",
    depTime: "Full Fleksibel",
    timeNote: "Sesuai Permintaan Penumpang",
    arrTime: "Estimasi 3 jam",
    duration: "Door-to-Door Custom",
    remainingSeats: 6,
    facilities: [
      "AC",
      "USB Charger",
      "Premium Reclining Seat",
      "Wifi",
      "Snack",
    ],
    rating: "5.0",
  },
]

function SearchResults() {
  const searchParams = useSearchParams()
  const origin = searchParams.get("origin") || "Jakarta"
  const destination = searchParams.get("destination") || "Bandung"
  const date = searchParams.get("date") || ""
  const passengers = Number(searchParams.get("passengers")) || 1

  const [isWAModalOpen, setIsWAModalOpen] = useState(false)
  const [selectedTicketData, setSelectedTicketData] =
    useState<TicketData | null>(null)

  // Format Date to read nicely in ID
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "Pilih Tanggal"
    try {
      const d = new Date(dateStr)
      return d.toLocaleDateString("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    } catch {
      return dateStr
    }
  }

  const handlePrintWA = (schedule?: (typeof mockSchedules)[0]) => {
    setSelectedTicketData({
      origin,
      destination,
      date,
      passengers,
      scheduleId: schedule?.id,
      operator: schedule?.operator,
      vehicle: schedule?.vehicle,
      depTime: schedule?.depTime,
      arrTime: schedule?.arrTime,
    })
    setIsWAModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-warm-50 pt-24 pb-16">
      {/* Search info bar */}
      <div className="sticky top-16 z-30 bg-sagara-800 py-4 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="text-base font-bold text-amber-300">{origin}</span>
            <svg
              className="h-4 w-4 text-warm-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
            <span className="text-base font-bold text-amber-300">
              {destination}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-sagara-100">
            <span>📅 {formatDate(date)}</span>
            <span className="hidden sm:inline">|</span>
            <span>👤 {passengers} Penumpang</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handlePrintWA()}
              className="flex cursor-pointer items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-emerald-500"
            >
              💬 Order Tiket WA
            </button>
            <Link
              href="/#cari"
              className="rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-center text-xs font-bold text-white transition-colors hover:bg-white/20"
            >
              Ubah
            </Link>
          </div>
        </div>
      </div>

      {/* Main content grid */}
      <div className="mx-auto mt-8 max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="sr-only">
          Cari Jadwal Travel {origin} ke {destination} - Bear Trans Tour &amp; Travel
        </h1>
        {/* Info banner about flexible departure time & WA ordering */}
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900 shadow-sm">
          <span className="text-base">ℹ️</span>
          <div>
            <p className="font-extrabold text-emerald-950">
              Jam Keberangkatan Fleksibel (Door-to-Door)
            </p>
            <p className="mt-0.5 leading-relaxed text-emerald-800">
              Semua penentuan jam penjemputan dan reservasi tiket dilakukan
              langsung melalui chat **WhatsApp**. Pilih sesi perjalanan yang
              Anda inginkan di bawah ini.
            </p>
          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-bold text-warm-900">
            Pilihan Sesi &amp; Armada
          </h2>
          <span className="rounded-full border border-warm-200 bg-white px-3 py-1 text-xs font-semibold text-warm-500 shadow-sm">
            {mockSchedules.length} Sesi Tersedia
          </span>
        </div>

        <div className="space-y-4">
          {mockSchedules.map((schedule) => {
            return (
              <div
                key={schedule.id}
                className="flex flex-col justify-between gap-6 rounded-2xl border border-warm-200 bg-white p-5 transition-all duration-300 hover:border-sagara-300 hover:shadow-lg sm:p-6 md:flex-row"
              >
                {/* Operator info and timeline */}
                <div className="flex-1">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="rounded-md bg-sagara-50 px-2.5 py-1 text-xs font-bold text-sagara-600">
                      {schedule.operator}
                    </span>
                    <span className="text-xs font-medium text-warm-400">
                      🚐 {schedule.vehicle}
                    </span>
                    <span className="ml-auto text-xs font-bold text-amber-500 md:ml-0">
                      ★ {schedule.rating}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-6">
                    {/* Departure time */}
                    <div className="text-center md:text-left">
                      <span className="block text-xl leading-none font-black text-warm-900">
                        {schedule.depTime}
                      </span>
                      <span className="mt-1 block text-[11px] font-bold text-emerald-700">
                        {schedule.timeNote}
                      </span>
                      <span className="mt-0.5 block text-[10px] font-bold tracking-wider text-warm-400 uppercase">
                        {origin}
                      </span>
                    </div>

                    {/* Timeline connection */}
                    <div className="flex flex-1 flex-col items-center gap-1.5 px-2">
                      <span className="text-[10px] font-bold text-warm-400">
                        {schedule.duration}
                      </span>
                      <div className="flex w-full items-center gap-1">
                        <div className="h-2 w-2 rounded-full bg-sagara-400" />
                        <div className="bg-dashed h-0.5 flex-1 bg-warm-200" />
                        <div className="h-2 w-2 rounded-full bg-amber-500" />
                      </div>
                      <span className="text-[10px] font-semibold text-amber-600">
                        Layanan Door-to-Door
                      </span>
                    </div>

                    {/* Arrival time */}
                    <div className="text-center md:text-right">
                      <span className="block text-sm leading-none font-bold text-warm-700">
                        {schedule.arrTime}
                      </span>
                      <span className="mt-1.5 block text-[10px] font-bold tracking-wider text-warm-400 uppercase">
                        {destination}
                      </span>
                    </div>
                  </div>

                  {/* Facilities list */}
                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-warm-100 pt-4">
                    {schedule.facilities.map((facility) => (
                      <span
                        key={facility}
                        className="rounded-md bg-warm-100 px-2 py-0.5 text-[10px] font-medium text-warm-500"
                      >
                        {facility}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Pricing & select action */}
                <div className="flex flex-row items-center justify-between gap-3 border-t border-warm-100 pt-4 md:w-52 md:flex-col md:justify-center md:border-t-0 md:border-l md:pt-0 md:pl-6 md:text-center">
                  <div>
                    <span className="block text-[10px] font-semibold text-warm-400">
                      Tarif Tiket
                    </span>
                    <span className="mt-0.5 block rounded-lg border border-sagara-100 bg-sagara-50 px-2.5 py-1 text-xs leading-tight font-bold text-sagara-700">
                      Dihitung via WA
                    </span>
                  </div>

                  <div className="w-full space-y-2 sm:w-auto md:w-full">
                    <span className="block text-[10px] font-bold text-red-500 md:text-center">
                      Sisa {schedule.remainingSeats} Kursi!
                    </span>
                    <Link
                      href={`/booking?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(
                        destination
                      )}&date=${encodeURIComponent(date)}&passengers=${passengers}&scheduleId=${
                        schedule.id
                      }&operator=${encodeURIComponent(schedule.operator)}&vehicle=${encodeURIComponent(
                        schedule.vehicle
                      )}&depTime=${schedule.depTime}`}
                      className="block w-full rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2.5 text-center text-xs font-extrabold text-sagara-950 shadow-md shadow-amber-500/20 transition-all hover:from-amber-500 hover:to-amber-600 active:scale-95"
                    >
                      Pilih Sesi &amp; Pesan
                    </Link>
                    <button
                      type="button"
                      onClick={() => handlePrintWA(schedule)}
                      className="flex w-full cursor-pointer items-center justify-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-800 transition-all hover:bg-emerald-100 active:scale-95"
                    >
                      💬 Form Tiket WA
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {selectedTicketData && (
        <WhatsAppTicketModal
          isOpen={isWAModalOpen}
          onClose={() => setIsWAModalOpen(false)}
          data={selectedTicketData}
        />
      )}
    </div>
  )
}

function SearchLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-warm-50">
      <div className="text-center">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-sagara-600 border-t-transparent" />
        <p className="font-medium text-warm-500">Mencari Jadwal Terbaik...</p>
      </div>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<SearchLoading />}>
      <SearchResults />
    </Suspense>
  )
}
