'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export type Lang = 'fi' | 'en'

export const translations = {
  fi: {
    nav: {
      services: 'Palvelut',
      about: 'Meistä',
      contact: 'Yhteystiedot',
    },
    hero: {
      heading: 'Ammattimainen maalaus.',
      heading2: 'Siisti tulos.',
      sub: 'Uusimaan luotettava maalauspartnerit — ulko- ja sisämaalaus.',
      cta: 'Pyydä ilmainen tarjouskäynti',
    },
    services: {
      title: 'Palvelumme',
      items: [
        {
          num: '01',
          name: 'Yksityisille',
          desc: 'Ammattimainen ulko- ja sisämaalaus koteihin ja sijoitusasuntoihin. Huolellinen esikäsittely ja laadukkaat materiaalit — työ tehdään siististi ja aikataulussa, häiriöt minimoiden.',
        },
        {
          num: '02',
          name: 'Yrityksille',
          desc: 'Maalauspalvelut taloyhtiöille, toimitiloille ja yrityskiinteistöille. Sovimme aikataulut liiketoimintasi ehdoilla ja toteutamme työn luotettavasti alusta loppuun.',
        },
      ],
    },
    gallery: {
      title: 'Työmme',
      sub: 'Esimerkkejä kohteistamme Uudellamaalla',
      cta: 'Lisää töitä @peittava',
    },
    whyUs: {
      title: 'Miksi Peittava',
      items: [
        {
          heading: 'Ammattitaito',
          body: 'Vuosien kokemus maalaustyöstä — teemme sen oikein ensimmäisellä kerralla.',
        },
        {
          heading: 'Siisti työ',
          body: 'Suojaamme pinnat huolellisesti ja siivomme jälkemme. Koti jää paremmassa kunnossa.',
        },
        {
          heading: 'Reilu hinta',
          body: 'Selkeä kirjallinen tarjous ilman piilokustannuksia. Tiedät hinnan ennen töiden aloitusta.',
        },
        {
          heading: 'Sovittu aikataulu',
          body: 'Pysymme sovitussa aikataulussa. Työ etenee kuten lupasimme.',
        },
      ],
    },
    process: {
      title: 'Miten se toimii',
      steps: [
        {
          num: '01',
          heading: 'Yhteydenotto',
          body: 'Täytä lomake tai soita suoraan. Vastaamme yhteydenottoihin nopeasti.',
        },
        {
          num: '02',
          heading: 'Tarjouskäynti',
          body: 'Käymme ilmaiseksi paikan päällä arvioimassa kohteen laajuuden.',
        },
        {
          num: '03',
          heading: 'Selkeä tarjous',
          body: 'Saat kirjallisen tarjouksen. Hinta on selvillä ennen kuin mikään alkaa.',
        },
        {
          num: '04',
          heading: 'Siisti tulos',
          body: 'Toteutamme työn ammattitaidolla, sovitusti ja aikataulussa.',
        },
      ],
    },
    testimonials: {
      title: 'Asiakkaiden sanoin',
      items: [
        {
          quote: 'Ulkomaalaus tehtiin täsmälleen sovitusti ja tulos on upea. Työ oli siisti alusta loppuun. Suosittelen lämpimästi.',
          author: 'Mari K.',
          location: 'Espoo',
        },
        {
          quote: 'Nopeaa, siistiä ja ammattimaista. Kommunikaatio pelasi hienosti koko projektin ajan. Hinta oli erittäin kilpailukykyinen.',
          author: 'Jukka L.',
          location: 'Helsinki',
        },
        {
          quote: 'Talon julkisivu näyttää täysin uudelta. Peittava hoiti kaiken suojaukset itse — ei tarvinnut murehtia mistään.',
          author: 'Sanna R.',
          location: 'Vantaa',
        },
      ],
    },
    about: {
      title: 'Meistä',
      lead: 'Peittava Oy on kahden nuoren ammattilaisen perustama maalaustoimisto Uudellamaalla. Panostamme laatuun, siisteyteen ja asiakaspalveluun.',
      body: 'Jokaiseen kohteeseen suhtaudumme yhtä huolellisesti — oli kyse sitten pienestä sisärempasta tai ison talon ulkopintakäsittelystä.',
      founders: 'Eevert Lähteenmäki & Daniel Paakki',
      stats: [
        { value: '5+', label: 'Vuotta kokemusta' },
        { value: '0 €', label: 'Tarjouskäynti' },
        { value: '100%', label: 'Tyytyväisyys' },
      ],
    },
    form: {
      title: 'Pyydä tarjous',
      heading: 'Aloitetaan yhdessä',
      name: 'Nimi',
      phone: 'Puhelin',
      email: 'Sähköposti',
      service: 'Palvelu',
      services: [
        { value: 'exterior', label: 'Ulkomaalaus' },
        { value: 'interior', label: 'Sisämaalaus' },
      ],
      address: 'Kohteen osoite',
      message: 'Lisätiedot (valinnainen)',
      submit: 'Lähetä tarjouspyyntö',
      success: 'Kiitos! Palaamme sinulle pian.',
      error: 'Jokin meni pieleen. Yritä uudelleen tai soita meille.',
    },
    footer: {
      tagline: 'Ammattimainen maalaus Uudellamaalla.',
      area: 'Palvelemme koko Uusimaata.',
      contactTitle: 'Yhteystiedot',
      socialTitle: 'Sosiaalinen media',
      businessId: 'Y-tunnus: 3519850-4',
    },
  },
  en: {
    nav: {
      services: 'Services',
      about: 'About',
      contact: 'Contact',
    },
    hero: {
      heading: 'Professional painting.',
      heading2: 'Clean results.',
      sub: 'Your reliable painting partner in Uusimaa — exterior and interior.',
      cta: 'Request a free quote',
    },
    services: {
      title: 'Our Services',
      items: [
        {
          num: '01',
          name: 'For Homeowners',
          desc: 'Professional interior and exterior painting for homes and investment apartments. Thorough preparation and quality materials — clean work, on schedule, with minimal disruption.',
        },
        {
          num: '02',
          name: 'For Businesses',
          desc: 'Painting services for housing companies, offices, and commercial properties. We schedule around your business and deliver reliably from start to finish.',
        },
      ],
    },
    gallery: {
      title: 'Our Work',
      sub: 'Projects across Uusimaa',
      cta: 'More at @peittava',
    },
    whyUs: {
      title: 'Why Peittava',
      items: [
        {
          heading: 'Expert craft',
          body: 'Years of hands-on painting experience — we get it right the first time.',
        },
        {
          heading: 'Clean execution',
          body: 'We protect every surface and leave your home cleaner than we found it.',
        },
        {
          heading: 'Honest pricing',
          body: 'A clear written quote with no hidden costs. You know the price before work starts.',
        },
        {
          heading: 'On schedule',
          body: 'We keep our commitments. No delays, no excuses — work proceeds as agreed.',
        },
      ],
    },
    process: {
      title: 'How it works',
      steps: [
        {
          num: '01',
          heading: 'Get in touch',
          body: 'Fill in the form or call directly. We respond quickly.',
        },
        {
          num: '02',
          heading: 'Free site visit',
          body: 'We visit your property free of charge to assess the scope of work.',
        },
        {
          num: '03',
          heading: 'Clear quote',
          body: 'You receive a written quote before anything starts.',
        },
        {
          num: '04',
          heading: 'Professional result',
          body: 'We deliver quality work, on time and without fuss.',
        },
      ],
    },
    testimonials: {
      title: 'What Clients Say',
      items: [
        {
          quote: 'The exterior was done exactly as agreed — beautiful result and spotlessly clean work throughout. Highly recommended.',
          author: 'Mari K.',
          location: 'Espoo',
        },
        {
          quote: 'Fast, tidy, and professional. Communication was excellent throughout the whole project. Very competitive pricing too.',
          author: 'Jukka L.',
          location: 'Helsinki',
        },
        {
          quote: "Our house facade looks brand new. Peittava handled all the protection themselves — we didn't need to worry about a thing.",
          author: 'Sanna R.',
          location: 'Vantaa',
        },
      ],
    },
    about: {
      title: 'About Us',
      lead: 'Peittava Oy is a painting company founded by two young professionals in Uusimaa, Finland, committed to quality, cleanliness, and outstanding customer service.',
      body: "We bring the same care and attention to every project — whether it's a small interior repaint or a full exterior treatment of a large house.",
      founders: 'Eevert Lähteenmäki & Daniel Paakki',
      stats: [
        { value: '5+', label: 'Years of experience' },
        { value: '€0', label: 'Site visit' },
        { value: '100%', label: 'Satisfaction' },
      ],
    },
    form: {
      title: 'Request a Quote',
      heading: "Let's get started",
      name: 'Name',
      phone: 'Phone',
      email: 'Email',
      service: 'Service',
      services: [
        { value: 'exterior', label: 'Exterior painting' },
        { value: 'interior', label: 'Interior painting' },
      ],
      address: 'Property address',
      message: 'Additional notes (optional)',
      submit: 'Send quote request',
      success: "Thank you! We'll be in touch shortly.",
      error: 'Something went wrong. Please try again or call us.',
    },
    footer: {
      tagline: 'Professional painting in Uusimaa.',
      area: 'Serving all of Uusimaa.',
      contactTitle: 'Contact',
      socialTitle: 'Social',
      businessId: 'Business ID: 3519850-4',
    },
  },
}

export type T = typeof translations.fi

const Ctx = createContext<{
  lang: Lang
  setLang: (l: Lang) => void
  t: T
}>({
  lang: 'fi',
  setLang: () => {},
  t: translations.fi,
})

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('fi')
  return (
    <Ctx.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </Ctx.Provider>
  )
}

export const useI18n = () => useContext(Ctx)
