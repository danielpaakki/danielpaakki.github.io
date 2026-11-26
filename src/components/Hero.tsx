'use client'

import HeroCanvas from './HeroCanvas'
import { useI18n } from '@/lib/i18n'

export default function Hero() {
  const { t } = useI18n()

  return (
    <section className="relative min-h-[100dvh] flex items-end overflow-hidden bg-blue">
      <HeroCanvas />

      {/* Subtle vignette for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue/70 via-transparent to-blue/20 z-[1]" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 pb-20 md:pb-28 w-full">
        <div className="max-w-4xl">
          <p className="text-gold/70 text-[10px] tracking-[0.4em] uppercase mb-10 animate-fade-in-up delay-100">
            Peittava Oy — Uusimaa, Finland
          </p>

          <h1 className="font-serif text-white font-normal tracking-tight leading-[1.0] text-[clamp(3rem,8vw,8rem)] mb-4 animate-fade-in-up delay-200">
            {t.hero.heading}
          </h1>
          <h1 className="font-serif text-white/20 font-normal tracking-tight leading-[1.0] text-[clamp(3rem,8vw,8rem)] mb-12 animate-fade-in-up delay-300">
            {t.hero.heading2}
          </h1>

          <p className="text-white/50 text-base md:text-lg font-light mb-14 max-w-xs leading-relaxed animate-fade-in-up delay-400">
            {t.hero.sub}
          </p>

          <div className="flex flex-wrap items-center gap-5 animate-fade-in-up delay-500">
            <a
              href="#tarjous"
              className="inline-block bg-gold text-white text-[9px] tracking-[0.25em] uppercase px-8 py-4 hover:bg-white hover:text-ink transition-all duration-300"
              style={{ transition: 'all 0.35s var(--spring)' }}
            >
              {t.hero.cta}
            </a>
            <a
              href="#palvelut"
              className="inline-flex items-center gap-3 text-white/35 text-[9px] tracking-[0.25em] uppercase hover:text-white/65 transition-colors duration-300"
            >
              {t.nav.services}
              <span className="w-6 h-px bg-current transition-all duration-300 group-hover:w-10" />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 z-10 hidden md:flex flex-col items-center gap-3">
        <span
          className="text-white/20 text-[9px] tracking-[0.25em] uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-white/15 to-transparent" />
      </div>
    </section>
  )
}
