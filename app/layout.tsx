import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/ui/Navbar"
import Footer from "@/components/ui/Footer"
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp"
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/site"

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Travel Door-to-Door Antar Kota`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Pesan tiket travel antar kota door-to-door Bear Trans Tour & Travel. Dijemput & diantar langsung ke alamat tujuan, carter drop privat, sewa mobil plus driver, dan kirim paket kilat same-day.",
  keywords: [
    "Bear Trans Tour & Travel",
    "Bear Trans",
    "Bear Travel",
    "travel antar kota",
    "travel door-to-door",
    "tiket travel Jakarta Bandung",
    "carter drop privat",
    "sewa mobil plus driver",
    "titip paket kilat same-day",
    "shuttle Bandara Soekarno Hatta",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Travel Door-to-Door Antar Kota`,
    description:
      "Layanan shuttle travel reguler door-to-door, carter drop privat, sewa mobil plus driver, dan pengiriman paket kilat same-day antar kota.",
    url: SITE_URL,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        alt: `${SITE_NAME} - Layanan Travel Door-to-Door Antar Kota`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | Travel Door-to-Door Antar Kota`,
    description:
      "Layanan shuttle travel reguler door-to-door, carter drop privat, sewa mobil plus driver, dan pengiriman paket kilat same-day antar kota.",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-background font-sans text-foreground">
        <ThemeProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </ThemeProvider>
      </body>
    </html>
  )
}
