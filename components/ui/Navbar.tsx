"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import logo from "../../public/images/logo/logo-Bear-Trans.png"
import { usePathname } from "next/navigation"
import {
  InteractiveMenu,
  type InteractiveMenuItem,
} from "@/components/ui/modern-mobile-menu"
import { Home, Compass, Car, Package, Calendar } from "lucide-react"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { label: "Beranda", href: "/" },
    { label: "Rute", href: "/rute" },
    { label: "Perjalanan Reguler", href: "/layanan/reguler" },
    { label: "Carter Drop Privat", href: "/layanan/carter-drop" },
    { label: "Carter Mobil + Driver", href: "/layanan/carter-driver" },
    { label: "Titip Paket Kilat", href: "/layanan/paket-kilat" },
  ]

  const mobileMenuItems: InteractiveMenuItem[] = [
    { label: "Beranda", icon: Home, href: "/" },
    { label: "Rute", icon: Compass, href: "/rute" },
    { label: "Reguler", icon: Calendar, href: "/layanan/reguler" },
    { label: "Carter", icon: Car, href: "/layanan/carter-drop" },
    { label: "Paket", icon: Package, href: "/layanan/paket-kilat" },
  ]

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass py-2.5 shadow-lg shadow-sagara-900/5 sm:py-3"
            : "bg-transparent py-4 sm:py-5"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Image
            src={logo}
            alt="Logo Bear Trans Tour & Travel"
            width={220}
            height={60}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-32 max-w-full sm:w-40 md:w-48"
            sizes="(max-width: 640px) 120px, (max-width: 1024px) 160px, 220px"
          />

          {/* Desktop Nav */}
          <div className="hidden items-center gap-6 lg:flex xl:gap-8">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative py-1 text-xs font-semibold whitespace-nowrap transition-colors hover:text-amber-500 xl:text-sm ${
                    isActive
                      ? scrolled
                        ? "font-bold text-sagara-600"
                        : "font-bold text-amber-300"
                      : scrolled
                        ? "text-warm-700"
                        : "text-white/90"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute right-0 bottom-0 left-0 h-0.5 rounded-full ${
                        scrolled ? "bg-sagara-600" : "bg-amber-300"
                      }`}
                    />
                  )}
                </Link>
              )
            })}
            <Link
              href="/#cari"
              className="rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2.5 text-xs font-extrabold whitespace-nowrap text-sagara-900 shadow-lg shadow-amber-500/30 transition-all hover:from-amber-500 hover:to-amber-600 hover:shadow-amber-500/50 active:scale-95 xl:text-sm"
            >
              Pesan Tiket
            </Link>
          </div>

          {/* Medium Screen Nav (md to lg) */}
          <div className="hidden items-center gap-4 md:flex lg:hidden">
            <Link
              href="/rute"
              className={`text-xs font-semibold ${scrolled ? "text-warm-700" : "text-white/90"}`}
            >
              Rute
            </Link>
            <button
              onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
              className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-amber-400"
            >
              Layanan ▾
            </button>
            <Link
              href="/#cari"
              className="rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2 text-xs font-extrabold text-sagara-900 shadow-md"
            >
              Pesan Tiket
            </Link>
          </div>

          {/* Small Mobile Top Action Button */}
          <div className="flex items-center gap-2 md:hidden">
            <Link
              href="/#cari"
              className="rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-3.5 py-1.5 text-[11px] font-extrabold text-sagara-950 shadow-md transition-all active:scale-95"
            >
              Pesan Tiket
            </Link>
          </div>
        </nav>

        {/* Medium Screen Dropdown Menu */}
        {isMobileServicesOpen && (
          <div className="absolute top-full right-0 left-0 hidden border-b border-warm-800 bg-warm-950/95 p-4 shadow-xl backdrop-blur-xl md:block lg:hidden">
            <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
              <Link
                href="/layanan/reguler"
                onClick={() => setIsMobileServicesOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-bold text-white hover:bg-white/10"
              >
                <span>🚐</span> Perjalanan Reguler
              </Link>
              <Link
                href="/layanan/carter-drop"
                onClick={() => setIsMobileServicesOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-bold text-white hover:bg-white/10"
              >
                <span>🚖</span> Carter Drop Privat
              </Link>
              <Link
                href="/layanan/carter-driver"
                onClick={() => setIsMobileServicesOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-bold text-white hover:bg-white/10"
              >
                <span>🚘</span> Carter Mobil + Driver
              </Link>
              <Link
                href="/layanan/paket-kilat"
                onClick={() => setIsMobileServicesOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-3 text-xs font-bold text-white hover:bg-white/10"
              >
                <span>📦</span> Titip Paket Kilat
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Floating Bottom Mobile Navigation */}
      <div className="pointer-events-none fixed right-3 bottom-4 left-3 z-40 flex justify-center md:hidden">
        <div className="pointer-events-auto w-full max-w-sm">
          <InteractiveMenu
            items={mobileMenuItems}
            accentColor="var(--color-sagara-600)"
          />
        </div>
      </div>
    </>
  )
}
