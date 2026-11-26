'use client'

import { useI18n } from '@/lib/i18n'
import { useReveal } from '@/lib/useReveal'

function Stars() {
  return (
    <div className="flex gap-1 mb-6" aria-label="5 tähteä">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 fill-gold" viewBox="0 0 20 20" aria-hidden>
          <path d="M10 1l2.63 5.33L18.5 7.2l-4.25 4.14 1 5.86L10 14.27l-5.25 2.93 1-5.86L1.5 7.2l5.87-.87L10 1z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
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
          {t.testimonials.title}
        </p>

        <div className="grid md:grid-cols-3 gap-px bg-white/8">
          {t.testimonials.items.map((item, i) => (
            <div
              key={i}
              className="bg-blue p-8 md:p-10 flex flex-col"
              style={{
                transitionDelay: `${i * 100}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: 'opacity 0.7s var(--spring), transform 0.7s var(--spring)',
              }}
            >
              {/* Large decorative quote mark */}
              <div className="text-gold/30 font-serif text-[6rem] leading-none select-none -mb-6 -mt-4">
                &ldquo;
              </div>

              <Stars />

              <blockquote className="text-white/75 font-light leading-relaxed text-sm md:text-base flex-1 mb-8">
                {item.quote}
              </blockquote>

              <div className="border-t border-white/10 pt-5">
                <p className="text-white text-sm font-light">{item.author}</p>
                <p className="text-white/35 text-[10px] tracking-[0.2em] uppercase mt-0.5">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
