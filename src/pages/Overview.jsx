import { useRef } from "react"
import { Link } from "react-router-dom"
import { motion, useScroll, useTransform } from "motion/react"
import { Images, UtensilsCrossed, Phone, CalendarHeart } from "lucide-react"

function useVideoScrollScrub(ref, playThreshold = 0.85) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  return scrollYProgress
}

function HeroSection() {
  const sectionRef = useRef(null)
  const videoRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const videoOpacity = useTransform(scrollYProgress, [0, 0.35, 0.5], [1, 1, 0])
  const videoScale = useTransform(scrollYProgress, [0, 0.5], [1, 1.15])
  const line1Y = useTransform(scrollYProgress, [0.35, 0.6], [80, 0])
  const line1Opacity = useTransform(scrollYProgress, [0.35, 0.55], [0, 1])
  const line2Y = useTransform(scrollYProgress, [0.5, 0.75], [80, 0])
  const line2Opacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 1])
  const line3Y = useTransform(scrollYProgress, [0.65, 0.9], [80, 0])
  const line3Opacity = useTransform(scrollYProgress, [0.65, 0.85], [0, 1])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.4, 0.9], [0.35, 0.55, 0.75])

  return (
    <section ref={sectionRef} className="relative h-[280vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-charcoal">
        <motion.video
          ref={videoRef}
          style={{ opacity: videoOpacity, scale: videoScale }}
          className="absolute inset-0 h-full w-full object-cover"
          src="/media/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/30 to-charcoal"
        />

        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <motion.p
            style={{ opacity: useTransform(scrollYProgress, [0, 0.15], [1, 0]) }}
            className="mb-4 tracking-[0.4em] text-xs md:text-sm text-gold-light uppercase"
          >
            Belagavi's Heritage Bungalow
          </motion.p>
          <motion.h1
            style={{ opacity: useTransform(scrollYProgress, [0, 0.15], [1, 0]) }}
            className="font-display text-5xl md:text-8xl text-ivory leading-tight"
          >
            Pink Verranda
          </motion.h1>

          <div className="mt-10 max-w-2xl space-y-4">
            <motion.p
              style={{ y: line1Y, opacity: line1Opacity }}
              className="font-display italic text-2xl md:text-4xl text-salmon"
            >
              Two hundred years of history,
            </motion.p>
            <motion.p
              style={{ y: line2Y, opacity: line2Opacity }}
              className="font-display italic text-2xl md:text-4xl text-ivory"
            >
              reimagined into an art-deco dining sanctuary.
            </motion.p>
            <motion.p
              style={{ y: line3Y, opacity: line3Opacity }}
              className="text-sm md:text-base text-ivory/70 tracking-wide pt-2"
            >
              Pure vegetarian · Multi-cuisine · Tilakwadi, Belagavi
            </motion.p>
          </div>
        </div>

        <motion.div
          style={{ opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]) }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] text-ivory/60">SCROLL</span>
          <span className="h-8 w-[1px] bg-gradient-to-b from-gold to-transparent" />
        </motion.div>
      </div>
    </section>
  )
}

const QUALITIES = [
  {
    title: "A 200-Year Heritage Bungalow",
    text: "Restored by Tesor Designs into a striking blend of vintage stone pillars and Parisian Art Deco interiors.",
  },
  {
    title: "Swift, Attentive Service",
    text: "4.5★ across 1,600+ reviews — guests consistently praise the rapid, piping-hot delivery of every dish.",
  },
  {
    title: "Truly Global Vegetarian Menu",
    text: "From hand-rolled sushi to Burmese Khaosuey and wood-fired pizza — authentic flavour, zero compromise.",
  },
]

function DetailSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const videoOpacity = useTransform(scrollYProgress, [0, 0.55, 0.7], [1, 1, 0])
  const overlayOpacity = useTransform(scrollYProgress, [0.15, 0.5], [0, 0.7])

  const cardsOpacity = useTransform(scrollYProgress, [0.2, 0.35], [0, 1])
  const cardsY = useTransform(scrollYProgress, [0.2, 0.4], [40, 0])

  const navOpacity = useTransform(scrollYProgress, [0.72, 0.85], [0, 1])
  const navY = useTransform(scrollYProgress, [0.72, 0.9], [50, 0])

  const navLinks = [
    { to: "/gallery", label: "Gallery", icon: Images },
    { to: "/menu", label: "Menu", icon: UtensilsCrossed },
    { to: "/contact", label: "Contact", icon: Phone },
  ]

  return (
    <section ref={sectionRef} className="relative h-[300vh] bg-charcoal">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.video
          style={{ opacity: videoOpacity }}
          className="absolute inset-0 h-full w-full object-cover"
          src="/media/detail.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-charcoal"
        />

        <motion.div
          style={{ opacity: cardsOpacity, y: cardsY }}
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 px-6"
        >
          <h2 className="font-display text-3xl md:text-5xl text-center text-ivory mb-2">
            Why Guests Fall In Love
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl w-full">
            {QUALITIES.map((q) => (
              <div
                key={q.title}
                className="rounded-2xl border border-gold/25 bg-charcoal/50 backdrop-blur-md px-6 py-7 text-center"
              >
                <h3 className="font-display text-xl text-salmon mb-2">{q.title}</h3>
                <p className="text-sm text-ivory/75 leading-relaxed">{q.text}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{ opacity: navOpacity, y: navY }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-8 px-6 bg-charcoal/90"
        >
          <p className="tracking-[0.3em] text-xs text-gold-light uppercase">Explore Pink Verranda</p>
          <div className="flex flex-col sm:flex-row gap-5">
            {navLinks.map((n) => {
              const Icon = n.icon
              return (
                <Link
                  key={n.to}
                  to={n.to}
                  className="group flex items-center gap-3 rounded-full border border-salmon/40 px-8 py-4 hover:bg-salmon/10 transition-colors"
                >
                  <Icon size={20} className="text-salmon" />
                  <span className="font-display text-lg text-ivory tracking-wide">{n.label}</span>
                </Link>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ReservationSection() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const videoOpacity = useTransform(scrollYProgress, [0, 0.4, 0.55], [1, 1, 0.15])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.4], [0.3, 0.8])

  const l1y = useTransform(scrollYProgress, [0.3, 0.5], [60, 0])
  const l1o = useTransform(scrollYProgress, [0.3, 0.48], [0, 1])
  const l2y = useTransform(scrollYProgress, [0.42, 0.62], [60, 0])
  const l2o = useTransform(scrollYProgress, [0.42, 0.6], [0, 1])

  const btnOpacity = useTransform(scrollYProgress, [0.65, 0.85], [0, 1])
  const btnY = useTransform(scrollYProgress, [0.65, 0.85], [40, 0])

  return (
    <section ref={sectionRef} className="relative h-[240vh] bg-charcoal">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.video
          style={{ opacity: videoOpacity }}
          className="absolute inset-0 h-full w-full object-cover"
          src="/media/reservation.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/10"
        />

        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6 px-6 text-center">
          <motion.p
            style={{ y: l1y, opacity: l1o }}
            className="font-display italic text-2xl md:text-4xl text-ivory max-w-2xl"
          >
            Every table here is set for a moment worth savouring.
          </motion.p>
          <motion.p
            style={{ y: l2y, opacity: l2o }}
            className="text-sm md:text-base text-ivory/70 max-w-xl"
          >
            Weekend dinners fill quickly — reserve ahead and let us hold your favourite corner of the bungalow.
          </motion.p>

          <motion.div style={{ opacity: btnOpacity, y: btnY }}>
            <Link
              to="/book"
              className="mt-4 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-salmon to-gold px-10 py-4 text-charcoal font-semibold tracking-wide hover:opacity-90 transition-opacity"
            >
              <CalendarHeart size={20} />
              Reserve a Table
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default function Overview() {
  return (
    <div className="bg-charcoal">
      <HeroSection />
      <DetailSection />
      <ReservationSection />
    </div>
  )
}
