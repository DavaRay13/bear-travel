import type { Metadata } from "next"

export const SITE_URL = "https://beartranstourtravel.com"
export const SITE_NAME = "Bear Trans Tour & Travel"
export const DEFAULT_OG_IMAGE = "/images/services/travel-reguler.png"

export const BUSINESS_EMAIL = "beartranstourtravel@gmail.com"
export const BUSINESS_MAPS_URL = "https://share.google/G9K4nrqX7JfXjxNFJ"
export const BUSINESS_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Blok+C+No.35,+Pusaka+Bumi,+Kec.+Parungkuda,+Kabupaten+Sukabumi,+Jawa+Barat+43357&t=&z=15&ie=UTF8&iwloc=&output=embed"
export const BUSINESS_PHONE_SUKABUMI_DISPLAY = "0857-7037-0368"
export const BUSINESS_PHONE_SUKABUMI_E164 = "+6285770370368"
export const BUSINESS_ADDRESS_SUKABUMI = {
  streetAddress: "Blok C No.35, Pusaka Bumi, Kec. Parungkuda",
  addressLocality: "Kabupaten Sukabumi",
  addressRegion: "Jawa Barat",
  postalCode: "43357",
  addressCountry: "ID",
}
export const BUSINESS_ADDRESS_SUKABUMI_FULL =
  "Blok C No.35, Pusaka Bumi, Kec. Parungkuda, Kabupaten Sukabumi, Jawa Barat 43357"

interface BuildMetadataOptions {
  title: string
  description: string
  path: string
  keywords?: string[]
  ogImage?: string
  noIndex?: boolean
}

export function buildMetadata({
  title,
  description,
  path,
  keywords,
  ogImage = DEFAULT_OG_IMAGE,
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/+$/, "")
  const fullUrl =
    canonicalPath === "/" ? SITE_URL : `${SITE_URL}${canonicalPath}`

  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: SITE_NAME,
      title,
      description,
      url: fullUrl,
      images: [
        {
          url: ogImage,
          alt: `${title} - ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {
          robots: {
            index: true,
            follow: true,
          },
        }),
  }
}
