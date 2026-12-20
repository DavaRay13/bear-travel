import type { Metadata } from "next"
import Link from "next/link"
import { CheckCircle2, ArrowRight, MessageCircle } from "lucide-react"
import {
  WHATSAPP_CENTER_LOCAL,
  WHATSAPP_CENTER_NUMBER,
  getWhatsAppShareUrl,
} from "@/lib/whatsapp"
import { buildMetadata } from "@/lib/site"

export const metadata: Metadata = buildMetadata({
  title: "Cara Booking & Ketentuan Pemesanan",
  description:
    "Panduan lengkap cara memesan tiket travel door-to-door, carter drop, sewa mobil plus driver, dan titip paket kilat di Bear Trans Tour & Travel beserta syarat dan ketentuannya.",
  path: "/cara-booking",
  keywords: [
    "cara booking travel Bear Trans",
    "panduan pesan tiket travel WA",
    "syarat ketentuan Bear Trans",
  ],
})

const bookingSteps = [
  {
    step: "01",
    icon: "📋",
    title: "Pilih Layanan",
    desc: "Pilih layanan yang sesuai: Perjalanan Reguler, Carter Drop Privat, Carter Mobil + Driver, atau Paket Kilat Same-Day.",
  },
  {
    step: "02",
    icon: "✍️",
    title: "Lengkapi Form Reservasi",
    desc: "Isi data pemesan, titik jemput & antar, tanggal, jam keberangkatan, hingga pilihan armada pada halaman layanan.",
  },
  {
    step: "03",
    icon: "💬",
    title: "Kirim Tiket via WhatsApp",
    desc: "Sistem menyusun tiket secara otomatis lalu mengirimkannya langsung ke WhatsApp admin untuk diproses.",
  },
  {
    step: "04",
    icon: "💳",
    title: "Konfirmasi & Pembayaran",
    desc: "CS admin mengonfirmasi ketersediaan armada dan metode pembayaran melalui transfer bank atau e-wallet.",
  },
  {
    step: "05",
    icon: "🎉",
    title: "Tiket Final & Berangkat",
    desc: "Tiket terverifikasi dikirim kembali ke WhatsApp Anda, armada siap menjemput tepat di lokasi sesuai jadwal.",
  },
]

const ketentuanItems = [
  "Nama lengkap dan nomor WhatsApp aktif wajib diisi dengan data yang benar.",
  "Tiket hanya sah setelah dikonfirmasi dan disetujui oleh admin operator.",
  "Pembayaran dilakukan via transfer bank / e-wallet dan terverifikasi sebelum keberangkatan.",
  "Penjemputan dilakukan di lokasi sesuai isi form; toleransi menunggu maksimal 15 menit dari jadwal.",
  "Ajukan perubahan jadwal, rute, atau armada minimal H-1 via WhatsApp admin.",
  "Pembatalan wajib dikomunikasikan via WhatsApp dan mengikuti kebijakan yang berlaku.",
  "Barang bawaan menjadi tanggung jawab penumpang; kelebihan muatan ditentukan oleh armada.",
  "Pengiriman paket kilat wajib sesuai kategori berat dan jenis barang yang ditetapkan.",
  "Biaya tambahan tol, parkir, atau rute khusus di luar paket disepakati bersama admin.",
  "Penumpang dihimbau hadir tepat waktu agar perjalanan semua penumpang tetap aman dan nyaman.",
]

export default function CaraBookingPage() {
  return (
    <div className="min-h-screen bg-warm-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sagara-800 via-sagara-700 to-sagara-950 pt-32 pb-20 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-sagara-600/20 blur-3xl" />
          <div className="absolute -bottom-48 -left-24 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
        </div>
        <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold tracking-widest text-amber-400 uppercase">
              📘 Panduan Pemesanan Bear Travel
            </span>
            <h1 className="mt-6 text-3xl leading-[1.15] font-extrabold tracking-tight sm:text-5xl">
              Cara Booking &amp; Ketentuan
              <br className="hidden sm:block" />
              <span className="bg-gradient-to-r from-amber-300 to-amber-400 bg-clip-text text-transparent">
                Perjalanan Anda
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed font-medium text-sagara-200/80 sm:text-base">
              Berikut langkah mudah memesan tiket travel door-to-door — dari
              memilih layanan hingga tiket terkirim di layanan WhatsApp. Simak
              juga ketentuan agar perjalanan Anda aman dan nyaman.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/layanan"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-extrabold text-sagara-950 shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-500 active:scale-95"
              >
                Mulai Booking Sekarang
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppShareUrl(
                  WHATSAPP_CENTER_NUMBER,
                  "Halo Bear Trans, saya ingin bertanya tentang cara booking"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-extrabold text-white transition-all hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" />
                Tanya lewat WA Admin
              </a>
            </div>
          </div>

          {/* Quick Reference Card */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl">
              <span className="text-[10px] font-black tracking-widest text-amber-300 uppercase">
                ALUR PENDEK
              </span>
              <div className="mt-4 space-y-3">
                {bookingSteps.map((s, i) => (
                  <div key={s.step} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-400 text-sm font-black text-sagara-950">
                      {s.step}
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-white">
                        {s.title}
                      </p>
                      {i < bookingSteps.length - 1 && (
                        <span className="mx-auto mt-1 block h-2 w-px bg-white/20" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cara Booking Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-black tracking-widest text-sagara-700 uppercase">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-sagara-600" />
            PANDUAN LANGKAH DEMI LANGKAH
          </span>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-warm-950 sm:text-4xl">
            Cara Booking
          </h2>
          <p className="mt-3 text-sm leading-relaxed font-medium text-warm-500">
            Ikuti 5 langkah sederhana berikut untuk memesan tiket perjalanan
             Bear Travel
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {bookingSteps.map((s, i) => (
            <div
              key={s.step}
              className="relative flex h-full flex-col rounded-2xl border border-warm-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sagara-200 bg-sagara-50 text-xl text-sagara-700">
                  {s.icon}
                </span>
                <span className="text-3xl font-black text-warm-100">
                  {s.step}
                </span>
              </div>
              <span className="mb-1 text-[10px] font-black tracking-widest text-sagara-600 uppercase">
                Langkah {i + 1}
              </span>
              <h3 className="text-base leading-snug font-extrabold text-warm-900">
                {s.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed font-medium text-warm-500">
                {s.desc}
              </p>

              {i < bookingSteps.length - 1 && (
                <ArrowRight className="absolute top-1/2 -right-5 z-10 hidden h-5 w-5 translate-y-1/2 text-sagara-300 lg:block" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 flex items-center gap-3 rounded-2xl border border-sagara-200 bg-sagara-50 p-4">
          <span className="text-xl">💡</span>
          <p className="text-xs leading-relaxed font-medium text-sagara-800">
            Butuh bantuan memilih jadwal atau layanan? Hubungi CS admin via
            WhatsApp di {WHATSAPP_CENTER_LOCAL} untuk dibantu langsung.
          </p>
        </div>
      </section>

      {/* Ketentuan Section */}
      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-warm-800 bg-warm-950 p-6 text-white shadow-2xl sm:p-10">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="flex items-center gap-1.5 text-[11px] font-black tracking-widest text-amber-400 uppercase">
                <CheckCircle2 className="h-3.5 w-3.5" />
                SYARAT &amp; KETENTUAN
              </span>
              <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                Ketentuan Pemesanan Tiket
              </h2>
            </div>
            <p className="max-w-xs text-xs leading-relaxed font-medium text-warm-300">
              Mohon baca ketentuan berikut sebelum melakukan pemesanan tiket
              Bear Travel.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {ketentuanItems.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-4 transition-all hover:bg-white/10"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                <p className="text-xs leading-relaxed font-medium text-warm-200">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-amber-400 to-amber-600 p-8 text-center text-sagara-950 shadow-2xl shadow-amber-500/20 sm:p-12">
          <h2 className="text-2xl font-black tracking-tight sm:text-3xl">
            Siap Berangkat Bareng Bear Travel?
          </h2>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed font-semibold text-sagara-900/70">
            Pilih layanan favorit Anda dan nikmati perjalanan door-to-door yang
            nyaman, tepat waktu, dan harga transparan.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/layanan"
              className="inline-flex items-center gap-2 rounded-xl bg-sagara-950 px-7 py-3.5 text-sm font-extrabold text-white transition-all hover:bg-sagara-900 active:scale-95"
            >
              Lihat Semua Layanan
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`https://wa.me/${WHATSAPP_CENTER_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-extrabold text-sagara-950 transition-all hover:bg-warm-100"
            >
              <MessageCircle className="h-4 w-4" />
              Hubungi Admin
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
