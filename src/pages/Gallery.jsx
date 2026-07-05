import { useState } from "react"
import { BlurFade } from "@/components/ui/blur-fade"

const IMAGE_COUNT = 24
const images = Array.from({ length: IMAGE_COUNT }, (_, i) => {
  const n = String(i + 1).padStart(2, "0")
  return `/gallery/g${n}.jpg`
})

export default function Gallery() {
  const [active, setActive] = useState(null)

  return (
    <div className="min-h-screen bg-charcoal pt-32 pb-24 px-4 md:px-10 diamond-bg">
      <BlurFade inView direction="down" className="text-center mb-14">
        <p className="tracking-[0.4em] text-xs text-gold-light uppercase mb-3">
          A Visual Journey
        </p>
        <h1 className="font-display text-4xl md:text-6xl text-ivory">The Gallery</h1>
        <p className="text-ivory/60 mt-4 max-w-xl mx-auto text-sm md:text-base">
          Moments from the heritage bungalow — Art Deco interiors, the courtyard, and every plate worth remembering.
        </p>
      </BlurFade>

      <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 max-w-7xl mx-auto space-y-3">
        {images.map((src, i) => (
          <BlurFade
            key={src}
            inView
            delay={0.03 * (i % 8)}
            direction="up"
            className="break-inside-avoid"
          >
            <button
              onClick={() => setActive(src)}
              className="block w-full overflow-hidden rounded-xl border border-gold/15 group"
            >
              <img
                src={src}
                alt={`Pink Verranda gallery image ${i + 1}`}
                loading="lazy"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </button>
          </BlurFade>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] bg-charcoal/95 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setActive(null)}
        >
          <img
            src={active}
            alt="Enlarged view"
            className="max-h-[88vh] max-w-full rounded-2xl border border-gold/30 shadow-2xl"
          />
        </div>
      )}
    </div>
  )
}
