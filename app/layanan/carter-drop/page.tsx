import type { Metadata } from "next"
import CarterDropClient from "./CarterDropClient"
import { buildMetadata } from "@/lib/site"

export const metadata: Metadata = buildMetadata({
  title: "Carter Drop Privat 1-Arah",
  description:
    "Layanan carter drop privat 1-arah Bear Trans Tour & Travel bebas oper dan bebas atur jam jemput. Pilihan armada Hiace Premio, Hiace Commuter, Elf Long, Innova, Avanza, Calya, XL7 & Xpander.",
  path: "/layanan/carter-drop",
  keywords: [
    "carter drop privat",
    "sewa mobil 1 arah antar kota",
    "carter Hiace Premio",
    "drop bandara Soekarno Hatta privat",
    "Bear Trans carter drop",
  ],
  ogImage: "/images/fleet/hiace-premio.png",
})

export default function LayananCarterDropPage() {
  return <CarterDropClient />
}
