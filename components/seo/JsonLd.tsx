import {
  BUSINESS_ADDRESS_SUKABUMI,
  BUSINESS_COORDS,
  BUSINESS_EMAIL,
  BUSINESS_MAPS_URL,
  BUSINESS_PHONE_SUKABUMI_E164,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site"

const serviceAreas = [
  "Jakarta",
  "Bandara Soekarno Hatta",
  "Bandung",
  "Sukabumi",
  "Bogor",
  "Bekasi",
  "Cianjur",
  "Garut",
  "Tangerang",
  "Semarang",
  "Solo",
  "Pekalongan",
  "Tegal",
  "Pemalang",
]

export default function JsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        description:
          "Layanan shuttle travel reguler door-to-door, carter drop privat, sewa mobil plus driver, dan titip paket kilat same-day antar kota.",
        inLanguage: "id-ID",
      },
      {
        "@type": "TravelAgency",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: ["Bear Trans", "Bear Travel"],
        url: SITE_URL,
        logo: `${SITE_URL}/images/logo/logo-Bear-Trans.png`,
        image: `${SITE_URL}/images/services/travel-reguler.png`,
        description:
          "Bear Trans Tour & Travel menyediakan layanan perjalanan travel door-to-door antar kota, carter drop privat 1-arah, sewa mobil plus driver harian, dan kirim paket kilat same-day.",
        telephone: "+6285781265806",
        email: BUSINESS_EMAIL,
        hasMap: BUSINESS_MAPS_URL,
        // TODO: Konfirmasi kisaran harga resmi bisnis
        priceRange: "[ISI_KISARAN_HARGA_CONTOH_Rp100000-Rp350000]",
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Jl. Swasembada Timur 20 No. 34, RT 015 RW 005, Kel. Kebon Bawang, Kec. Tanjung Priok",
          addressLocality: "Jakarta Utara",
          addressRegion: "DKI Jakarta",
          // TODO: Isi kode pos Kantor Pusat Jakarta Utara
          postalCode: "[ISI_KODE_POS_JAKARTA_UTARA]",
          addressCountry: "ID",
        },
        // TODO: Isi koordinat geografis Kantor Pusat Jakarta Utara
        geo: {
          "@type": "GeoCoordinates",
          latitude: "[ISI_LATITUDE_KANTOR_PUSAT]",
          longitude: "[ISI_LONGITUDE_KANTOR_PUSAT]",
        },
        // TODO: Konfirmasi jam operasional resmi kantor/CS (saat ini mengacu pada keterangan "Fast Response 24/7" di website)
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "00:00",
            closes: "23:59",
          },
        ],
        areaServed: serviceAreas.map((city) => ({
          "@type": "City",
          name: city,
        })),
        // TODO: Konfirmasi bahwa seluruh akun media sosial ini adalah akun resmi bisnis Bear Trans
        sameAs: [
          "https://www.instagram.com/bear_trans_/",
          "https://www.tiktok.com/@mhmmd_iyan_?_r=1&_t=ZS-9CDqzIiiEIW",
          "https://web.facebook.com/muhammad.iyan.90475/",
          "https://www.threads.com/@bear_trans___",
        ],
        department: [
          {
            "@type": "TravelAgency",
            name: `${SITE_NAME} — Kantor Cabang Sukabumi`,
            telephone: BUSINESS_PHONE_SUKABUMI_E164,
            email: BUSINESS_EMAIL,
            hasMap: BUSINESS_MAPS_URL,
            address: {
              "@type": "PostalAddress",
              ...BUSINESS_ADDRESS_SUKABUMI,
            },
            geo: {
              "@type": "GeoCoordinates",
              latitude: BUSINESS_COORDS.lat,
              longitude: BUSINESS_COORDS.lng,
            },
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Layanan Bear Trans Tour & Travel",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Travel Reguler Door-to-Door",
                url: `${SITE_URL}/layanan/reguler`,
                description:
                  "Shuttle travel antar kota harian dengan penjemputan dan pengantaran langsung ke alamat tujuan.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Carter Drop Privat 1-Arah",
                url: `${SITE_URL}/layanan/carter-drop`,
                description:
                  "Layanan sewa mobil privat 1-arah bebas oper dengan jam keberangkatan fleksibel.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Carter Mobil + Driver Harian",
                url: `${SITE_URL}/layanan/carter-driver`,
                description:
                  "Sewa armada harian lengkap dengan pengemudi berpengalaman untuk wisata dan perjalanan dinas.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Titip Paket Kilat Same-Day",
                url: `${SITE_URL}/layanan/paket-kilat`,
                description:
                  "Pengiriman dokumen dan paket barang kilat antar kota tiba di hari yang sama via armada travel.",
              },
            },
          ],
        },
      },
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  )
}
