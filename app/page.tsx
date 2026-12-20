import type { Metadata } from "next"
import HomeClient from "@/components/home/HomeClient"
import JsonLd from "@/components/seo/JsonLd"
import { buildMetadata } from "@/lib/site"

export const metadata: Metadata = buildMetadata({
  title: "Bear Trans Tour & Travel | Travel Door-to-Door Antar Kota",
  description:
    "Pesan tiket travel antar kota door-to-door bersama Bear Trans Tour & Travel. Melayani rute Jakarta, Bandung, Bandara Soetta, Sukabumi, Bogor, Bekasi, Semarang, Solo & lainnya. Tersedia carter drop privat, sewa mobil plus driver, dan titip paket kilat same-day.",
  path: "/",
  keywords: [
    "Bear Trans Tour & Travel",
    "travel door-to-door",
    "travel Jakarta Bandung",
    "travel Bandara Soekarno Hatta",
    "carter drop privat",
    "sewa mobil plus driver",
    "kirim paket kilat same-day",
  ],
})

export default function HomePage() {
  return (
    <>
      <JsonLd />
      <HomeClient />
    </>
  )
}
