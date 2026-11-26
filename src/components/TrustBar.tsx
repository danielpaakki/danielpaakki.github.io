'use client'

import { useI18n } from '@/lib/i18n'

export default function TrustBar() {
  const { t } = useI18n()

  const items = [
    { value: '5+', label: t.about.stats[0].label },
    { value: '100%', label: t.about.stats[2].label },
    { value: '0 €', label: t.about.stats[1].label },
    { value: 'Uusimaa', label: t.footer.area },
  ]

  return (
    <div className="bg-ink py-5 overflow-x-auto">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex items-center divide-x divide-white/10 min-w-max md:min-w-0">
          {items.map((item, i) => (
            <div key={i} className="flex items-baseline gap-2.5 px-8 first:pl-0 last:pr-0 flex-shrink-0">
              <span className="text-gold text-lg font-light tracking-tight">{item.value}</span>
              <span className="text-white/35 text-[9px] tracking-[0.2em] uppercase whitespace-nowrap">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
