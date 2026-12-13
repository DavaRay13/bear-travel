"use client"

import React, { useState } from "react"
import {
  TicketData,
  WHATSAPP_CENTER_NUMBER,
  formatDateIndonesian,
  getWhatsAppShareUrl,
} from "@/lib/whatsapp"

interface BarcodeTicketModalProps {
  isOpen: boolean
  onClose: () => void
  data: TicketData
}

export default function BarcodeTicketModal({
  isOpen,
  onClose,
  data,
}: BarcodeTicketModalProps) {
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const type = data.serviceType || "reguler"
  let badgeLabel = "OFFICIAL E-TICKET"
  let serviceName = "Perjalanan Travel Reguler"

  if (type === "carter_drop") {
    badgeLabel = "TIKET CARTER DROP PRIVAT"
    serviceName = "Carter Drop 1-Arah (Door-to-Door)"
  } else if (type === "carter_driver") {
    badgeLabel = "TIKET CARTER + DRIVER"
    serviceName = `Carter Mobil + Driver (${data.durationDays || 1} Hari)`
  } else if (type === "paket_kilat") {
    badgeLabel = "RESI PAKET KILAT"
    serviceName = `Pengiriman Paket Kilat (${data.packageType || "Same-Day"})`
  }

  // Generate deterministic/consistent ticket code from origin, destination & date
  const ticketCode = `SGR-${data.origin ? data.origin.substring(0, 3).toUpperCase() : "JKT"}${
    data.destination ? data.destination.substring(0, 3).toUpperCase() : "BDG"
  }-${data.date ? data.date.replace(/-/g, "").slice(2) : "2026"}-${data.passengers || 1}78`

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(ticketCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleSendWA = () => {
    const message = `Halo CS Saraga Wisata, ini kode E-Tiket Barcode saya:\n\n*KODE TIKET: ${ticketCode}*\n• Layanan: ${serviceName}\n• Rute: ${data.origin} ➤ ${data.destination}\n• Tanggal: ${formatDateIndonesian(data.date)}\n\nMohon dikonfirmasi penjemputannya. Terima kasih!`
    const url = getWhatsAppShareUrl(WHATSAPP_CENTER_NUMBER, message)
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm print:static print:bg-white print:p-0">
      {/* Print Styles Injection */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable-e-ticket,
          #printable-e-ticket * {
            visibility: visible;
          }
          #printable-e-ticket {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 20px;
            box-shadow: none;
            border: 2px solid #000;
          }
        }
      `}</style>

      <div className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-warm-700 bg-warm-900 shadow-2xl print:max-h-none print:w-full print:border-0">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-warm-800 bg-sagara-950 p-4 px-6 text-white print:hidden">
          <div className="flex items-center gap-2">
            <span className="text-lg font-black text-amber-400">🎫</span>
            <h3 className="text-sm font-extrabold text-white">
              E-Tiket &amp; Barcode Saraga Wisata
            </h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm text-white transition-colors hover:bg-white/20"
            aria-label="Tutup modal"
          >
            ✕
          </button>
        </div>

        {/* Printable Ticket Area */}
        <div
          className="space-y-6 overflow-y-auto bg-warm-900 p-6 text-white"
          id="printable-e-ticket"
        >
          {/* Ticket Card Wrapper */}
          <div className="relative overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-b from-sagara-900 to-warm-950 p-6 shadow-xl">
            {/* Corner Decorative Badge */}
            <div className="absolute top-0 right-0 rounded-bl-xl bg-amber-400 px-3 py-1 text-[9px] font-black tracking-widest text-sagara-950 uppercase">
              {badgeLabel}
            </div>

            {/* Header info */}
            <div className="mb-4 border-b border-white/10 pb-4">
              <span className="block text-lg font-extrabold tracking-tight text-amber-300">
                SARAGA WISATA
              </span>
              <span className="block text-[11px] font-bold text-warm-300">
                {serviceName}
              </span>
            </div>

            {/* Ticket Code Display */}
            <div className="mb-5 rounded-xl border border-white/10 bg-black/40 p-3 text-center">
              <span className="block text-[10px] font-bold tracking-wider text-warm-400 uppercase">
                Nomor Kode Tiket (Booking ID)
              </span>
              <span className="mt-0.5 block font-mono text-xl font-black tracking-widest text-amber-400 sm:text-2xl">
                {ticketCode}
              </span>
            </div>

            {/* SVG 1D Barcode Rendering */}
            <div className="my-4 rounded-xl bg-white p-3.5 text-center shadow-md">
              <svg
                className="mx-auto h-16 max-h-16 w-full"
                viewBox="0 0 300 60"
                preserveAspectRatio="none"
              >
                {/* SVG Vertical Barcode simulation */}
                <rect x="10" y="5" width="4" height="40" fill="#000" />
                <rect x="16" y="5" width="2" height="40" fill="#000" />
                <rect x="22" y="5" width="6" height="40" fill="#000" />
                <rect x="32" y="5" width="2" height="40" fill="#000" />
                <rect x="38" y="5" width="4" height="40" fill="#000" />
                <rect x="46" y="5" width="8" height="40" fill="#000" />
                <rect x="58" y="5" width="3" height="40" fill="#000" />
                <rect x="64" y="5" width="5" height="40" fill="#000" />
                <rect x="73" y="5" width="2" height="40" fill="#000" />
                <rect x="78" y="5" width="6" height="40" fill="#000" />
                <rect x="88" y="5" width="4" height="40" fill="#000" />
                <rect x="96" y="5" width="2" height="40" fill="#000" />
                <rect x="102" y="5" width="7" height="40" fill="#000" />
                <rect x="112" y="5" width="3" height="40" fill="#000" />
                <rect x="118" y="5" width="5" height="40" fill="#000" />
                <rect x="126" y="5" width="2" height="40" fill="#000" />
                <rect x="132" y="5" width="6" height="40" fill="#000" />
                <rect x="142" y="5" width="4" height="40" fill="#000" />
                <rect x="150" y="5" width="2" height="40" fill="#000" />
                <rect x="156" y="5" width="8" height="40" fill="#000" />
                <rect x="168" y="5" width="3" height="40" fill="#000" />
                <rect x="174" y="5" width="5" height="40" fill="#000" />
                <rect x="182" y="5" width="2" height="40" fill="#000" />
                <rect x="188" y="5" width="6" height="40" fill="#000" />
                <rect x="198" y="5" width="4" height="40" fill="#000" />
                <rect x="206" y="5" width="2" height="40" fill="#000" />
                <rect x="212" y="5" width="7" height="40" fill="#000" />
                <rect x="222" y="5" width="3" height="40" fill="#000" />
                <rect x="228" y="5" width="5" height="40" fill="#000" />
                <rect x="236" y="5" width="2" height="40" fill="#000" />
                <rect x="242" y="5" width="6" height="40" fill="#000" />
                <rect x="252" y="5" width="4" height="40" fill="#000" />
                <rect x="260" y="5" width="2" height="40" fill="#000" />
                <rect x="266" y="5" width="8" height="40" fill="#000" />
                <rect x="278" y="5" width="4" height="40" fill="#000" />
                <rect x="286" y="5" width="2" height="40" fill="#000" />
              </svg>
              <span className="mt-1 block font-mono text-[11px] font-bold tracking-widest text-zinc-800">
                *{ticketCode}*
              </span>
            </div>

            {/* Main Ticket Grid */}
            <div className="mt-4 grid grid-cols-2 gap-4 border-t border-white/10 pt-2 text-xs">
              <div>
                <span className="block text-[10px] font-semibold text-warm-400 uppercase">
                  Rute Perjalanan
                </span>
                <span className="mt-0.5 block text-sm font-bold text-white">
                  {data.origin} ➔ {data.destination}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold text-warm-400 uppercase">
                  Tanggal
                </span>
                <span className="mt-0.5 block text-xs font-bold text-amber-300">
                  {formatDateIndonesian(data.date)}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold text-warm-400 uppercase">
                  Jam Keberangkatan
                </span>
                <span className="mt-0.5 block text-xs font-bold text-emerald-400">
                  {data.depTime
                    ? `${data.depTime} (WA Fleksibel)`
                    : "Fleksibel via WA"}
                </span>
              </div>
              <div>
                <span className="block text-[10px] font-semibold text-warm-400 uppercase">
                  Jumlah Penumpang
                </span>
                <span className="mt-0.5 block text-xs font-bold text-white">
                  {data.passengers} Seat (
                  {data.seats && data.seats.length > 0
                    ? data.seats.join(", ")
                    : "Kursi WA"}
                  )
                </span>
              </div>
            </div>

            {/* Passenger & Address Details */}
            {data.name && (
              <div className="mt-4 border-t border-white/10 pt-3 text-xs">
                <span className="block text-[10px] font-semibold text-warm-400 uppercase">
                  Pemesan
                </span>
                <span className="block font-bold text-white">
                  {data.name} {data.phone ? `(${data.phone})` : ""}
                </span>
              </div>
            )}

            {(data.pickupAddr || data.dropoffAddr) && (
              <div className="mt-3 space-y-1.5 border-t border-white/10 pt-3 text-[11px]">
                {data.pickupAddr && (
                  <div>
                    <span className="block text-[9px] font-bold text-warm-400 uppercase">
                      Alamat Jemput Door-to-Door
                    </span>
                    <span className="block font-medium text-warm-100">
                      {data.pickupAddr}
                    </span>
                  </div>
                )}
                {data.dropoffAddr && (
                  <div>
                    <span className="block text-[9px] font-bold text-warm-400 uppercase">
                      Alamat Antar Tujuan
                    </span>
                    <span className="block font-medium text-warm-100">
                      {data.dropoffAddr}
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Action Controls */}
        <div className="space-y-2 border-t border-warm-800 bg-sagara-950 p-4 print:hidden">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-xs font-extrabold text-sagara-950 shadow-lg shadow-amber-400/20 transition-all hover:bg-amber-500 active:scale-[0.98]"
            >
              🖨️ Cetak Barcode Tiket
            </button>
            <button
              type="button"
              onClick={handleCopyCode}
              className="flex items-center justify-center gap-1.5 rounded-xl border border-warm-700 px-4 py-3 text-xs font-bold text-white transition-all hover:bg-warm-800"
            >
              {copied ? "✅ Tersalin!" : "📋 Salin Kode"}
            </button>
          </div>
          <button
            type="button"
            onClick={handleSendWA}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition-all hover:bg-emerald-700"
          >
            💬 Kirim Kode Tiket ke WhatsApp CS
          </button>
        </div>
      </div>
    </div>
  )
}
