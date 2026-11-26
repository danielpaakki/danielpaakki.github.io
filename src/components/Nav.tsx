'use client'

import { useState, useEffect } from 'react'
import { useI18n } from '@/lib/i18n'
import Logo from '@/components/Logo'

export default function Nav() {
  const { lang, setLang, t } = useI18n()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)

  const linkCls = `text-[9px] tracking-[0.25em] uppercase transition-opacity duration-300 hover:opacity-40 ${
    scrolled ? 'text-ink' : 'text-white'
  }`

  const barCls = `block w-5 h-px transition-all duration-300 ${
    scrolled ? 'bg-ink' : 'bg-white'
  }`

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-paper/96 backdrop-blur-sm shadow-[0_1px_0_rgba(0,0,0,0.06)]' : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <a href="#" onClick={close} aria-label="Peittava">
            <Logo light={!scrolled} bgColor={scrolled ? 'white' : '#0F1E52'} />
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#palvelut" className={linkCls}>{t.nav.services}</a>
            <a href="#meista" className={linkCls}>{t.nav.about}</a>
            <a href="#yhteystiedot" className={linkCls}>{t.nav.contact}</a>

            <button
              onClick={() => setLang(lang === 'fi' ? 'en' : 'fi')}
              className={`${linkCls} opacity-40 hover:opacity-80`}
            >
              {lang === 'fi' ? 'EN' : 'FI'}
            </button>

            <a
              href="#tarjous"
              className={`text-[9px] tracking-[0.25em] uppercase px-5 py-2.5 transition-all duration-300 ${
                scrolled
                  ? 'bg-gold text-white hover:bg-ink'
                  : 'border border-white/60 text-white hover:bg-white hover:text-ink'
              }`}
              style={{ transition: 'all 0.3s var(--spring)' }}
            >
              {t.hero.cta}
            </a>
          </div>

          <button
            className="md:hidden flex flex-col gap-[5px] p-2 -mr-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`${barCls} ${menuOpen ? 'rotate-45 translate-y-[6px]' : ''}`} />
            <span className={`${barCls} ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`${barCls} ${menuOpen ? '-rotate-45 -translate-y-[6px]' : ''}`} />
          </button>
        </div>
      </nav>

      <div
        className={`fixed inset-0 z-40 bg-blue flex flex-col justify-center px-8 transition-opacity duration-400 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-8">
          <a href="#" onClick={close} className="mb-10">
            <Logo light={true} bgColor="#0F1E52" />
          </a>

          {[
            { href: '#palvelut', label: t.nav.services },
            { href: '#meista',   label: t.nav.about },
            { href: '#yhteystiedot', label: t.nav.contact },
          ].map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={close}
              className="font-serif text-white text-4xl font-normal tracking-wide hover:text-gold transition-colors duration-300"
            >
              {label}
            </a>
          ))}

          <div className="pt-8 border-t border-white/10 flex flex-col gap-5">
            <button
              onClick={() => { setLang(lang === 'fi' ? 'en' : 'fi'); close() }}
              className="text-white/35 text-[9px] tracking-[0.25em] uppercase text-left"
            >
              {lang === 'fi' ? 'In English' : 'Suomeksi'}
            </button>

            <a
              href="#tarjous"
              onClick={close}
              className="bg-gold text-white text-[9px] tracking-[0.25em] uppercase px-6 py-4 text-center hover:bg-white hover:text-ink transition-all duration-300"
            >
              {t.hero.cta}
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
