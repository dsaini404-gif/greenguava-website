// pages/api/contact.js
// Node.js API Route — handles contact form submissions
// To enable email delivery: set CONTACT_EMAIL and SMTP_* env vars in .env.local

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { firstName, lastName, email, org, inquiry, message } = req.body

  // Basic validation
  if (!firstName || !lastName || !email || !message) {
    return res.status(400).json({ error: 'Required fields missing' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email address' })
  }

  // ── Option A: Log to console (always works, no config needed) ──
  console.log('📬 New contact form submission:', {
    name: `${firstName} ${lastName}`,
    email,
    org: org || 'Not provided',
    inquiry: inquiry || 'Not specified',
    message,
    timestamp: new Date().toISOString(),
  })

  // ── Option B: Send via nodemailer (requires .env.local config) ──
  // Uncomment this block and configure .env.local to enable email delivery
  /*
  if (process.env.SMTP_HOST) {
    try {
      const nodemailer = require('nodemailer')
      const transporter = nodemailer.createTransporter({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587'),
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })

      await transporter.sendMail({
        from: `"Green Guava Tech Labs Website" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_EMAIL || 'deepti@greenguavatechlabs.com',
        replyTo: email,
        subject: `[GGTL] New Inquiry: ${inquiry || 'General'} from ${firstName} ${lastName}`,
        html: `
          <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #0f0f0e;">
            <div style="background: #1a3d2b; padding: 24px 32px;">
              <h2 style="color: #74c69d; font-family: Georgia, serif; font-weight: 300; margin: 0;">New Contact Form Submission</h2>
              <p style="color: rgba(255,255,255,0.6); font-size: 12px; margin: 8px 0 0; font-family: monospace; letter-spacing: 0.08em;">GREEN GUAVA TECH LABS</p>
            </div>
            <div style="padding: 32px; border: 1px solid #e0dfd9; border-top: none;">
              <table style="width: 100%; font-size: 14px; line-height: 1.7; border-collapse: collapse;">
                <tr><td style="color: #6b6b68; padding: 8px 0; width: 120px; vertical-align: top;">Name</td><td style="color: #0f0f0e; font-weight: 500;">${firstName} ${lastName}</td></tr>
                <tr><td style="color: #6b6b68; padding: 8px 0; vertical-align: top;">Email</td><td style="color: #2d6a4f;">${email}</td></tr>
                <tr><td style="color: #6b6b68; padding: 8px 0; vertical-align: top;">Organization</td><td style="color: #0f0f0e;">${org || '—'}</td></tr>
                <tr><td style="color: #6b6b68; padding: 8px 0; vertical-align: top;">Inquiry Type</td><td style="color: #0f0f0e;">${inquiry || '—'}</td></tr>
                <tr><td style="color: #6b6b68; padding: 8px 0; vertical-align: top;">Message</td><td style="color: #0f0f0e; white-space: pre-wrap;">${message}</td></tr>
              </table>
            </div>
            <div style="padding: 16px 32px; background: #f7f7f5; border: 1px solid #e0dfd9; border-top: none; font-size: 12px; color: #9e9e9b; font-family: monospace;">
              Submitted: ${new Date().toUTCString()} · greenguavatechlabs.com
            </div>
          </div>
        `,
      })
    } catch (emailError) {
      console.error('Email delivery failed:', emailError)
      // Still return success — form data was captured in logs
    }
  }
  */

  // ── Option C: Forward to a webhook (Slack, Discord, Zapier, etc.) ──
  // if (process.env.WEBHOOK_URL) {
  //   await fetch(process.env.WEBHOOK_URL, {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ text: `New inquiry from ${firstName} ${lastName} (${email}): ${message}` }),
  //   })
  // }

  return res.status(200).json({ success: true, message: 'Message received. We will be in touch shortly.' })
}
