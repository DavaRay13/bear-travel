import type { Metadata } from "next"
import PaketKilatClient from "./PaketKilatClient"
import { buildMetadata } from "@/lib/site"

export const metadata: Metadata = buildMetadata({
  title: "Titip Paket Kilat Same-Day 1 Hari Sampai",
  description:
    "Layanan titip paket kilat same-day antar kota Bear Trans Tour & Travel. Kirim dokumen penting, makanan, dan barang elektronik tiba hari yang sama via armada travel harian dengan resi digital WhatsApp.",
  path: "/layanan/paket-kilat",
  keywords: [
    "titip paket kilat travel",
    "kirim paket same-day antar kota",
    "kirim dokumen kilat Jakarta Bandung",
    "ekspedisi paket travel 1 hari sampai",
    "Bear Trans paket kilat",
  ],
  ogImage: "/images/services/paket-kilat.jpeg",
})

export default function LayananPaketKilatPage() {
  return <PaketKilatClient />
}
