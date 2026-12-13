"use client"

import React, { useState, useEffect, useRef } from "react"
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

interface CalendarDatePickerProps {
  value: string // YYYY-MM-DD
  onChange: (dateStr: string) => void
  label?: string
  minDate?: string // YYYY-MM-DD
  placeholder?: string
}

const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
]

const DAY_NAMES = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"]

export default function CalendarDatePicker({
  value,
  onChange,
  label,
  minDate,
  placeholder = "Pilih Tanggal Keberangkatan",
}: CalendarDatePickerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  // Initialize view date month & year
  const initialDate = value ? new Date(value) : new Date()
  const [viewDate, setViewDate] = useState<Date>(
    isNaN(initialDate.getTime()) ? new Date() : initialDate
  )

  // Close calendar popover on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const todayStr = new Date().toISOString().split("T")[0]
  const effectiveMinDate = minDate || todayStr

  // Format Date for display
  const formatDisplayDate = (dateStr: string) => {
    if (!dateStr) return placeholder
    try {
      const d = new Date(dateStr)
      if (isNaN(d.getTime())) return dateStr
      return d.toLocaleDateString("id-ID", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    } catch {
      return dateStr
    }
  }

  // Date helper formatting YYYY-MM-DD
  const toYYYYMMDD = (d: Date) => {
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, "0")
    const day = String(d.getDate()).padStart(2, "0")
    return `${year}-${month}-${day}`
  }

  // Month navigation
  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))
  }

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))
  }

  // Shortcuts
  const handleShortcut = (daysToAdd: number) => {
    const target = new Date()
    target.setDate(target.getDate() + daysToAdd)
    const dateStr = toYYYYMMDD(target)
    onChange(dateStr)
    setViewDate(target)
    setIsOpen(false)
  }

  // Calculate calendar grid days
  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()

  // First day of month (0 = Sun, 1 = Mon, ..., 6 = Sat)
  const firstDayIndex = new Date(year, month, 1).getDay()
  // Adjust so Monday is 0
  const adjustedFirstDay = firstDayIndex === 0 ? 6 : firstDayIndex - 1

  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const handleSelectDay = (day: number) => {
    const selected = new Date(year, month, day)
    const dateStr = toYYYYMMDD(selected)
    onChange(dateStr)
    setIsOpen(false)
  }

  return (
    <div className="relative w-full" ref={containerRef}>
      {label && (
        <label className="mb-1 block text-xs font-bold tracking-wider text-warm-500 uppercase">
          {label}
        </label>
      )}

      {/* Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full border bg-warm-50 ${
          isOpen
            ? "border-sagara-600 ring-2 ring-sagara-500/20"
            : "border-warm-200 hover:border-sagara-400"
        } flex cursor-pointer items-center justify-between rounded-xl p-3 text-sm font-bold text-warm-900 transition-all`}
      >
        <div className="flex items-center gap-2.5 truncate">
          <CalendarIcon className="h-4 w-4 shrink-0 text-sagara-600" />
          <span
            className={
              value ? "font-bold text-warm-900" : "font-medium text-warm-400"
            }
          >
            {formatDisplayDate(value)}
          </span>
        </div>
        <span className="ml-2 shrink-0 text-xs font-bold text-sagara-600">
          {isOpen ? "Tutup" : "Pilih"}
        </span>
      </button>

      {/* Interactive Popover Modal */}
      {isOpen && (
        <div className="animate-fade-in absolute top-full left-0 z-50 mt-2 w-full rounded-2xl border border-warm-200 bg-white p-4 shadow-2xl sm:w-80">
          {/* Quick Shortcuts */}
          <div className="mb-4 flex items-center justify-between gap-1 overflow-x-auto border-b border-warm-100 pb-3">
            <button
              type="button"
              onClick={() => handleShortcut(0)}
              className="rounded-lg bg-warm-100 px-2.5 py-1 text-[10px] font-bold whitespace-nowrap text-warm-700 transition-colors hover:bg-sagara-100 hover:text-sagara-800"
            >
              Hari Ini
            </button>
            <button
              type="button"
              onClick={() => handleShortcut(1)}
              className="rounded-lg bg-warm-100 px-2.5 py-1 text-[10px] font-bold whitespace-nowrap text-warm-700 transition-colors hover:bg-sagara-100 hover:text-sagara-800"
            >
              Besok
            </button>
            <button
              type="button"
              onClick={() => handleShortcut(2)}
              className="rounded-lg bg-warm-100 px-2.5 py-1 text-[10px] font-bold whitespace-nowrap text-warm-700 transition-colors hover:bg-sagara-100 hover:text-sagara-800"
            >
              Lusa
            </button>
            <button
              type="button"
              onClick={() => handleShortcut(7)}
              className="rounded-lg bg-warm-100 px-2.5 py-1 text-[10px] font-bold whitespace-nowrap text-warm-700 transition-colors hover:bg-sagara-100 hover:text-sagara-800"
            >
              +7 Hari
            </button>
          </div>

          {/* Month Header Navigation */}
          <div className="mb-3 flex items-center justify-between px-1">
            <h4 className="text-sm font-extrabold text-warm-900">
              {MONTH_NAMES[month]} {year}
            </h4>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-warm-700 transition-colors hover:bg-warm-100"
                title="Bulan Sebelumnya"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-warm-700 transition-colors hover:bg-warm-100"
                title="Bulan Berikutnya"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Days of Week Header */}
          <div className="mb-1 grid grid-cols-7 gap-1 text-center">
            {DAY_NAMES.map((d) => (
              <span
                key={d}
                className="py-1 text-[10px] font-bold text-warm-400 uppercase"
              >
                {d}
              </span>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {/* Blank cells for offset */}
            {Array.from({ length: adjustedFirstDay }).map((_, idx) => (
              <div key={`blank-${idx}`} className="h-8" />
            ))}

            {/* Days of Month */}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNumber = idx + 1
              const dateObj = new Date(year, month, dayNumber)
              const dateStr = toYYYYMMDD(dateObj)

              const isSelected = value === dateStr
              const isToday = todayStr === dateStr
              const isDisabled = effectiveMinDate
                ? dateStr < effectiveMinDate
                : false

              return (
                <button
                  key={`day-${dayNumber}`}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => handleSelectDay(dayNumber)}
                  className={`mx-auto flex h-8 w-8 items-center justify-center rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? "scale-105 bg-sagara-600 text-white shadow-md shadow-sagara-600/30"
                      : isToday
                        ? "border border-amber-400 bg-amber-100 font-extrabold text-amber-900"
                        : isDisabled
                          ? "cursor-not-allowed text-warm-300 line-through"
                          : "text-warm-800 hover:bg-sagara-50 hover:text-sagara-700"
                  }`}
                >
                  {dayNumber}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
