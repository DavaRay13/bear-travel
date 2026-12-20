"use client"

import React, { useState, useMemo } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Home, Compass, Calendar, Shield, Briefcase } from "lucide-react"

type IconComponentType = React.ElementType<{ className?: string }>
export interface InteractiveMenuItem {
  label: string
  icon: IconComponentType
  href?: string
}

export interface InteractiveMenuProps {
  items?: InteractiveMenuItem[]
  accentColor?: string
}

const defaultItems: InteractiveMenuItem[] = [
  { label: "Beranda", icon: Home, href: "/" },
  { label: "Rute", icon: Compass, href: "/rute" },
  { label: "Pesan", icon: Calendar, href: "/#cari" },
  { label: "Layanan", icon: Briefcase, href: "/layanan" },
  { label: "Tentang", icon: Shield, href: "/#tentang" },
]

const InteractiveMenu: React.FC<InteractiveMenuProps> = ({ items }) => {
  const pathname = usePathname()

  const finalItems = useMemo(() => {
    const isValid =
      items && Array.isArray(items) && items.length >= 2 && items.length <= 5
    if (!isValid) {
      return defaultItems
    }
    return items
  }, [items])

  // Determine active index based on pathname
  const matchedIndex = useMemo(() => {
    const index = finalItems.findIndex((item) => item.href === pathname)
    return index !== -1 ? index : 0
  }, [pathname, finalItems])

  const [activeIndex, setActiveIndex] = useState(matchedIndex)

  const [prevMatchedIndex, setPrevMatchedIndex] = useState(matchedIndex)
  if (matchedIndex !== prevMatchedIndex) {
    setActiveIndex(matchedIndex)
    setPrevMatchedIndex(matchedIndex)
  }

  if (activeIndex >= finalItems.length) {
    setActiveIndex(0)
  }

  const handleItemClick = (index: number) => {
    setActiveIndex(index)
  }

  return (
    <nav className="pointer-events-auto mx-auto flex w-full max-w-sm flex-row items-center justify-around rounded-full border border-zinc-200/50 bg-white/95 px-4 py-3 shadow-xl backdrop-blur-md dark:border-zinc-800/50 dark:bg-zinc-950/95">
      {finalItems.map((item, index) => {
        const isActive = index === activeIndex
        const IconComponent = item.icon

        return (
          <Link
            key={item.label}
            href={item.href || "#"}
            className="group text-decoration-none relative flex flex-1 cursor-pointer flex-col items-center justify-center p-2"
            onClick={() => handleItemClick(index)}
          >
            <div className="relative flex flex-col items-center justify-center">
              <div
                className={`transition-all duration-300 ${
                  isActive
                    ? "-translate-y-1 scale-115 text-sagara-600 dark:text-amber-300"
                    : "text-zinc-400 hover:scale-105 hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-400"
                }`}
              >
                <IconComponent className="h-6 w-6 stroke-[2.2]" />
              </div>
              <span
                className={`absolute -bottom-2.5 h-1.5 w-1.5 rounded-full bg-sagara-600 transition-all duration-300 dark:bg-amber-300 ${
                  isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                }`}
              />
            </div>
          </Link>
        )
      })}
    </nav>
  )
}

export { InteractiveMenu }
