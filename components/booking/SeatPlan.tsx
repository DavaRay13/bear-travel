"use client"

import React from "react"

interface SeatPlanProps {
  passengers: number
  selectedSeats: string[]
  onChange: (seats: string[]) => void
}

// Fixed seat configuration for Toyota Hiace (13 passenger seats + 1 driver seat)
// Layout:
// [Driver]     [Seat 1]
// [Seat 2] [Seat 3] [Seat 4]
// [Seat 5] [Seat 6] [Seat 7]
// [Seat 8] [Seat 9] [Seat 10]
// [Seat 11] [Seat 12] [Seat 13] [Seat 14]

// Mock booked seats
const bookedSeats = ["3", "7", "10"]

export default function SeatPlan({
  passengers,
  selectedSeats,
  onChange,
}: SeatPlanProps) {
  const handleSeatClick = (seatId: string) => {
    if (bookedSeats.includes(seatId)) return

    if (selectedSeats.includes(seatId)) {
      // Remove seat
      onChange(selectedSeats.filter((id) => id !== seatId))
    } else {
      // Add seat (only if under passenger limit)
      if (selectedSeats.length < passengers) {
        onChange([...selectedSeats, seatId])
      } else {
        // Swap first seat selected if limit reached
        if (passengers === 1) {
          onChange([seatId])
        } else {
          // Alert user or ignore
          onChange([...selectedSeats.slice(1), seatId])
        }
      }
    }
  }

  const getSeatClass = (seatId: string) => {
    if (bookedSeats.includes(seatId)) {
      return "bg-warm-200 border-warm-300 text-warm-400 cursor-not-allowed"
    }
    if (selectedSeats.includes(seatId)) {
      return "bg-amber-500 border-amber-600 text-sagara-950 font-bold scale-105 shadow-md shadow-amber-500/20"
    }
    return "bg-white border-warm-300 text-warm-700 hover:border-sagara-500 hover:text-sagara-700"
  }

  return (
    <div className="mx-auto w-full max-w-sm rounded-2xl border border-warm-200 bg-warm-50 p-6">
      <div className="mb-6 text-center">
        <span className="block text-xs font-bold tracking-widest text-warm-500 uppercase">
          Toyota Hiace Commuter
        </span>
        <span className="mt-1 block text-xs font-semibold text-sagara-600">
          Pilih {passengers} Kursi (Terpilih: {selectedSeats.length}/
          {passengers})
        </span>
      </div>

      {/* Visual Cabin Layout */}
      <div className="relative rounded-3xl border-4 border-warm-300 bg-white p-4">
        {/* Windshield indicator */}
        <div className="mx-auto mb-6 h-1 w-1/2 rounded-full bg-warm-300" />

        {/* Row 1 (Driver and Seat 1) */}
        <div className="mb-6 grid grid-cols-3 gap-3">
          <div className="flex items-center justify-center gap-1.5 rounded-lg bg-warm-800 p-3 text-center text-xs font-bold text-white opacity-60">
            <span>☸️</span> Supir
          </div>
          <div className="invisible" />
          <button
            type="button"
            onClick={() => handleSeatClick("1")}
            className={`rounded-lg border p-3 text-center text-xs font-bold transition-all ${getSeatClass("1")}`}
            disabled={bookedSeats.includes("1")}
          >
            Kursi 1
          </button>
        </div>

        {/* Row 2 */}
        <div className="mb-4 grid grid-cols-3 gap-3">
          {["2", "3", "4"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSeatClick(id)}
              className={`rounded-lg border p-3 text-center text-xs font-bold transition-all ${getSeatClass(id)}`}
              disabled={bookedSeats.includes(id)}
            >
              Kursi {id}
            </button>
          ))}
        </div>

        {/* Row 3 */}
        <div className="mb-4 grid grid-cols-3 gap-3">
          {["5", "6", "7"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSeatClick(id)}
              className={`rounded-lg border p-3 text-center text-xs font-bold transition-all ${getSeatClass(id)}`}
              disabled={bookedSeats.includes(id)}
            >
              Kursi {id}
            </button>
          ))}
        </div>

        {/* Row 4 */}
        <div className="mb-4 grid grid-cols-3 gap-3">
          {["8", "9", "10"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSeatClick(id)}
              className={`rounded-lg border p-3 text-center text-xs font-bold transition-all ${getSeatClass(id)}`}
              disabled={bookedSeats.includes(id)}
            >
              Kursi {id}
            </button>
          ))}
        </div>

        {/* Row 5 (Last row: 4 seats) */}
        <div className="mb-2 grid grid-cols-4 gap-2">
          {["11", "12", "13", "14"].map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSeatClick(id)}
              className={`rounded-lg border px-1 py-3 text-center text-xs font-bold transition-all ${getSeatClass(id)}`}
              disabled={bookedSeats.includes(id)}
            >
              Kursi {id}
            </button>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 flex justify-center gap-6 text-xs font-medium text-warm-500">
        <span className="flex items-center gap-1.5">
          <span className="block h-3.5 w-3.5 rounded border border-warm-300 bg-white" />
          Kosong
        </span>
        <span className="flex items-center gap-1.5">
          <span className="block h-3.5 w-3.5 rounded bg-amber-500" />
          Dipilih
        </span>
        <span className="flex items-center gap-1.5">
          <span className="block h-3.5 w-3.5 rounded border border-warm-300 bg-warm-200" />
          Terisi
        </span>
      </div>
    </div>
  )
}
