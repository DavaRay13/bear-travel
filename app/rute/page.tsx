import type { Metadata } from "next"
import RuteClient from "./RuteClient"
import { buildMetadata } from "@/lib/site"

export const metadata: Metadata = buildMetadata({
  title: "Rute & Destinasi Travel Antar Kota",
  description:
    "Katalog lengkap rute aktif Bear Trans Tour & Travel: Bandung, Jakarta, Bandara Soekarno Hatta, Sukabumi, Bogor, Bekasi, Cianjur, Garut, Semarang, Solo, Pekalongan, Tegal, dan Pemalang.",
  path: "/rute",
  keywords: [
    "rute travel Bear Trans",
    "travel Bandung Jakarta",
    "travel Bandara Soekarno Hatta Bandung",
    "travel Sukabumi Jakarta",
    "travel Semarang Solo Bandung",
  ],
})

export default function RutePage() {
  return <RuteClient />
}
