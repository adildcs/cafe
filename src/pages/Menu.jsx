import { BlurFade } from "@/components/ui/blur-fade"
import { menuGroups } from "@/data/menu"

function CategoryBlock({ category, delay = 0 }) {
  return (
    <BlurFade inView direction="up" delay={delay} className="w-full max-w-2xl mx-auto">
      <div className="mb-14">
        <div className="flex items-center gap-4 mb-5">
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
          <h3 className="font-display text-2xl md:text-3xl text-salmon whitespace-nowrap">
            {category.name}
          </h3>
          <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-2 text-ivory/85">
          {category.items.map((item) => (
            <li
              key={item}
              className="flex items-center justify-between border-b border-ivory/10 py-2 text-sm md:text-base"
            >
              <span>{item}</span>
              <span className="text-gold-light/40">·</span>
            </li>
          ))}
        </ul>
      </div>
    </BlurFade>
  )
}

function GroupSection({ group, isFirst }) {
  return (
    <section className="relative">
      {group.image && (
        <div className="relative h-[70vh] md:h-[85vh] w-full overflow-hidden">
          <img
            src={group.image}
            alt="Pink Verranda dish"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/10 to-charcoal" />
          {isFirst && (
            <div className="absolute top-28 left-6 md:left-12 z-10">
              <p className="tracking-[0.4em] text-xs text-gold-light uppercase mb-2">
                Pink Verranda
              </p>
              <h1 className="font-display text-5xl md:text-7xl text-ivory">MENU</h1>
            </div>
          )}
        </div>
      )}
      <div className={group.image ? "pt-16 pb-4 px-6" : "pt-10 pb-4 px-6"}>
        {group.categories.map((cat, i) => (
          <CategoryBlock category={cat} key={cat.name} delay={i * 0.08} />
        ))}
      </div>
    </section>
  )
}

export default function Menu() {
  return (
    <div className="bg-charcoal min-h-screen">
      {menuGroups.map((group, i) => (
        <GroupSection group={group} key={i} isFirst={i === 0} />
      ))}

      <div className="text-center pb-24 pt-4">
        <p className="text-ivory/50 text-sm tracking-widest uppercase mb-2">
          Full Jain &amp; Vegan customization available on request
        </p>
        <p className="text-gold-light/70 text-xs">— End of Menu —</p>
      </div>
    </div>
  )
}
