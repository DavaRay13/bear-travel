"use client"

import FlowingMenu from "@/components/FlowingMenu"
import AboutUsSection from "@/components/ui/about-us-section"

const valueItems = [
  {
    link: "#",
    text: "Kenyamanan",
    image: "/images/about/kenyamanan.jpg",
  },
  {
    link: "#",
    text: "Ketepatan",
    image: "/images/about/ketepatan.jpg",
  },
  {
    link: "#",
    text: "Transparansi",
    image: "/images/about/transparansi.jpg",
  },
  {
    link: "#",
    text: "Keamanan",
    image: "/images/about/keamanan.jpg",
  },
]

export default function TentangPage() {
  return (
    <div className="min-h-screen bg-warm-50">
      {/* Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sagara-800 via-sagara-700 to-sagara-950 pt-32 pb-20 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-sagara-600/20 blur-3xl" />
          <div className="absolute -bottom-48 -left-24 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
        </div>
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold tracking-widest text-amber-400 uppercase">
            Mengenal Saraga Wisata
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Tentang Saraga Wisata
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-sagara-200/80 sm:text-lg">
            SARAGA WISATA hadir sebagai mitra perjalanan dari pintu ke pintu
            yang tidak hanya mengantar penumpang, tetapi juga menjaga kenyamanan
            raga dan ketenangan pikiran sepanjang jalan.
          </p>
        </div>
      </section>

      <AboutUsSection />

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Nilai Utama Kami */}
        <div className="border-t border-warm-200 pt-16 pb-10">
          <div className="mb-12 text-center">
            <span className="block text-xs font-bold tracking-widest text-sagara-600 uppercase">
              Prinsip Pelayanan
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-warm-900 sm:text-3xl">
              Nilai-Nilai Utama Sagara
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-warm-500">
              Sorot nilai-nilai pelayanan kami untuk melihat sekilas komitmen
              kami.
            </p>
          </div>

          <div className="relative h-auto min-h-[360px] overflow-hidden rounded-3xl border border-warm-800 md:h-[600px]">
            <FlowingMenu
              items={valueItems}
              speed={15}
              bgColor="#120F17"
              textColor="#ffffff"
              marqueeBgColor="#ffffff"
              marqueeTextColor="#120F17"
              borderColor="#ffffff"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
