"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import {
  Home,
  CheckCircle,
  Sparkles,
  Star,
  ArrowRight,
  Zap,
  Award,
  Users,
  Calendar,
  Compass,
  Shield,
  Truck,
} from "lucide-react"
import {
  motion,
  useInView,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion"
import Link from "next/link"

export default function AboutUsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const videoContainerRef = useRef<HTMLDivElement>(null)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  // once:true — animate only when enters view, never re-run (better for mobile)
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 })
  const isStatsInView = useInView(statsRef, { once: true, amount: 0.3 })

  useEffect(() => {
    const el = videoContainerRef.current
    if (!el || shouldLoadVideo) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true)
          observer.disconnect()
        }
      },
      { rootMargin: "200px" }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [shouldLoadVideo])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  }

  const services = [
    {
      icon: <Compass className="h-6 w-6" />,
      secondaryIcon: (
        <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-amber-500" />
      ),
      title: "Filosofi Bear Trans",
      description:
        '"Bear Trans" terinspirasi dari karakter beruang yang tangguh, protektif, namun hangat serta mencerminkan komitmen kami dalam menghadirkan layanan travel, carter drop privat, carter mobil plus driver, dan titip paket kilat yang sigap, aman, serta nyaman layaknya ditemani sahabat terpercaya.',
      position: "left",
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      secondaryIcon: (
        <CheckCircle className="absolute -top-1 -right-1 h-4 w-4 text-green-500" />
      ),
      title: "Visi Pelayanan",
      description:
        "Menjadi platform transportasi door-to-door paling tepercaya dan nyaman di Indonesia, menghadirkan perjalanan bebas stres via rute optimal.",
      position: "left",
    },
    {
      icon: <Home className="h-6 w-6" />,
      secondaryIcon: (
        <Star className="absolute -top-1 -right-1 h-4 w-4 text-amber-500" />
      ),
      title: "Penjemputan Presisi",
      description:
        "Menyediakan penjemputan dan pengantaran alamat yang presisi langsung dari depan pintu rumah Anda tanpa biaya tambahan (radius 5km).",
      position: "left",
    },
    {
      icon: <Truck className="h-6 w-6" />,
      secondaryIcon: (
        <Sparkles className="absolute -top-1 -right-1 h-4 w-4 text-amber-500" />
      ),
      title: "Armada Premium",
      description:
        "Kami menjaga kualitas kebersihan, kenyamanan, dan perawatan armada (Toyota Hiace & Isuzu Elf) secara berkala demi perjalanan prima.",
      position: "right",
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      secondaryIcon: (
        <CheckCircle className="absolute -top-1 -right-1 h-4 w-4 text-green-500" />
      ),
      title: "Pasti Berangkat",
      description:
        "Jaminan keberangkatan tepat waktu sesuai jadwal tiket yang telah dipesan tanpa kekhawatiran pembatalan sepihak.",
      position: "right",
    },
    {
      icon: <Shield className="h-6 w-6" />,
      secondaryIcon: (
        <Star className="absolute -top-1 -right-1 h-4 w-4 text-amber-500" />
      ),
      title: "Keamanan Utama",
      description:
        "Pengemudi kami dilatih secara profesional dan ramah untuk mengutamakan keselamatan serta kenyamanan penumpang di setiap perjalanan.",
      position: "right",
    },
  ]

  const stats = [
    { icon: <Award />, value: 50, label: "Rute Aktif", suffix: "+" },
    { icon: <Users />, value: 10, label: "Penumpang / Bulan", suffix: "K+" },
    { icon: <Calendar />, value: 8, label: "Tahun Pengalaman", suffix: "+" },
    { icon: <Star />, value: 99, label: "Tingkat Kepuasan", suffix: "%" },
  ]

  return (
    <section
      id="about-section"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-gradient-to-b from-warm-50 to-warm-100/30 px-4 py-24 text-warm-900"
    >
      {/* Decorative background elements — static on mobile, no parallax */}
      <div className="absolute top-20 left-10 hidden h-64 w-64 rounded-full bg-sagara-500/5 md:block" />
      <div className="absolute right-10 bottom-20 hidden h-80 w-80 rounded-full bg-amber-500/5 md:block" />

      <motion.div
        className="relative z-10 container mx-auto max-w-6xl"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        <motion.div
          className="mb-6 flex flex-col items-center"
          variants={itemVariants}
        >
          <motion.span
            className="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-sagara-600 uppercase"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Zap className="h-4 w-4 text-amber-500" />
            MENGENAL BEAR TRANS
          </motion.span>
          <h2 className="mb-4 text-center text-3xl font-extrabold tracking-tight text-warm-900 md:text-5xl">
            Tentang Bear Trans
          </h2>
          <motion.div
            className="h-1.5 w-24 rounded-full bg-sagara-600"
            initial={{ width: 0 }}
            animate={{ width: 96 }}
            transition={{ duration: 1, delay: 0.5 }}
          ></motion.div>
        </motion.div>

        <motion.p
          className="mx-auto mb-16 max-w-2xl text-center text-sm leading-relaxed text-warm-600 md:text-base"
          variants={itemVariants}
        >
          Bear Trans hadir sebagai mitra perjalanan dari pintu ke pintu yang
          tidak hanya mengantar penumpang, tetapi juga menjaga kenyamanan raga
          dan ketenangan pikiran sepanjang jalan.
        </motion.p>

        <div className="relative grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Left Column */}
          <div className="space-y-16">
            {services
              .filter((service) => service.position === "left")
              .map((service, index) => (
                <ServiceItem
                  key={`left-${index}`}
                  icon={service.icon}
                  secondaryIcon={service.secondaryIcon}
                  title={service.title}
                  description={service.description}
                  variants={itemVariants}
                  delay={index * 0.2}
                  direction="left"
                />
              ))}
          </div>

          {/* Center Image */}
          <div className="order-first mb-8 flex items-center justify-center md:order-none md:mb-0">
            <motion.div
              ref={videoContainerRef}
              className="relative w-full max-w-xs"
              variants={itemVariants}
            >
              <motion.div
                className="overflow-hidden rounded-3xl border border-warm-200 bg-sagara-950 shadow-2xl"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                whileHover={{ scale: 1.03, transition: { duration: 0.3 } }}
              >
                <video
                  src={shouldLoadVideo ? "/images/logo/logo-loop.mp4" : undefined}
                  preload="none"
                  aria-label="Bear Trans Logo Loop"
                  className="h-[400px] w-full object-cover"
                  autoPlay={shouldLoadVideo}
                  loop
                  muted
                  playsInline
                />
                <motion.div
                  className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-sagara-950/70 to-transparent p-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.9 }}
                >
                  <Link href="/#cari">
                    <motion.button
                      className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-sagara-950 shadow-md transition-all hover:bg-sagara-50"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Pesan Tiket Sekarang{" "}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </motion.button>
                  </Link>
                </motion.div>
              </motion.div>
              <motion.div
                className="absolute inset-0 z-[-1] -m-3 rounded-3xl border-4 border-sagara-200/50"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              ></motion.div>

              {/* Floating accent elements — no parallax scroll transform */}
              <motion.div
                className="absolute -top-4 -right-8 h-16 w-16 rounded-full bg-sagara-500/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.9 }}
              />
              <motion.div
                className="absolute -bottom-6 -left-10 h-20 w-20 rounded-full bg-amber-500/10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.1 }}
              />
            </motion.div>
          </div>

          {/* Right Column */}
          <div className="space-y-16">
            {services
              .filter((service) => service.position === "right")
              .map((service, index) => (
                <ServiceItem
                  key={`right-${index}`}
                  icon={service.icon}
                  secondaryIcon={service.secondaryIcon}
                  title={service.title}
                  description={service.description}
                  variants={itemVariants}
                  delay={index * 0.2}
                  direction="right"
                />
              ))}
          </div>
        </div>

        {/* Stats Section */}
        <motion.div
          ref={statsRef}
          className="mt-24 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          animate={isStatsInView ? "visible" : "hidden"}
          variants={containerVariants}
        >
          {stats.map((stat, index) => (
            <StatCounter
              key={index}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              suffix={stat.suffix}
              delay={index * 0.1}
            />
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-20 flex flex-col items-center justify-between gap-6 rounded-3xl border border-sagara-700 bg-sagara-800 p-8 text-white shadow-xl md:flex-row"
          initial={{ opacity: 0, y: 30 }}
          animate={isStatsInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="flex-1 text-center md:text-left">
            <h3 className="mb-1.5 text-xl font-bold text-white md:text-2xl">
              Siap menikmati perjalanan bebas stres?
            </h3>
            <p className="text-sm text-sagara-200/80">
              Pesan perjalanan travel door-to-door Anda hari ini dan rasakan
              bedanya.
            </p>
          </div>
          <Link href="/#cari">
            <motion.button
              className="flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-xs font-extrabold text-sagara-950 shadow-md transition-colors hover:bg-amber-500"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Cari Jadwal Perjalanan <ArrowRight className="h-4 w-4" />
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}

interface ServiceItemProps {
  icon: React.ReactNode
  secondaryIcon?: React.ReactNode
  title: string
  description: string
  variants: Variants
  delay: number
  direction: "left" | "right"
}

function ServiceItem({
  icon,
  secondaryIcon,
  title,
  description,
  variants,
  delay,
  direction,
}: ServiceItemProps) {
  return (
    <motion.div
      className="group flex flex-col"
      variants={variants}
      transition={{ delay }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <motion.div
        className="mb-3 flex items-center gap-3"
        initial={{ x: direction === "left" ? -20 : 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: delay + 0.2 }}
      >
        <motion.div
          className="relative rounded-xl bg-sagara-100 p-3 text-sagara-600 transition-colors duration-300 group-hover:bg-sagara-200"
          whileHover={{
            rotate: [0, -10, 10, -5, 0],
            transition: { duration: 0.5 },
          }}
        >
          {icon}
          {secondaryIcon}
        </motion.div>
        <h3 className="text-lg font-bold text-warm-900 transition-colors duration-300 group-hover:text-sagara-600">
          {title}
        </h3>
      </motion.div>
      <motion.p
        className="text-warm-550 pl-12 text-xs leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: delay + 0.4 }}
      >
        {description}
      </motion.p>
    </motion.div>
  )
}

interface StatCounterProps {
  icon: React.ReactNode
  value: number
  label: string
  suffix: string
  delay: number
}

function StatCounter({ icon, value, label, suffix, delay }: StatCounterProps) {
  const countRef = useRef(null)
  // once:true — count animates once, avoids repeated spring on every scroll
  const isInView = useInView(countRef, { once: true })

  const springValue = useSpring(0, {
    stiffness: 60,
    damping: 20,
  })

  useEffect(() => {
    if (isInView) {
      springValue.set(value)
    }
  }, [isInView, value, springValue])

  const displayValue = useTransform(springValue, (latest) => Math.floor(latest))

  return (
    <motion.div
      className="group flex flex-col items-center rounded-2xl border border-warm-200 bg-white/70 p-6 text-center backdrop-blur-sm transition-colors duration-300 hover:bg-white"
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6, delay },
        },
      }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <motion.div
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-sagara-50 text-sagara-600 transition-colors duration-300 group-hover:bg-sagara-100"
        whileHover={{ rotate: 360, transition: { duration: 0.8 } }}
      >
        {icon}
      </motion.div>
      <motion.div
        ref={countRef}
        className="flex items-center text-3xl font-black text-warm-900"
      >
        <motion.span>{displayValue}</motion.span>
        <span>{suffix}</span>
      </motion.div>
      <p className="mt-1 text-xs font-semibold text-warm-500">{label}</p>
      <motion.div className="mt-3 h-0.5 w-10 bg-sagara-600 transition-all duration-300 group-hover:w-16" />
    </motion.div>
  )
}
