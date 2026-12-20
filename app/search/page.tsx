import type { Metadata } from "next"
import SearchClient from "./SearchClient"
import { buildMetadata } from "@/lib/site"

export const metadata: Metadata = buildMetadata({
  title: "Cari Jadwal & Sesi Travel",
  description:
    "Pilih sesi keberangkatan dan armada travel door-to-door Bear Trans Tour & Travel sesuai rute dan tanggal perjalanan Anda.",
  path: "/search",
  noIndex: true,
})

export default function SearchPage() {
  return <SearchClient />
}
