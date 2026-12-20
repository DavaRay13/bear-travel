"use client"

import { ExternalLink, Mail, MapPin, Phone } from "lucide-react"
import FlowingMenu from "@/components/FlowingMenu"
import AboutUsSection from "@/components/ui/about-us-section"
import {
  BUSINESS_ADDRESS_SUKABUMI_FULL,
  BUSINESS_EMAIL,
  BUSINESS_MAPS_EMBED_URL,
  BUSINESS_MAPS_URL,
  BUSINESS_PHONE_SUKABUMI_DISPLAY,
  BUSINESS_PHONE_SUKABUMI_E164,
  SITE_NAME,
} from "@/lib/site"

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
            Mengenal Bear Travel
          </span>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Tentang Bear Travel
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-sagara-200/80 sm:text-lg">
            BEAR TRAVEL hadir sebagai mitra perjalanan dari pintu ke pintu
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
              Nilai-Nilai Utama Bear Trans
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

        {/* Lokasi & Alamat Resmi (Local SEO) */}
        <div className="border-t border-warm-200 pt-16 pb-4">
          <div className="mb-10 text-center">
            <span className="block text-xs font-bold tracking-widest text-sagara-600 uppercase">
              Kunjungi Kantor Kami
            </span>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-warm-900 sm:text-3xl">
              Lokasi {SITE_NAME}
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-warm-500">
              Temukan titik lokasi resmi kami di Google Maps untuk informasi
              rute, pemesanan langsung, atau pengiriman paket kilat.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 overflow-hidden rounded-3xl border border-warm-200 bg-white p-5 shadow-lg sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sagara-50 text-sagara-700">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-extrabold text-warm-900">
                    {SITE_NAME}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-warm-600 sm:text-sm">
                    {BUSINESS_ADDRESS_SUKABUMI_FULL}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sagara-50 text-sagara-700">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-warm-400 uppercase">
                    Telepon / WhatsApp
                  </p>
                  <a
                    href={`https://wa.me/${BUSINESS_PHONE_SUKABUMI_E164.replace("+", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-warm-900 transition-colors hover:text-sagara-700"
                  >
                    {BUSINESS_PHONE_SUKABUMI_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sagara-50 text-sagara-700">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-warm-400 uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${BUSINESS_EMAIL}`}
                    className="text-sm font-bold break-all text-warm-900 transition-colors hover:text-sagara-700"
                  >
                    {BUSINESS_EMAIL}
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={BUSINESS_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sagara-800 px-5 py-3 text-sm font-extrabold text-white shadow-md transition-all hover:bg-sagara-900 active:scale-[0.98] sm:w-auto"
                >
                  <span>Lihat Lokasi di Google Maps</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-warm-200 bg-warm-100 lg:col-span-7">
              <iframe
                title={`Peta Lokasi ${SITE_NAME}`}
                src={BUSINESS_MAPS_EMBED_URL}
                className="h-64 w-full border-0 sm:h-72 lg:h-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
