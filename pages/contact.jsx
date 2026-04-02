// pages/contact.jsx
import Head from 'next/head'
import Layout from '../components/Layout'
import { useState } from 'react'

const INQUIRY_TYPES = [
  'PQC / Cybersecurity Consulting',
  'Robotics Repair & Servicing',
  'Autonomous Systems',
  'Research Collaboration',
  'Software Development',
  'Technology Consulting',
  'Careers / Internship',
  'Other',
]

export default function Contact() {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', org: '', inquiry: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ firstName: '', lastName: '', email: '', org: '', inquiry: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
    setTimeout(() => setStatus('idle'), 5000)
  }

  return (
    <Layout>
      <Head><title>Contact — Green Guava Tech Labs</title></Head>
      <div style={{ height: 72 }} />

      <div style={{ background: '#1a3d2b', padding: '80px 48px 100px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>

          {/* Left */}
          <div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: '#74c69d', letterSpacing: '0.14em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <span style={{ display: 'inline-block', width: 20, height: 1, background: '#74c69d' }} />
              Contact
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(36px,5vw,60px)', fontWeight: 300, letterSpacing: '-0.03em', color: '#fff', lineHeight: 1.05, marginBottom: 20 }}>
              Let's build something<br />
              <strong style={{ fontWeight: 600, color: '#74c69d' }}>remarkable</strong>
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: 'rgba(255,255,255,0.6)', maxWidth: 400, marginBottom: 48 }}>
              Whether you're a Fortune 100 seeking PQC migration guidance, a national laboratory exploring research collaboration, a university partner, or a client with a broken robot — we want to hear from you.
            </p>

            {/* Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {[
                ['Founder', 'Deepti Saini, DBA Candidate'],
                ['Website', 'greenguavatechlabs.com'],
                ['Company', 'Green Guava Inc.'],
                ['Engagements', 'Research Collaboration · Enterprise Consulting · Robotics Servicing · Internship Inquiries'],
                ['Incorporated', 'United States'],
              ].map(([label, value]) => (
                <div key={label}>
                  <div className="font-mono" style={{ fontSize: 10, color: '#74c69d', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 4 }}>{label}</div>
                  <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)' }}>{value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Form */}
          <div>
            <div className="font-mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 24 }}>Send a Message</div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {/* Name row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {[['firstName', 'First Name', 'Jane'], ['lastName', 'Last Name', 'Smith']].map(([name, label, ph]) => (
                  <div key={name} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <label className="font-mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</label>
                    <input name={name} value={form[name]} onChange={handleChange} placeholder={ph} required className="form-input" />
                  </div>
                ))}
              </div>

              {/* Email */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label className="font-mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Email</label>
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="jane@organization.com" required className="form-input" />
              </div>

              {/* Organization */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label className="font-mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Organization</label>
                <input name="org" value={form.org} onChange={handleChange} placeholder="Company / University / Lab" className="form-input" />
              </div>

              {/* Inquiry type */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label className="font-mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Inquiry Type</label>
                <select name="inquiry" value={form.inquiry} onChange={handleChange} className="form-select form-input">
                  <option value="">Select an area...</option>
                  {INQUIRY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              {/* Message */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label className="font-mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows={4} placeholder="Tell us about your project, challenge, or question..." required className="form-textarea" />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'sending'}
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 14, fontWeight: 500,
                  color: status === 'success' ? '#fff' : '#1a3d2b',
                  background: status === 'success' ? '#52b788' : status === 'error' ? '#e24b4a' : '#74c69d',
                  border: 'none', padding: '14px 32px', borderRadius: 4,
                  cursor: status === 'sending' ? 'wait' : 'pointer',
                  alignSelf: 'flex-start', marginTop: 8,
                  transition: 'background 0.2s',
                  opacity: status === 'sending' ? 0.7 : 1,
                }}
              >
                {status === 'idle' && 'Send Message'}
                {status === 'sending' && 'Sending...'}
                {status === 'success' && 'Message Sent ✓'}
                {status === 'error' && 'Error — Try Again'}
              </button>
            </form>
          </div>
        </div>
        <style>{`@media(max-width:900px){div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;gap:40px!important}div[style*="grid-template-columns: '1fr 1fr'"]{grid-template-columns:1fr!important}}`}</style>
      </div>
    </Layout>
  )
}
