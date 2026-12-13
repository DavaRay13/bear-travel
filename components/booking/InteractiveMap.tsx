"use client"

import React, { useState, useRef, useEffect } from "react"

interface InteractiveMapProps {
  onLocationUpdate: (data: {
    pickupAddr: string
    pickupPatokan: string
    dropoffAddr: string
    dropoffPatokan: string
    pickupCoords: string
    dropoffCoords: string
  }) => void
}

export default function InteractiveMap({
  onLocationUpdate,
}: InteractiveMapProps) {
  const [pickupAddr, setPickupAddr] = useState("")
  const [pickupPatokan, setPickupPatokan] = useState("")
  const [dropoffAddr, setDropoffAddr] = useState("")
  const [dropoffPatokan, setDropoffPatokan] = useState("")

  const [activePinType, setActivePinType] = useState<"pickup" | "dropoff">(
    "pickup"
  )
  const [pickupPin, setPickupPin] = useState<{ x: number; y: number } | null>(
    null
  )
  const [dropoffPin, setDropoffPin] = useState<{ x: number; y: number } | null>(
    null
  )

  const mapRef = useRef<HTMLDivElement>(null)
  const mapCenter = { x: 200, y: 150 }

  // Handle click on map canvas to set pins
  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mapRef.current) return
    const rect = mapRef.current.getBoundingClientRect()
    const x = Math.round(e.clientX - rect.left)
    const y = Math.round(e.clientY - rect.top)

    if (activePinType === "pickup") {
      setPickupPin({ x, y })
      if (!pickupAddr) {
        setPickupAddr(`Titik Penjemputan Area (${x}, ${y})`)
      }
      setActivePinType("dropoff") // auto toggle to next pin type
    } else {
      setDropoffPin({ x, y })
      if (!dropoffAddr) {
        setDropoffAddr(`Titik Pengantaran Area (${x}, ${y})`)
      }
    }
  }

  // Push updates to parent
  useEffect(() => {
    onLocationUpdate({
      pickupAddr,
      pickupPatokan,
      dropoffAddr,
      dropoffPatokan,
      pickupCoords: pickupPin ? `${pickupPin.x},${pickupPin.y}` : "",
      dropoffCoords: dropoffPin ? `${dropoffPin.x},${dropoffPin.y}` : "",
    })
  }, [
    pickupAddr,
    pickupPatokan,
    dropoffAddr,
    dropoffPatokan,
    pickupPin,
    dropoffPin,
    onLocationUpdate,
  ])

  return (
    <div className="space-y-6">
      {/* Map selection UI */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-bold tracking-wider text-warm-500 uppercase">
            Penanda Peta Lokasi (Door-to-Door)
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActivePinType("pickup")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                activePinType === "pickup"
                  ? "bg-sagara-600 text-white shadow-sm"
                  : "bg-warm-100 text-warm-600 hover:bg-warm-200"
              }`}
            >
              📍 Set Titik Jemput
            </button>
            <button
              type="button"
              onClick={() => setActivePinType("dropoff")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                activePinType === "dropoff"
                  ? "bg-amber-500 text-sagara-950 shadow-sm"
                  : "bg-warm-100 text-warm-600 hover:bg-warm-200"
              }`}
            >
              📍 Set Titik Antar
            </button>
          </div>
        </div>

        {/* Map Canvas Container */}
        <div
          ref={mapRef}
          onClick={handleMapClick}
          className="relative h-[280px] w-full cursor-crosshair overflow-hidden rounded-2xl border-2 border-warm-200 bg-emerald-50/40 shadow-inner select-none"
        >
          {/* Simulated Roads Grid */}
          <div className="absolute inset-0 bg-[radial-gradient(#d4d4ce_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

          {/* Mock Roads */}
          <div className="absolute inset-x-0 top-1/2 h-8 -translate-y-1/2 bg-warm-200/60" />
          <div className="absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-warm-200/60" />
          <div className="absolute top-1/4 left-1/4 h-4 w-full origin-top-left -rotate-12 transform bg-warm-200/40" />

          {/* Central Office Icon */}
          <div
            className="absolute z-10 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-sagara-800 shadow-md"
            style={{ left: mapCenter.x, top: mapCenter.y }}
            title="Pool Keberangkatan Sagara"
          >
            <span className="text-[8px] text-white">🏢</span>
          </div>

          {/* Connectors (Dashed Line between pins) */}
          {pickupPin && (
            <svg className="pointer-events-none absolute inset-0 h-full w-full">
              <line
                x1={mapCenter.x}
                y1={mapCenter.y}
                x2={pickupPin.x}
                y2={pickupPin.y}
                stroke="#0284c7"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>
          )}
          {dropoffPin && (
            <svg className="pointer-events-none absolute inset-0 h-full w-full">
              <line
                x1={mapCenter.x}
                y1={mapCenter.y}
                x2={dropoffPin.x}
                y2={dropoffPin.y}
                stroke="#f5a623"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
            </svg>
          )}

          {/* Pickup Pin */}
          {pickupPin && (
            <div
              className="absolute z-20 flex h-8 w-8 -translate-x-1/2 -translate-y-[85%] animate-bounce flex-col items-center justify-center"
              style={{ left: pickupPin.x, top: pickupPin.y }}
            >
              <span className="text-2xl drop-shadow">📍</span>
              <span className="-mt-1 block rounded-full border border-white bg-sagara-600 px-1.5 py-0.5 text-[8px] font-extrabold text-white shadow">
                Jemput
              </span>
            </div>
          )}

          {/* Dropoff Pin */}
          {dropoffPin && (
            <div
              className="absolute z-20 flex h-8 w-8 -translate-x-1/2 -translate-y-[85%] animate-bounce flex-col items-center justify-center"
              style={{ left: dropoffPin.x, top: dropoffPin.y }}
            >
              <span className="text-2xl drop-shadow">📍</span>
              <span className="-mt-1 block rounded-full border border-white bg-amber-500 px-1.5 py-0.5 text-[8px] font-extrabold text-sagara-950 shadow">
                Antar
              </span>
            </div>
          )}

          {/* Prompt banner if no pin set yet */}
          {!pickupPin && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[1px]">
              <p className="rounded-xl border border-warm-200 bg-white/90 px-4 py-2 text-xs font-bold text-warm-800 shadow">
                Klik pada peta untuk menandai titik alamat penjemputan
              </p>
            </div>
          )}
        </div>
        <span className="mt-1.5 block text-[10px] text-warm-400">
          *Klik area peta di atas untuk menandai koordinat penjemputan dan
          pengantaran door-to-door Anda.
        </span>
      </div>

      {/* Form Details */}
      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-xs font-semibold tracking-wider text-warm-500 uppercase">
            Detail Alamat Jemput &amp; Patokan Rumah
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Jl. Raya Dago No. 12"
            value={pickupAddr}
            onChange={(e) => setPickupAddr(e.target.value)}
            className="text-warm-850 mb-2 w-full rounded-xl border border-warm-200 bg-white px-4 py-3 text-sm font-medium transition-all focus:border-transparent focus:ring-2 focus:ring-sagara-400 focus:outline-none"
          />
          <input
            type="text"
            required
            placeholder="Patokan: Depan Pos Kamling, Pagar Cokelat"
            value={pickupPatokan}
            onChange={(e) => setPickupPatokan(e.target.value)}
            className="w-full rounded-xl border border-warm-200 bg-white px-4 py-2.5 text-xs font-medium text-warm-500 transition-all focus:border-transparent focus:ring-2 focus:ring-sagara-400 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold tracking-wider text-warm-500 uppercase">
            Detail Alamat Antar &amp; Patokan Tujuan
          </label>
          <input
            type="text"
            required
            placeholder="Contoh: Jl. Dipatiukur No. 88"
            value={dropoffAddr}
            onChange={(e) => setDropoffAddr(e.target.value)}
            className="text-warm-850 mb-2 w-full rounded-xl border border-warm-200 bg-white px-4 py-3 text-sm font-medium transition-all focus:border-transparent focus:ring-2 focus:ring-sagara-400 focus:outline-none"
          />
          <input
            type="text"
            required
            placeholder="Patokan: Samping Indomaret, Kost Sederhana"
            value={dropoffPatokan}
            onChange={(e) => setDropoffPatokan(e.target.value)}
            className="w-full rounded-xl border border-warm-200 bg-white px-4 py-2.5 text-xs font-medium text-warm-500 transition-all focus:border-transparent focus:ring-2 focus:ring-sagara-400 focus:outline-none"
          />
        </div>
      </div>
    </div>
  )
}
