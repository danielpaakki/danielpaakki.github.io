'use client'

import { useI18n } from '@/lib/i18n'
import { useReveal } from '@/lib/useReveal'

const GRADIENTS = [
  'from-slate-800 via-blue-950 to-indigo-950',
  'from-stone-200 via-amber-50 to-neutral-100',
]

const TEXT_DARK = [true, false]

export default function Services() {
  const { t } = useI18n()
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="palvelut"
      ref={ref}
      className={`py-24 md:py-32 bg-paper transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <p className="text-[9px] tracking-[0.3em] uppercase text-muted mb-16">
          {t.services.title}
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {t.services.items.map((item, i) => (
            <div
              key={item.num}
              className="group flex flex-col overflow-hidden"
              style={{
                transitionDelay: `${i * 120}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(24px)',
                transition: 'opacity 0.8s var(--spring), transform 0.8s var(--spring)',
              }}
            >
              {/* Gradient "photo" */}
              <div
                className={`relative h-56 md:h-72 bg-gradient-to-br ${GRADIENTS[i]} overflow-hidden transition-transform duration-700 group-hover:scale-[1.02]`}
              >
                <span
                  className={`absolute top-6 left-7 text-[4.5rem] font-light leading-none select-none ${
                    TEXT_DARK[i] ? 'text-white/10' : 'text-black/10'
                  }`}
                >
                  {item.num}
                </span>
                {/* Paint-stroke accent line */}
                <svg className="absolute bottom-0 left-0 w-full" height="60" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden>
                  <path
                    d="M0 40 Q80 20 160 38 Q240 56 320 32 Q370 18 400 35 L400 60 L0 60 Z"
                    fill={TEXT_DARK[i] ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)'}
                  />
                </svg>
              </div>

              {/* Content */}
              <div className="border border-t-0 border-neutral-200 p-8 md:p-10 flex flex-col flex-1 group-hover:border-gold/30 transition-colors duration-300">
                <h2 className="text-2xl md:text-3xl font-serif font-normal text-ink tracking-tight mb-4">
                  {item.name}
                </h2>
                <p className="text-muted leading-relaxed font-light text-sm md:text-base flex-1 mb-8">
                  {item.desc}
                </p>
                <a
                  href="#tarjous"
                  className="inline-flex items-center gap-3 text-[9px] tracking-[0.25em] uppercase text-gold hover:opacity-70 transition-opacity duration-300 self-start"
                >
                  {t.hero.cta}
                  <span className="block w-6 h-px bg-current transition-all duration-300 group-hover:w-10" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
