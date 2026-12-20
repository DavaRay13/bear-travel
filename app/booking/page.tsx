import type { Metadata } from "next"
import BookingClient from "./BookingClient"
import { buildMetadata } from "@/lib/site"

export const metadata: Metadata = buildMetadata({
  title: "Pesan Tiket Travel via WhatsApp",
  description:
    "Konfirmasi reservasi tiket travel door-to-door Bear Trans Tour & Travel langsung melalui WhatsApp resmi admin tanpa formulir panjang.",
  path: "/booking",
  noIndex: true,
})

export default function BookingPage() {
  return <BookingClient />
}
