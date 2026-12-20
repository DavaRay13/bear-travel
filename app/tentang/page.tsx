import type { Metadata } from "next"
import TentangClient from "./TentangClient"
import { buildMetadata } from "@/lib/site"

export const metadata: Metadata = buildMetadata({
  title: "Tentang Kami",
  description:
    "Kenali profil, visi pelayanan, filosofi, dan prinsip kerja Bear Trans Tour & Travel sebagai mitra transportasi door-to-door antar kota tepercaya di Indonesia.",
  path: "/tentang",
  keywords: [
    "tentang Bear Trans",
    "profil Bear Trans Tour & Travel",
    "travel door-to-door tepercaya",
    "visi Bear Trans",
  ],
})

export default function TentangPage() {
  return <TentangClient />
}
