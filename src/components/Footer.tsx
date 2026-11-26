'use client'

import { useI18n } from '@/lib/i18n'
import Logo from '@/components/Logo'

export default function Footer() {
  const { t } = useI18n()
  const year = new Date().getFullYear()

  return (
    <footer id="yhteystiedot" className="bg-ink text-white py-16 md:py-20">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-[2fr_1fr_1fr] gap-12 md:gap-8 mb-16">
          {/* Brand */}
          <div>
            <div className="mb-5">
              <Logo light={true} bgColor="#0A0A0A" />
            </div>
            <p className="text-white/40 text-sm font-light leading-relaxed max-w-xs mb-3">
              {t.footer.tagline}
            </p>
            <p className="text-white/25 text-xs font-light">
              {t.footer.area}
            </p>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-white/30 mb-5">
              {t.footer.contactTitle}
            </p>
            <div className="flex flex-col gap-2.5">
              <a href="mailto:info@peittava.fi" className="text-white/55 text-sm font-light hover:text-white transition-colors">
                info@peittava.fi
              </a>
              <a href="tel:+358452039447" className="text-white/55 text-sm font-light hover:text-white transition-colors">
                Eevert — 045 203 9447
              </a>
              <a href="tel:+358452059441" className="text-white/55 text-sm font-light hover:text-white transition-colors">
                Daniel — 045 205 9441
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-[10px] tracking-widest uppercase text-white/30 mb-5">
              {t.footer.socialTitle}
            </p>
            <div className="flex flex-col gap-2.5">
              <a
                href="https://www.instagram.com/peittava"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/55 text-sm font-light hover:text-white transition-colors"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/peittava"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/55 text-sm font-light hover:text-white transition-colors"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
            <p className="text-white/20 text-xs font-light">
              © {year} Peittava Oy
            </p>
            <p className="text-white/15 text-xs font-light">
              {t.footer.businessId}
            </p>
          </div>
          <a
            href="#tarjous"
            className="text-white/20 text-xs font-light hover:text-white/50 transition-colors tracking-widest uppercase"
          >
            {t.form.title} ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
