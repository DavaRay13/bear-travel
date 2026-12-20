import type { Metadata } from "next"
import RegulerClient from "./RegulerClient"
import { buildMetadata } from "@/lib/site"

export const metadata: Metadata = buildMetadata({
  title: "Travel Reguler Door-to-Door Harian",
  description:
    "Pesan tiket shuttle travel reguler door-to-door Bear Trans Tour & Travel. Dijemput dan diantar langsung depan rumah dengan 4 sesi keberangkatan harian: pagi, siang, malam, dan midnight.",
  path: "/layanan/reguler",
  keywords: [
    "travel reguler door-to-door",
    "shuttle travel antar kota harian",
    "travel Jakarta Bandung door-to-door",
    "jadwal travel pagi siang malam",
    "Bear Trans reguler",
  ],
  ogImage: "/images/services/travel-reguler.png",
})

export default function LayananRegulerPage() {
  return <RegulerClient />
}
