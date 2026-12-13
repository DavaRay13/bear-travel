const features = [
  {
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        />
      </svg>
    ),
    title: "Door-to-Door",
    description:
      "Dijemput langsung di alamat Anda dan diantar sampai ke depan pintu tujuan. Tidak perlu repot ke pool.",
    accent: "from-sagara-400 to-sagara-600",
    iconBg: "bg-sagara-50",
    iconColor: "text-sagara-600",
  },
  {
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
        />
      </svg>
    ),
    title: "Pasti Berangkat",
    description:
      "Jadwal berangkat yang pasti dan tepat waktu. Tidak ada penundaan atau pembatalan sepihak.",
    accent: "from-green-400 to-emerald-600",
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  {
    icon: (
      <svg
        className="h-7 w-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
        />
      </svg>
    ),
    title: "Harga Transparan",
    description:
      "Harga sudah termasuk semua biaya. Tidak ada biaya tersembunyi. Biaya door-to-door dihitung otomatis.",
    accent: "from-amber-400 to-amber-600",
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
]

export default function ValueProposition() {
  return (
    <section id="layanan" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-14 text-center">
          <span className="text-sm font-bold tracking-widest text-sagara-600 uppercase">
            Kenapa Bear Trans?
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-warm-900 sm:text-4xl">
            Perjalanan Tanpa Ribet
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-warm-500">
            Kami hadir untuk menghilangkan semua kerumitan perjalanan antar
            kota. Cukup pesan, duduk, dan sampai tujuan.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative cursor-default rounded-2xl border border-warm-200 bg-white p-8 transition-all duration-500 hover:border-transparent hover:shadow-2xl hover:shadow-sagara-500/10"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Gradient top line */}
              <div
                className={`absolute top-0 right-8 left-8 h-1 bg-gradient-to-r ${feature.accent} rounded-b-full opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
              />

              {/* Icon */}
              <div
                className={`h-14 w-14 ${feature.iconBg} ${feature.iconColor} mb-6 flex items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110`}
              >
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="mb-3 text-xl font-bold text-warm-900">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-warm-500">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
