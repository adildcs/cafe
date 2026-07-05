import { Phone, MapPin, Clock } from "lucide-react"
import { BlurFade } from "@/components/ui/blur-fade"

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  )
}

const MAPS_LINK = "https://maps.app.goo.gl/LhLM6MkTnCTyCdnb8"
const INSTAGRAM_LINK =
  "https://www.instagram.com/pinkverranda?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="

export default function Contact() {
  return (
    <div className="min-h-screen bg-charcoal pt-28 pb-16 px-5 md:px-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        <BlurFade inView direction="left">
          <div className="relative rounded-3xl overflow-hidden border border-gold/25 aspect-[4/5] md:aspect-[3/4]">
            <img
              src="/media/contact.jpg"
              alt="Pink Verranda interior"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="tracking-[0.35em] text-[10px] text-gold-light uppercase mb-1">
                Visit us
              </p>
              <h2 className="font-display text-3xl text-ivory">Pink Verranda</h2>
            </div>
          </div>
        </BlurFade>

        <BlurFade inView direction="right" delay={0.1}>
          <p className="tracking-[0.4em] text-xs text-gold-light uppercase mb-3">Get In Touch</p>
          <h1 className="font-display text-4xl md:text-5xl text-ivory mb-8">
            We'd Love To Host You
          </h1>

          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <span className="rounded-full border border-salmon/40 p-3 shrink-0">
                <MapPin className="text-salmon" size={20} />
              </span>
              <div>
                <p className="text-ivory font-medium">Address</p>
                <p className="text-ivory/65 text-sm mt-1 leading-relaxed">
                  140, Champa Building, Mangalwar Peth, Tilakwadi, Belagavi,
                  Karnataka 590006, India
                  <br />
                  <span className="text-ivory/45">Near Bank of Maharashtra</span>
                </p>
                <a
                  href={MAPS_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-2 text-xs text-gold-light underline underline-offset-4 hover:text-gold"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <span className="rounded-full border border-salmon/40 p-3 shrink-0">
                <Phone className="text-salmon" size={20} />
              </span>
              <div>
                <p className="text-ivory font-medium">Call Us</p>
                <a
                  href="tel:08313501044"
                  className="text-ivory/65 text-sm mt-1 hover:text-salmon transition-colors"
                >
                  0831 350 1044
                </a>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <span className="rounded-full border border-salmon/40 p-3 shrink-0">
                <Clock className="text-salmon" size={20} />
              </span>
              <div>
                <p className="text-ivory font-medium">Hours</p>
                <p className="text-ivory/65 text-sm mt-1">
                  Monday – Sunday, 11:30 AM – 11:00 PM
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <span className="rounded-full border border-salmon/40 p-3 shrink-0">
                <InstagramIcon className="text-salmon" width={20} height={20} />
              </span>
              <div>
                <p className="text-ivory font-medium">Instagram</p>
                <a
                  href={INSTAGRAM_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="text-ivory/65 text-sm mt-1 hover:text-salmon transition-colors inline-block"
                >
                  @pinkverranda
                </a>
              </div>
            </div>
          </div>
        </BlurFade>
      </div>

      <BlurFade inView direction="up" delay={0.15} className="max-w-6xl mx-auto mt-14">
        <div className="rounded-3xl overflow-hidden border border-gold/25 h-[360px]">
          <iframe
            title="Pink Verranda location"
            className="w-full h-full grayscale-[15%] contrast-[1.05]"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Pink+Verranda+Tilakwadi+Belagavi&output=embed"
          />
        </div>
      </BlurFade>
    </div>
  )
}
