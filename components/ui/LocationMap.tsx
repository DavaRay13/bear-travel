"use client"

import React, { useEffect, useRef, useState } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import {
  BUSINESS_ADDRESS_SUKABUMI_FULL,
  BUSINESS_COORDS,
  BUSINESS_MAPS_URL,
  BUSINESS_PHONE_SUKABUMI_DISPLAY,
  SITE_NAME,
} from "@/lib/site"

interface LocationMapProps {
  heightClassName?: string
  zoom?: number
  className?: string
}

export default function LocationMap({
  heightClassName = "h-64 sm:h-72",
  zoom = 15,
  className = "",
}: LocationMapProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const [shouldRenderMap, setShouldRenderMap] = useState(false)

  // Lazy-init only when the footer map approaches the viewport (protects LCP/TBT)
  useEffect(() => {
    const el = wrapperRef.current
    if (!el || shouldRenderMap) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRenderMap(true)
          observer.disconnect()
        }
      },
      { rootMargin: "250px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [shouldRenderMap])

  useEffect(() => {
    if (!shouldRenderMap || !mapContainerRef.current || mapInstanceRef.current) {
      return
    }

    const { lat, lng } = BUSINESS_COORDS

    const map = L.map(mapContainerRef.current, {
      center: [lat, lng],
      zoom,
      scrollWheelZoom: false,
      zoomControl: true,
    })

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map)

    // Custom brand marker (avoids broken webpack default marker PNG paths)
    const pinIcon = L.divIcon({
      className: "bear-trans-map-pin",
      html: `
        <div style="position:relative;display:flex;align-items:center;justify-content:center;width:40px;height:40px;">
          <span style="position:absolute;inset:2px;border-radius:9999px;background:rgba(245,166,35,0.35);animation:ping 1.8s cubic-bezier(0,0,0.2,1) infinite;"></span>
          <div style="position:relative;width:30px;height:30px;border-radius:9999px 9999px 9999px 0;transform:rotate(-45deg);background:#201815;border:2.5px solid #f5a623;box-shadow:0 6px 16px rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;">
            <span style="width:9px;height:9px;border-radius:9999px;background:#f5a623;"></span>
          </div>
        </div>
      `,
      iconSize: [40, 40],
      iconAnchor: [20, 36],
      popupAnchor: [0, -34],
    })

    const popupHtml = `
      <div style="font-family:inherit;min-width:200px;max-width:240px;color:#201815;line-height:1.45;">
        <div style="font-weight:800;font-size:13px;margin-bottom:4px;">${SITE_NAME}</div>
        <div style="font-size:11px;color:#44332c;margin-bottom:6px;">${BUSINESS_ADDRESS_SUKABUMI_FULL}</div>
        <div style="font-size:11px;font-weight:700;color:#201815;margin-bottom:8px;">WA: ${BUSINESS_PHONE_SUKABUMI_DISPLAY}</div>
        <a href="${BUSINESS_MAPS_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:4px;background:#201815;color:#fbbf24;text-decoration:none;font-size:11px;font-weight:700;padding:6px 10px;border-radius:8px;">
          Buka di Google Maps →
        </a>
      </div>
    `

    const marker = L.marker([lat, lng], { icon: pinIcon }).addTo(map)
    marker.bindPopup(popupHtml, { closeButton: true }).openPopup()

    // Ensure tiles render crisply after layout settles
    window.setTimeout(() => {
      map.invalidateSize()
    }, 150)

    mapInstanceRef.current = map

    return () => {
      map.remove()
      mapInstanceRef.current = null
    }
  }, [shouldRenderMap, zoom])

  return (
    <div
      ref={wrapperRef}
      className={`relative w-full overflow-hidden rounded-2xl border border-white/15 bg-warm-900 ${heightClassName} ${className}`}
    >
      <div
        ref={mapContainerRef}
        className="h-full w-full"
        aria-label={`Peta lokasi ${SITE_NAME}`}
      />
      {!shouldRenderMap && (
        <div className="absolute inset-0 flex items-center justify-center bg-warm-900/90 text-xs font-medium text-warm-300">
          Memuat peta lokasi...
        </div>
      )}
    </div>
  )
}
