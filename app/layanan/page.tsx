import type { Metadata } from "next"
import LayananClient from "./LayananClient"
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Layanan Sewa Mobil + Driver",
  description:
    "Sewa mobil harian lengkap dengan pengemudi berpengalaman dari Bear Trans Tour & Travel untuk wisata, kunjungan kerja, dan perjalanan dinas luar kota.",
  alternates: {
    // Sementara identik dengan /layanan/carter-driver, arahkan canonical untuk mencegah duplicate content
    canonical: `${SITE_URL}/layanan/carter-driver`,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SITE_NAME,
    title: "Layanan Sewa Mobil + Driver",
    description:
      "Sewa mobil harian lengkap dengan pengemudi berpengalaman dari Bear Trans Tour & Travel untuk wisata dan perjalanan dinas.",
    url: `${SITE_URL}/layanan/carter-driver`,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: `Layanan Sewa Mobil + Driver - ${SITE_NAME}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Layanan Sewa Mobil + Driver",
    description:
      "Sewa mobil harian lengkap dengan pengemudi berpengalaman dari Bear Trans Tour & Travel untuk wisata dan perjalanan dinas.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: false,
    follow: true,
  },
}

export default function LayananPage() {
  return <LayananClient />
}
