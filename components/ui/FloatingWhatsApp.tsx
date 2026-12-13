"use client"

import React, { useState } from "react"
import { WHATSAPP_CENTER_DISPLAY, WHATSAPP_CENTER_NUMBER } from "@/lib/whatsapp"

export default function FloatingWhatsApp() {
  const [isHovered, setIsHovered] = useState(false)
  const defaultMsg = encodeURIComponent(
    "Halo CS Saraga Wisata, saya ingin bertanya / pesan tiket travel."
  )
  const waUrl = `https://wa.me/${WHATSAPP_CENTER_NUMBER}?text=${defaultMsg}`

  return (
    <div className="pointer-events-auto fixed right-4 bottom-20 z-50 flex items-center gap-3 sm:right-8 sm:bottom-8">
      {/* Tooltip Popup on Hover / Desktop */}
      <div
        className={`origin-right rounded-2xl border border-emerald-500/30 bg-sagara-950/95 px-4 py-2.5 text-white shadow-2xl backdrop-blur-md transition-all duration-300 ${
          isHovered
            ? "translate-x-0 scale-100 opacity-100"
            : "pointer-events-none hidden translate-x-4 scale-90 opacity-0 sm:block"
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-xs font-extrabold text-white">
            CS Saraga Wisata
          </span>
        </div>
        <p className="mt-0.5 text-[11px] font-bold text-emerald-300">
          {WHATSAPP_CENTER_DISPLAY} (Fast Response 24/7)
        </p>
      </div>

      {/* Floating Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Chat WhatsApp CS Owner Saraga Wisata"
        className="group relative flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl shadow-emerald-500/40 transition-all duration-300 hover:scale-110 hover:bg-emerald-600 hover:shadow-emerald-500/60 active:scale-95 sm:h-16 sm:w-16"
      >
        {/* Pulsing Outer Ring */}
        <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />

        {/* WhatsApp Icon */}
        <svg
          className="relative z-10 h-7 w-7 fill-current sm:h-8 sm:w-8"
          viewBox="0 0 24 24"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
      </a>
    </div>
  )
}
