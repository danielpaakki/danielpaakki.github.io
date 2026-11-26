import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { name, phone, email, service, address, message } = body as Record<string, string>

  if (!name || !phone || !email || !address) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  // If SMTP not configured, log and return success (useful during local dev)
  if (!process.env.SMTP_HOST) {
    console.log('[quote] SMTP not configured. Request:', body)
    return NextResponse.json({ success: true })
  }

  const serviceLabel =
    service === 'exterior' ? 'Ulkomaalaus' :
    service === 'interior' ? 'Sisämaalaus' : service

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  try {
    await transporter.sendMail({
      from: `"Peittava.fi" <${process.env.SMTP_FROM ?? 'noreply@peittava.fi'}>`,
      to: 'info@peittava.fi',
      replyTo: email,
      subject: `Tarjouspyyntö – ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:580px;margin:0 auto;color:#0C0C0C">
          <h2 style="margin-bottom:24px">Uusi tarjouspyyntö</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;color:#888;width:130px">Nimi</td><td style="padding:8px 0">${name}</td></tr>
            <tr><td style="padding:8px 0;color:#888">Puhelin</td><td style="padding:8px 0">${phone}</td></tr>
            <tr><td style="padding:8px 0;color:#888">Sähköposti</td><td style="padding:8px 0">${email}</td></tr>
            <tr><td style="padding:8px 0;color:#888">Palvelu</td><td style="padding:8px 0">${serviceLabel}</td></tr>
            <tr><td style="padding:8px 0;color:#888">Osoite</td><td style="padding:8px 0">${address}</td></tr>
            <tr><td style="padding:8px 0;color:#888">Lisätiedot</td><td style="padding:8px 0">${message || '–'}</td></tr>
          </table>
        </div>
      `,
    })
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[quote] Failed to send email:', err)
    return NextResponse.json({ error: 'Email send failed' }, { status: 500 })
  }
}
