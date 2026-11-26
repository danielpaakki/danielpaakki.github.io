'use client'

import { useI18n } from '@/lib/i18n'
import { useReveal } from '@/lib/useReveal'

export default function About() {
  const { t } = useI18n()
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      id="meista"
      ref={ref}
      className={`py-24 md:py-32 bg-warm transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-[180px_1fr] gap-12 md:gap-28 items-start">
          <div className="pt-1">
            <p className="text-[9px] tracking-[0.3em] uppercase text-muted">
              {t.about.title}
            </p>
          </div>

          <div>
            <p className="font-serif text-ink text-2xl md:text-[2rem] font-normal leading-[1.45] mb-6 max-w-2xl">
              {t.about.lead}
            </p>
            <p className="text-muted leading-relaxed font-light max-w-xl mb-4">
              {t.about.body}
            </p>
            <p className="text-[10px] tracking-[0.2em] uppercase text-muted/60 mt-6">
              — {t.about.founders}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 border-t border-neutral-300 mt-14 pt-10">
              {t.about.stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`${i < t.about.stats.length - 1 ? 'border-r border-neutral-300 pr-8' : ''} ${i > 0 ? 'pl-8' : ''}`}
                  style={{
                    transitionDelay: `${i * 80}ms`,
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(12px)',
                    transition: 'opacity 0.6s var(--spring), transform 0.6s var(--spring)',
                  }}
                >
                  <p className="font-serif text-[2.75rem] md:text-[3.5rem] font-normal text-gold mb-2 leading-none tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-[9px] tracking-[0.25em] uppercase text-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
