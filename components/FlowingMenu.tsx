"use client"

import React, { useRef, useEffect, useState } from "react"
import Image from "next/image"
import { gsap } from "gsap"
import "./FlowingMenu.css"

interface MenuItemProps {
  link: string
  text: string
  image: string
  speed: number
  textColor: string
  marqueeBgColor: string
  marqueeTextColor: string
  borderColor: string
}

interface FlowingMenuProps {
  items?: {
    link: string
    text: string
    image: string
  }[]
  speed?: number
  textColor?: string
  bgColor?: string
  marqueeBgColor?: string
  marqueeTextColor?: string
  borderColor?: string
}

export default function FlowingMenu({
  items = [],
  speed = 15,
  textColor = "#fff",
  bgColor = "#120F17",
  marqueeBgColor = "#fff",
  marqueeTextColor = "#120F17",
  borderColor = "#fff",
}: FlowingMenuProps) {
  return (
    <div className="menu-wrap relative" style={{ backgroundColor: bgColor }}>
      {/* MOBILE LAYOUT (screen < md): Touch-friendly Cards with Image & Text visible */}
      <div className="block space-y-4 p-4 md:hidden">
        {/* Mobile Destination Cards Grid */}
        <div className="grid grid-cols-1 gap-3.5">
          {items.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              className="group relative block h-44 overflow-hidden rounded-2xl border border-white/15 shadow-lg"
            >
              {/* Background Image */}
              <Image
                src={item.image}
                alt={`Destinasi travel antar kota ${item.text} bersama Bear Trans`}
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                loading="lazy"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              {/* Card Content Overlay */}
              <div className="absolute inset-0 flex flex-col justify-between p-4 text-white">
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-extrabold tracking-widest text-sagara-950 uppercase shadow">
                    DESTINASI
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-xs font-bold text-white backdrop-blur-md">
                    ➔
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl font-black tracking-tight text-white drop-shadow-md">
                    {item.text}
                  </h3>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-amber-300">
                    <span>📍 Jelajahi Rute &amp; Layanan</span>
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* DESKTOP & TABLET LAYOUT (screen >= md): Original Flowing Marquee */}
      <div className="hidden h-full md:block">
        <nav className="menu">
          {items.map((item, idx) => (
            <MenuItem
              key={idx}
              link={item.link}
              text={item.text}
              image={item.image}
              speed={speed}
              textColor={textColor}
              marqueeBgColor={marqueeBgColor}
              marqueeTextColor={marqueeTextColor}
              borderColor={borderColor}
            />
          ))}
        </nav>
      </div>
    </div>
  )
}

function MenuItem({
  link,
  text,
  image,
  speed,
  textColor,
  marqueeBgColor,
  marqueeTextColor,
  borderColor,
}: MenuItemProps) {
  const itemRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const marqueeInnerRef = useRef<HTMLDivElement>(null)
  const xTweenRef = useRef<gsap.core.Tween | null>(null)
  const [repetitions, setRepetitions] = useState(4)
  const [isActive, setIsActive] = useState(false)

  const animationDefaults = { duration: 0.6, ease: "expo.out" }

  const distMetric = (x: number, y: number, x2: number, y2: number) => {
    const xDiff = x - x2
    const yDiff = y - y2
    return xDiff * xDiff + yDiff * yDiff
  }

  const findClosestEdge = (
    mouseX: number,
    mouseY: number,
    width: number,
    height: number
  ) => {
    const topEdgeDist = distMetric(mouseX, mouseY, width / 2, 0)
    const bottomEdgeDist = distMetric(mouseX, mouseY, width / 2, height)
    return topEdgeDist < bottomEdgeDist ? "top" : "bottom"
  }

  // Calculate how many repetitions are needed to fill the screen
  useEffect(() => {
    const calculateRepetitions = () => {
      if (!marqueeInnerRef.current) return
      const marqueeContent = marqueeInnerRef.current.querySelector(
        ".marquee__part"
      ) as HTMLElement
      if (!marqueeContent) return
      const contentWidth = marqueeContent.offsetWidth
      if (contentWidth === 0) return
      const viewportWidth = window.innerWidth
      const needed = Math.ceil(viewportWidth / contentWidth) + 2
      setRepetitions(Math.max(4, needed))
    }

    calculateRepetitions()
    window.addEventListener("resize", calculateRepetitions)
    return () => window.removeEventListener("resize", calculateRepetitions)
  }, [text, image])

  // Set up the continuous horizontal marquee scroll animation
  useEffect(() => {
    const setupMarquee = () => {
      if (!marqueeInnerRef.current) return
      const marqueeContent = marqueeInnerRef.current.querySelector(
        ".marquee__part"
      ) as HTMLElement
      if (!marqueeContent) return
      const contentWidth = marqueeContent.offsetWidth
      if (contentWidth === 0) return

      // Kill any existing x tween and reset position
      if (xTweenRef.current) {
        xTweenRef.current.kill()
      }
      gsap.set(marqueeInnerRef.current, { x: 0 })

      // Continuous left scroll
      xTweenRef.current = gsap.to(marqueeInnerRef.current, {
        x: -contentWidth,
        duration: speed,
        ease: "none",
        repeat: -1,
      })
    }

    const timer = setTimeout(setupMarquee, 60)
    return () => {
      clearTimeout(timer)
      if (xTweenRef.current) xTweenRef.current.kill()
    }
  }, [text, image, repetitions, speed])

  const showMarquee = (edge: "top" | "bottom" = "top") => {
    if (!marqueeRef.current) return
    gsap.killTweensOf(marqueeRef.current)
    gsap
      .timeline({ defaults: animationDefaults })
      .set(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" })
      .to(marqueeRef.current, { y: "0%" })
    setIsActive(true)
  }

  const hideMarquee = (edge: "top" | "bottom" = "bottom") => {
    if (!marqueeRef.current) return
    gsap.killTweensOf(marqueeRef.current)
    gsap
      .timeline({ defaults: animationDefaults })
      .to(marqueeRef.current, { y: edge === "top" ? "-101%" : "101%" })
    setIsActive(false)
  }

  const handleMouseEnter = (ev: React.MouseEvent) => {
    if (!itemRef.current) return
    const rect = itemRef.current.getBoundingClientRect()
    const edge = findClosestEdge(
      ev.clientX - rect.left,
      ev.clientY - rect.top,
      rect.width,
      rect.height
    )
    showMarquee(edge)
  }

  const handleMouseLeave = (ev: React.MouseEvent) => {
    if (!itemRef.current) return
    const rect = itemRef.current.getBoundingClientRect()
    const edge = findClosestEdge(
      ev.clientX - rect.left,
      ev.clientY - rect.top,
      rect.width,
      rect.height
    )
    hideMarquee(edge)
  }

  const handleTouchToggle = () => {
    if (isActive) {
      hideMarquee("bottom")
    } else {
      showMarquee("top")
    }
  }

  return (
    <div className="menu__item" ref={itemRef} style={{ borderColor }}>
      <a
        className="menu__item-link"
        href={link}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onClick={handleTouchToggle}
        style={{ color: textColor }}
      >
        {text}
      </a>
      {/* Marquee overlay */}
      <div
        className="marquee"
        ref={marqueeRef}
        style={{ backgroundColor: marqueeBgColor }}
      >
        <div className="marquee__inner-wrap">
          <div
            className="marquee__inner"
            ref={marqueeInnerRef}
            aria-hidden="true"
          >
            {[...Array(repetitions)].map((_, idx) => (
              <div
                className="marquee__part"
                key={idx}
                style={{ color: marqueeTextColor }}
              >
                <span>{text}</span>
                <div
                  className="marquee__img"
                  style={{ backgroundImage: `url(${image})` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
