import { Link } from "react-router-dom"
import { UtensilsCrossed, ShoppingBag } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"

const ORDER_ONLINE_LINK =
  "https://www.google.com/searchviewer/42?cvd=CLw_EicKJeICIjIgEhkiF9LX29IPEQoNL2cvMTFzc3puN2xfeRgBOgMI8A0%3D&g2lbs=AEzIGDu9ZVyy6teij4jGOseiN2XURvAJj57-m1SSO3sl0lIwlELKaT3KsmS7lD5ro7AXQGlwEnDo&hl=en-IN&gl=in&fo_m=MfohQo559jFvMUOzJVpjPL1YMfZ3bInYwBDuMfaXTPp5KXh-&utm_source=tactile&gei=00JKaqvMH5uOseMPheOvkAs&ei=00JKaqvMH5uOseMPheOvkAs&fo_s=OA&opi=79508299&orderType=1&ebb=1&cs=0&foub=mcpp"

export default function Book() {
  return (
    <div className="min-h-screen bg-charcoal relative overflow-hidden pt-28 pb-20 px-5">
      <div className="absolute inset-0">
        <img
          src="/media/book.jpg"
          alt="Pink Verranda dining"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/85 to-charcoal" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <BlurFade inView direction="down">
          <p className="tracking-[0.4em] text-xs text-gold-light uppercase mb-4">
            Fresh · Vegetarian · Unforgettable
          </p>
          <h1 className="font-display text-4xl md:text-6xl text-ivory mb-6">
            Every Dish, A Little Bit Special
          </h1>
          <p className="text-ivory/70 text-sm md:text-base max-w-xl mx-auto leading-relaxed mb-2">
            From truffle-kissed mushroom cappuccino soup to hand-rolled sushi and wood-fired pizza —
            our kitchen turns pure vegetarian ingredients into fine-dining centerpieces, plated fresh
            and served fast.
          </p>
          <p className="text-ivory/50 text-xs md:text-sm">
            Jain and vegan preparations available on request.
          </p>
        </BlurFade>

        <BlurFade inView direction="up" delay={0.15}>
          <div className="mt-12 grid sm:grid-cols-2 gap-6 max-w-xl mx-auto">
            <Link
              to="/contact"
              className="group flex flex-col items-center gap-4 rounded-3xl border border-salmon/40 bg-charcoal/40 backdrop-blur-md px-8 py-10 hover:bg-salmon/10 transition-colors"
            >
              <span className="rounded-full border border-salmon/50 p-4 group-hover:scale-110 transition-transform">
                <UtensilsCrossed className="text-salmon" size={28} />
              </span>
              <span className="font-display text-2xl text-ivory">Dine In</span>
              <span className="text-xs text-ivory/55">
                Reserve your table at the bungalow
              </span>
            </Link>

            <a
              href={ORDER_ONLINE_LINK}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col items-center gap-4 rounded-3xl border border-gold/40 bg-charcoal/40 backdrop-blur-md px-8 py-10 hover:bg-gold/10 transition-colors"
            >
              <span className="rounded-full border border-gold/50 p-4 group-hover:scale-110 transition-transform">
                <ShoppingBag className="text-gold-light" size={28} />
              </span>
              <span className="font-display text-2xl text-ivory">Order Online</span>
              <span className="text-xs text-ivory/55">
                Have it delivered to your door
              </span>
            </a>
          </div>
        </BlurFade>
      </div>
    </div>
  )
}
