import type { Metadata } from "next"
import CarterDriverClient from "./CarterDriverClient"
import { buildMetadata } from "@/lib/site"

export const metadata: Metadata = buildMetadata({
  title: "Carter Mobil + Driver Harian Wisata & Dinas",
  description:
    "Sewa mobil harian lengkap dengan driver berpengalaman dari Bear Trans Tour & Travel. Rute kustom fleksibel untuk wisata, rombongan keluarga, dan perjalanan dinas luar kota.",
  path: "/layanan/carter-driver",
  keywords: [
    "sewa mobil plus driver harian",
    "carter mobil wisata",
    "sewa Hiace dengan supir",
    "rental mobil perjalanan dinas",
    "Bear Trans carter driver",
  ],
  ogImage: "/images/fleet/innova-reborn.png",
})

export default function LayananCarterDriverPage() {
  return <CarterDriverClient />
}
