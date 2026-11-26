'use client'

import { useI18n } from '@/lib/i18n'
import { useReveal } from '@/lib/useReveal'

export default function Process() {
  const { t } = useI18n()
  const { ref, visible } = useReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className={`py-24 md:py-32 bg-paper transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <p className="text-[9px] tracking-[0.3em] uppercase text-muted mb-16">
          {t.process.title}
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 relative">
          {/* Connecting line (desktop only) */}
          <div className="absolute top-[1.75rem] left-[1.75rem] right-[1.75rem] h-px bg-neutral-200 hidden lg:block" />

          {t.process.steps.map((step, i) => (
            <div
              key={step.num}
              className="relative flex flex-col pt-1 px-0 pb-8 lg:pb-0 lg:pr-10"
              style={{
                transitionDelay: `${i * 110}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(18px)',
                transition: 'opacity 0.65s var(--spring), transform 0.65s var(--spring)',
              }}
            >
              {/* Gold circle with number */}
              <div className="flex items-center justify-center w-14 h-14 rounded-full border-2 border-gold bg-paper text-gold font-serif text-lg font-normal mb-8 relative z-10 shrink-0">
                {i + 1}
              </div>

              <h3 className="text-ink text-base font-serif font-normal tracking-tight mb-3">
                {step.heading}
              </h3>
              <p className="text-muted text-sm font-light leading-relaxed">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
