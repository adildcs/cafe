import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Home, Images, UtensilsCrossed, Phone, CalendarHeart } from "lucide-react"
import { Dock, DockIcon } from "@/components/ui/dock"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { to: "/", label: "Overview", icon: Home },
  { to: "/gallery", label: "Gallery", icon: Images },
  { to: "/menu", label: "Menu", icon: UtensilsCrossed },
  { to: "/contact", label: "Contact", icon: Phone },
  { to: "/book", label: "Book", icon: CalendarHeart },
]

export default function Navbar() {
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 transition-all duration-500",
        scrolled ? "py-2" : "py-5"
      )}
      style={{
        background: scrolled
          ? "linear-gradient(to bottom, rgba(20,18,15,0.92), rgba(20,18,15,0.7))"
          : "linear-gradient(to bottom, rgba(20,18,15,0.55), transparent)",
        backdropFilter: scrolled ? "blur(10px)" : "none",
      }}
    >
      <Link to="/" className="flex flex-col leading-none group">
        <span className="font-display text-xl md:text-2xl tracking-[0.15em] text-gradient-gold">
          PINK VERRANDA
        </span>
        <span className="text-[9px] md:text-[10px] tracking-[0.35em] text-ivory/50 mt-0.5">
          MODERN DINING EXPERIENCE
        </span>
      </Link>

      <Dock
        iconSize={40}
        iconMagnification={52}
        iconDistance={100}
        className="border-gold/20 bg-charcoal/40 !h-[54px] hidden sm:flex"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = pathname === item.to
          return (
            <DockIcon key={item.to} className="relative">
              <Link
                to={item.to}
                className="flex flex-col items-center justify-center gap-0.5 w-full h-full"
                title={item.label}
              >
                <Icon
                  size={18}
                  className={cn(
                    "transition-colors",
                    active ? "text-salmon" : "text-ivory/70"
                  )}
                />
                {active && (
                  <span className="absolute -bottom-2 w-1 h-1 rounded-full bg-salmon" />
                )}
              </Link>
            </DockIcon>
          )
        })}
      </Dock>

      {/* Mobile nav */}
      <div className="flex sm:hidden gap-3">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const active = pathname === item.to
          return (
            <Link key={item.to} to={item.to}>
              <Icon
                size={20}
                className={active ? "text-salmon" : "text-ivory/70"}
              />
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
