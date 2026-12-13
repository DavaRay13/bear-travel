"use client"

import React, { useState } from "react"
import {
  TicketData,
  WHATSAPP_CENTER_NUMBER,
  formatTicketToWhatsAppMessage,
  getWhatsAppShareUrl,
} from "@/lib/whatsapp"

interface WhatsAppTicketModalProps {
  isOpen: boolean
  onClose: () => void
  data: TicketData
}

export default function WhatsAppTicketModal({
  isOpen,
  onClose,
  data,
}: WhatsAppTicketModalProps) {
  const [copied, setCopied] = useState(false)

  if (!isOpen) return null

  const rawMessage = formatTicketToWhatsAppMessage(data)

  // Format message text with basic WhatsApp formatting (*bold*) for rendering in UI
  const renderFormattedPreview = (text: string) => {
    const lines = text.split("\n")
    return lines.map((line, idx) => {
      // Replace *word* with bold text
      const parts = line.split(/(\*[^*]+\*)/g)
      return (
        <React.Fragment key={idx}>
          {parts.map((part, pIdx) => {
            if (part.startsWith("*") && part.endsWith("*")) {
              return (
                <strong
                  key={pIdx}
                  className="font-extrabold text-emerald-950 dark:text-emerald-300"
                >
                  {part.slice(1, -1)}
                </strong>
              )
            }
            return part
          })}
          {idx < lines.length - 1 && <br />}
        </React.Fragment>
      )
    })
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawMessage)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Fallback
    }
  }

  const handleSendWA = () => {
    const url = getWhatsAppShareUrl(WHATSAPP_CENTER_NUMBER, rawMessage)
    window.open(url, "_blank", "noopener,noreferrer")
  }

  const now = new Date()
  const timeStr = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <div className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-3xl border border-emerald-800 bg-emerald-950 shadow-2xl">
        {/* WhatsApp Chat Header */}
        <div className="flex items-center justify-between border-b border-emerald-900 bg-[#075e54] p-4 text-white shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-400 text-sm font-black text-sagara-950 shadow">
              SW
            </div>
            <div>
              <h3 className="text-sm leading-snug font-bold">
                CS Saraga Wisata Official
              </h3>
              <p className="flex items-center gap-1.5 text-[11px] text-emerald-200">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                Online | Format Tiket WhatsApp
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-lg text-white transition-colors hover:bg-white/20"
            aria-label="Tutup modal"
          >
            ✕
          </button>
        </div>

        {/* WhatsApp Wallpaper & Message Container */}
        <div
          className="flex-1 space-y-4 overflow-y-auto bg-[#efeae2] p-4 dark:bg-[#0b141a]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.03) 1px, transparent 1px)`,
            backgroundSize: "16px 16px",
          }}
        >
          {/* Information badge */}
          <div className="my-2 text-center">
            <span className="inline-block rounded-lg border border-warm-200/50 bg-white/80 px-3 py-1 text-[11px] font-semibold text-warm-700 shadow-sm backdrop-blur dark:border-zinc-700 dark:bg-zinc-800/80 dark:text-zinc-300">
              🔒 Tiket dibuat otomatis &amp; siap dikirim ke WA Admin.
            </span>
          </div>

          {/* Outgoing Message Bubble */}
          <div className="flex justify-end">
            <div className="relative max-w-[88%] rounded-2xl rounded-tr-none border border-emerald-200 bg-[#dcf8c6] p-3.5 font-sans text-xs leading-relaxed text-zinc-900 shadow-md sm:max-w-[82%] dark:border-emerald-700/50 dark:bg-[#005c4b] dark:text-zinc-100">
              <div className="break-words select-text">
                {renderFormattedPreview(rawMessage)}
              </div>

              {/* Message metadata */}
              <div className="mt-2 flex items-center justify-end gap-1 text-[10px] font-medium text-zinc-500 dark:text-emerald-300/80">
                <span>{timeStr}</span>
                <span className="font-bold text-emerald-600 dark:text-emerald-300">
                  ✓✓
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex gap-2 border-t border-warm-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <button
            type="button"
            onClick={handleCopy}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-warm-200 px-4 py-3.5 text-xs font-bold text-warm-800 transition-all hover:bg-warm-100 active:scale-[0.98] dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {copied ? "✅ Tersalin!" : "📋 Salin Teks Tiket"}
          </button>
          <button
            type="button"
            onClick={handleSendWA}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3.5 text-xs font-extrabold text-white shadow-lg shadow-emerald-600/20 transition-all hover:bg-emerald-700 active:scale-[0.98]"
          >
            💬 Kirim Tiket Ke WA Admin
          </button>
        </div>
      </div>
    </div>
  )
}
