'use client'

import { useI18n } from '@/lib/i18n'
import { useReveal } from '@/lib/useReveal'

const ICONS = [
  <svg key="1" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>,
  <svg key="2" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>,
  <svg key="3" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
    <line x1="7" y1="7" x2="7.01" y2="7" />
  </svg>,
  <svg key="4" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>,
]

export default function WhyUs() {
  const { t } = useI18n()
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className={`py-24 md:py-32 bg-blue transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <p className="text-[9px] tracking-[0.3em] uppercase text-white/25 mb-16">
          {t.whyUs.title}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/8">
          {t.whyUs.items.map((item, i) => {
            const isWide = i === 0 || i === 3
            return (
              <div
                key={item.heading}
                className={`bg-blue ${isWide ? 'md:col-span-2' : 'md:col-span-1'} ${
                  isWide ? 'p-10 md:p-14' : 'p-8 md:p-10'
                } flex ${isWide ? 'flex-col md:flex-row md:items-end md:gap-12' : 'flex-col'} group hover:bg-white/5 transition-colors duration-300`}
                style={{
                  transitionDelay: `${i * 90}ms`,
                  opacity: visible ? 1 : 0,
                  transform: visible ? 'translateY(0)' : 'translateY(18px)',
                  transition: 'opacity 0.65s var(--spring), transform 0.65s var(--spring), background-color 0.3s',
                }}
              >
                <div className={`text-gold/70 group-hover:text-gold transition-colors duration-300 ${isWide ? 'mb-0 shrink-0' : 'mb-6'}`}>
                  {ICONS[i]}
                </div>
                <div>
                  <h3 className={`text-white font-serif font-normal tracking-tight mb-3 ${isWide ? 'text-xl md:text-2xl' : 'text-base'}`}>
                    {item.heading}
                  </h3>
                  <p className={`text-white/40 font-light leading-relaxed ${isWide ? 'text-base md:text-lg max-w-md' : 'text-sm'}`}>
                    {item.body}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
