'use client'

import { useState, ChangeEvent, FormEvent } from 'react'
import { useI18n } from '@/lib/i18n'

type FormState = {
  name: string
  phone: string
  email: string
  service: string
  address: string
  message: string
}

const EMPTY: FormState = {
  name: '', phone: '', email: '', service: 'exterior', address: '', message: '',
}

export default function QuoteForm() {
  const { t } = useI18n()
  const [form, setForm] = useState<FormState>(EMPTY)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const set = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(res.ok ? 'success' : 'error')
      if (res.ok) setForm(EMPTY)
    } catch {
      setStatus('error')
    }
  }

  const field =
    'w-full border-b border-white/20 bg-transparent py-3.5 text-white placeholder-white/20 focus:outline-none focus:border-gold font-light text-sm transition-colors duration-300'
  const label = 'block text-[9px] tracking-[0.25em] uppercase text-white/40 mb-2.5'

  return (
    <section id="tarjous" className="py-24 md:py-32 bg-blue">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-[1fr_480px] gap-16 md:gap-24 items-start">
          {/* Left: heading */}
          <div className="md:sticky md:top-24">
            <p className="text-[9px] tracking-[0.3em] uppercase text-white/25 mb-6">
              {t.form.title}
            </p>
            <h2 className="font-serif text-white text-3xl md:text-5xl font-normal leading-tight mb-8">
              {t.form.heading}
            </h2>
            <div className="border-t border-white/10 pt-8 flex flex-col gap-4">
              <a href="tel:+358452039447" className="text-white/50 text-sm font-light hover:text-white transition-colors">
                Eevert — 045 203 9447
              </a>
              <a href="tel:+358452059441" className="text-white/50 text-sm font-light hover:text-white transition-colors">
                Daniel — 045 205 9441
              </a>
              <a href="mailto:info@peittava.fi" className="text-white/50 text-sm font-light hover:text-white transition-colors">
                info@peittava.fi
              </a>
            </div>
          </div>

          {/* Right: form */}
          <div>
            {status === 'success' ? (
              <div className="py-20">
                <p className="font-serif text-white text-2xl font-normal">{t.form.success}</p>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-10">
                <div className="grid md:grid-cols-2 gap-10">
                  <div>
                    <label className={label}>{t.form.name}</label>
                    <input name="name" value={form.name} onChange={set} required className={field} />
                  </div>
                  <div>
                    <label className={label}>{t.form.phone}</label>
                    <input name="phone" type="tel" value={form.phone} onChange={set} required className={field} />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  <div>
                    <label className={label}>{t.form.email}</label>
                    <input name="email" type="email" value={form.email} onChange={set} required className={field} />
                  </div>
                  <div>
                    <label className={label}>{t.form.service}</label>
                    <select name="service" value={form.service} onChange={set} className={`${field} [color-scheme:dark]`}>
                      {t.form.services.map(s => (
                        <option key={s.value} value={s.value}>{s.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className={label}>{t.form.address}</label>
                  <input name="address" value={form.address} onChange={set} required className={field} />
                </div>

                <div>
                  <label className={label}>{t.form.message}</label>
                  <textarea name="message" value={form.message} onChange={set} rows={4} className={`${field} resize-none`} />
                </div>

                {status === 'error' && (
                  <p className="text-red-400 text-sm font-light -mt-4">{t.form.error}</p>
                )}

                <div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="relative bg-gold text-white text-[9px] tracking-[0.25em] uppercase px-10 py-4 hover:bg-white hover:text-ink transition-colors duration-300 disabled:opacity-40 overflow-hidden"
                    style={{ transition: 'background-color 0.35s var(--spring), color 0.35s var(--spring)' }}
                  >
                    <span className={`transition-opacity duration-200 ${status === 'loading' ? 'opacity-0' : 'opacity-100'}`}>
                      {t.form.submit}
                    </span>
                    {status === 'loading' && (
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span className="w-5 h-px bg-white/60 animate-pulse" />
                      </span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
