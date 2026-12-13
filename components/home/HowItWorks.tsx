"use client"

import { VelocityScroll } from "@/components/ui/scroll-based-velocity"

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-warm-950 via-sagara-950 to-warm-950 py-16 md:py-24">
      {/* Top Gradient Divider Line */}
      <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />

      {/* Decorative Glow Orbs */}
      <div className="pointer-events-none absolute top-1/2 left-1/4 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-amber-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/2 right-1/4 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-sagara-500/15 blur-[120px]" />

      {/* Header Label */}
      <div className="relative z-10 mb-8 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-4 py-1.5 text-xs font-extrabold tracking-widest text-amber-400 uppercase shadow-lg shadow-amber-500/10">
          ✨ BEAR TRANS DOOR-TO-DOOR
        </span>
      </div>

      {/* Middle Divider with Center Ornament */}
      <div className="relative z-10 mx-auto mb-6 flex max-w-xl items-center justify-center gap-4 px-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400/30 to-amber-400/40" />
        <div className="h-2 w-2 rotate-45 animate-pulse rounded-full bg-amber-400" />
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-amber-400/30 to-amber-400/40" />
      </div>

      {/* Velocity Scroll Section */}
      <div className="relative z-10 w-full space-y-2">
        <VelocityScroll
          text="BEAR TRANS • TRAVEL ANTAR KOTA • "
          default_velocity={3}
          numRows={2}
          className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text py-2 text-center text-4xl font-black tracking-tight text-transparent drop-shadow-[0_4px_20px_rgba(245,166,35,0.3)] select-none sm:text-6xl md:text-8xl"
        />
      </div>

      {/* Bottom Divider with Center Ornament */}
      <div className="relative z-10 mx-auto mt-6 flex max-w-xl items-center justify-center gap-4 px-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-400/30 to-amber-400/40" />
        <div className="h-2 w-2 rotate-45 animate-pulse rounded-full bg-amber-400" />
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-amber-400/30 to-amber-400/40" />
      </div>

      {/* Bottom Gradient Divider Line */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />
    </section>
  )
}
