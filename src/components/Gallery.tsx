'use client'

import { useI18n } from '@/lib/i18n'
import { useReveal } from '@/lib/useReveal'

const ITEMS = [
  { gradient: 'from-slate-800 via-blue-950 to-indigo-900', type: 'ext', loc: 'Omakotitalo, Espoo' },
  { gradient: 'from-stone-100 via-amber-50 to-neutral-100', type: 'int', loc: 'Asunto, Helsinki' },
  { gradient: 'from-blue-950 via-slate-900 to-slate-800',   type: 'ext', loc: 'Rivitalo, Vantaa',      tall: true },
  { gradient: 'from-zinc-50 via-stone-100 to-amber-50',     type: 'int', loc: 'Toimisto, Kirkkonummi', tall: true },
  { gradient: 'from-slate-900 via-blue-900 to-indigo-950',  type: 'ext', loc: 'Omakotitalo, Kerava' },
  { gradient: 'from-amber-50 via-orange-50 to-stone-100',   type: 'int', loc: 'Asunto, Järvenpää' },
]

export default function Gallery() {
  const { t } = useI18n()
  const { ref, visible } = useReveal<HTMLElement>()
  const isDark = (g: string) => g.includes('slate') || g.includes('blue') || g.includes('indigo')

  return (
    <section
      ref={ref}
      className={`py-24 md:py-32 bg-warm transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
          <div>
            <p className="text-[9px] tracking-[0.3em] uppercase text-muted mb-3">
              {t.gallery.title}
            </p>
            <p className="text-ink text-xl md:text-2xl font-serif font-normal max-w-sm leading-snug">
              {t.gallery.sub}
            </p>
          </div>
          <a
            href="https://www.instagram.com/peittava"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-[9px] tracking-[0.25em] uppercase text-gold hover:opacity-70 transition-opacity duration-300 self-start md:self-auto"
          >
            {t.gallery.cta}
            <span className="w-6 h-px bg-current" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {ITEMS.map((item, i) => (
            <div
              key={i}
              className="group relative overflow-hidden"
              style={{
                transitionDelay: `${i * 80}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.65s var(--spring), transform 0.65s var(--spring)',
                aspectRatio: item.tall ? '3/4' : '4/3',
              }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${item.gradient} transition-transform duration-700 group-hover:scale-105`}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-blue/0 group-hover:bg-blue/40 transition-colors duration-500" />

              {/* Label */}
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5 bg-gradient-to-t from-black/50 to-transparent translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <p className={`text-[9px] tracking-[0.2em] uppercase mb-1 ${isDark(item.gradient) ? 'text-gold/80' : 'text-gold'}`}>
                  {item.type === 'ext' ? t.services.items[0].name : t.services.items[1].name}
                </p>
                <p className="text-white/80 text-xs font-light">{item.loc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
