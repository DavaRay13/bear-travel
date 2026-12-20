import type { Metadata } from "next"

export const SITE_URL = "https://beartranstourtravel.com"
export const SITE_NAME = "Bear Trans Tour & Travel"
export const DEFAULT_OG_IMAGE = "/images/services/travel-reguler.png"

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
