"use client"

import dynamic from "next/dynamic"
import Hero from "@/components/home/Hero"

// Lazy-load all below-fold sections to improve mobile LCP
const ValueProposition = dynamic(
  () => import("@/components/home/ValueProposition"),
  { ssr: false }
)
const HowItWorks = dynamic(() => import("@/components/home/HowItWorks"), {
  ssr: false,
})
const PopularRoutes = dynamic(() => import("@/components/home/PopularRoutes"), {
  ssr: false,
})
const AboutUsSection = dynamic(
  () => import("@/components/ui/about-us-section"),
  { ssr: false }
)
const CTASection = dynamic(() => import("@/components/home/CTASection"), {
  ssr: false,
})
const FlowingMenu = dynamic(() => import("@/components/FlowingMenu"), {
  ssr: false,
})
const ScrollReveal = dynamic(() => import("@/components/ui/ScrollReveal"), {
  ssr: false,
})

const menuItems = [
  {
    link: "#cari",
    text: "Jakarta",
    image: "/images/cities/jakarta.jpg",
  },
  {
    link: "#cari",
    text: "Bandung",
    image: "/images/cities/bandung.jpg",
  },
  {
    link: "#cari",
    text: "Sukabumi",
    image: "/images/cities/sukabumi.jpg",
  },
  {
    link: "#cari",
    text: "Tangerang",
    image: "/images/cities/tangerang.jpg",
  },
]

export default function HomeClient() {
  return (
    <>
      {/* 1. Hero Section & Integrated Search Card */}
      <Hero />

      {/* 2. Nilai-Nilai Utama Bear Travel (Prinsip Pelayanan) langsung di bawah Hero */}
      <section className="overflow-hidden bg-gradient-to-b from-warm-50 via-warm-100/50 to-warm-50 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mb-2 block text-xs font-extrabold tracking-widest text-sagara-600 uppercase">
            Prinsip Pelayanan
          </span>
          <h2 className="mb-8 text-2xl font-black tracking-tight text-warm-900 sm:text-3xl">
            Nilai-Nilai Utama Bear Trans
          </h2>

          <div className="rounded-3xl border border-warm-200 bg-white/80 p-8 shadow-xl shadow-sagara-950/5 backdrop-blur-md sm:p-12">
            <ScrollReveal
              baseOpacity={0.1}
              enableBlur={true}
              baseRotation={3}
              blurStrength={8}
              scrubValue={1.2}
              rotationEnd="bottom 85%"
              wordAnimationEnd="bottom 75%"
              textClassName="text-sagara-950 text-center font-extrabold"
            >
              Kenyamanan mutlak ketepatan waktu keberangkatan transparansi tarif
              tanpa biaya tersembunyi dan keamanan utama di setiap perjalanan
              door-to-door Bear Trans
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 3. Section Tentang Bear Travel Wisata */}
      <div id="tentang" className="scroll-mt-20">
        <AboutUsSection />
      </div>

      {/* 4. Keunggulan Utama */}
      <ValueProposition />

      {/* 5. Scroll-Based Velocity Marquee */}
      <HowItWorks />

      {/* 6. Rute Terpopuler */}
      <PopularRoutes />

      {/* 7. Interactive Destination Marquee */}
      <section className="overflow-hidden bg-warm-950 py-20 text-white">
        <div className="mx-auto mb-12 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="animate-fade-in text-sm font-bold tracking-widest text-amber-400 uppercase">
            Jelajahi Kota
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Destinasi Terpopuler
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-warm-300">
            Sorot nama kota untuk melihat sekilas pesona destinasi perjalanan
            Anda.
          </p>
        </div>
        <div className="h-auto min-h-[320px] border-y border-warm-800 md:h-[360px]">
          <FlowingMenu
            items={menuItems}
            bgColor="transparent"
            textColor="#ffdfb5"
            marqueeBgColor="#ffdfb5"
            marqueeTextColor="#3a2c26"
            borderColor="#2e2e2e"
            speed={12}
          />
        </div>
      </section>

      {/* 8. CTA Final */}
      <CTASection />
    </>
  )
}
