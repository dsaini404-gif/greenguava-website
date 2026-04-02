// pages/index.jsx
import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'

const STRIP_ITEMS = [
  'Post-Quantum Cryptography', 'Robotics Repair & Servicing',
  'Autonomous Systems', 'Robot Manufacturing', 'Cybersecurity Consulting',
  'Research & Development', 'Software Development', 'Technology Consulting',
]

const SERVICES_PREVIEW = [
  { num: '01', title: 'PQC / Post-Quantum Cryptography', body: 'CRYSTALS-Kyber, Dilithium, FALCON. Drop-in RSA replacement. NIST SP 800-208 compliance.' },
  { num: '02', title: 'Robotics Repair & Servicing', body: 'Full-spectrum diagnostics, repair, and maintenance for industrial, collaborative, and consumer robots.' },
  { num: '03', title: 'Autonomous Systems & Vehicles', body: 'Integration, repair, and security hardening of autonomous vehicles, drones, and intelligent devices.' },
  { num: '04', title: 'Cybersecurity Consulting', body: 'Enterprise quantum vulnerability assessments, PQC migration roadmaps, and CNSA 2.0 advisory.' },
]

const PILLARS = [
  { title: 'Quantum-Resistant Security', body: 'NIST-compliant PQC protecting critical infrastructure from tomorrow\'s quantum threats.', icon: 'shield' },
  { title: 'Robotics & Autonomy', body: 'Repair, integration, and future manufacturing of autonomous robots and intelligent systems.', icon: 'cpu' },
  { title: 'Research-Driven', body: 'Grounded in active academic research — publishing, collaborating, advancing the frontier.', icon: 'wave' },
  { title: 'Software & Consulting', body: 'End-to-end technology consulting and custom software for enterprise clients.', icon: 'monitor' },
]

function PillarIcon({ type }) {
  if (type === 'shield') return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a3d2b" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
  if (type === 'cpu') return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a3d2b" strokeWidth="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12"/></svg>
  if (type === 'wave') return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a3d2b" strokeWidth="1.5"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a3d2b" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
}

export default function Home() {
  return (
    <Layout>
      <Head><title>Green Guava Tech Labs — Quantum-Secure. Robotics-Ready. Future-Built.</title></Head>

      {/* ── HERO ── */}
      <section style={{ paddingTop: 72, minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr', position: 'relative', overflow: 'hidden' }}>
        <div className="grid-bg" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

        {/* Left */}
        <div style={{ padding: '80px 64px 80px 48px', position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div className="eyebrow">Quantum · Robotics · Autonomy</div>
          <h1 className="font-display" style={{ fontSize: 'clamp(48px, 6vw, 80px)', fontWeight: 300, lineHeight: 1.05, letterSpacing: '-0.03em', color: '#0f0f0e', marginBottom: 8 }}>
            The Future of<br />
            <strong style={{ fontWeight: 600, color: '#1a3d2b' }}>Secure Intelligence</strong>
          </h1>
          <div className="font-mono" style={{ fontSize: 13, color: '#6b6b68', letterSpacing: '0.06em', marginTop: 28, marginBottom: 48, lineHeight: 2 }}>
            <span>Quantum-Secure</span>
            <span style={{ color: '#52b788', fontSize: 16, margin: '0 6px' }}>·</span>
            <span>Robotics-Ready</span>
            <span style={{ color: '#52b788', fontSize: 16, margin: '0 6px' }}>·</span>
            <span>Future-Built</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
            <Link href="/services" className="btn-primary">Explore Services</Link>
            <Link href="/research" className="btn-ghost">View Research</Link>
          </div>
        </div>

        {/* Right — animated rings */}
        <div style={{ background: '#f7f7f5', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', minHeight: 560 }}>
          <div style={{ position: 'relative', width: 340, height: 340 }}>
            {/* Rings */}
            {[
              { inset: 0, color: '#d8f3dc', anim: 'spin 40s linear infinite' },
              { inset: 30, color: '#74c69d', anim: 'spin 28s linear infinite reverse', opacity: 0.5 },
              { inset: 70, color: '#52b788', anim: 'spin 18s linear infinite', opacity: 0.3 },
            ].map((r, i) => (
              <div key={i} style={{
                position: 'absolute', top: r.inset, bottom: r.inset, left: r.inset, right: r.inset,
                borderRadius: '50%', border: `1px solid ${r.color}`,
                animation: r.anim, opacity: r.opacity || 1,
              }}>
                <div style={{ position: 'absolute', width: 8, height: 8, background: '#52b788', borderRadius: '50%', top: -4, left: '50%', transform: 'translateX(-50%)' }} />
              </div>
            ))}
            {/* Center box */}
            <div style={{ position: 'absolute', inset: 110, background: '#fff', border: '1px solid #e0dfd9', borderRadius: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <span className="font-mono" style={{ fontSize: 9, color: '#9e9e9b', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Est.</span>
              <span className="font-display" style={{ fontSize: 28, fontWeight: 600, color: '#1a3d2b', lineHeight: 1 }}>2025</span>
              <span className="font-mono" style={{ fontSize: 9, color: '#9e9e9b', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Green Guava</span>
            </div>
          </div>

          {/* Stats */}
          <div style={{ position: 'absolute', bottom: 48, left: 48, right: 48, display: 'flex', gap: 48 }}>
            {[['6', 'Research Proposals'], ['8', 'Service Domains'], ['∞', 'Autonomous Ambition']].map(([num, label]) => (
              <div key={label}>
                <div className="font-display" style={{ fontSize: 32, fontWeight: 600, color: '#1a3d2b', lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: 12, color: '#6b6b68', marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <style>{`@media(max-width:900px){section[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important}}`}</style>
      </section>

      {/* ── STRIP ── */}
      <div style={{ background: '#1a3d2b', padding: '18px 0', overflow: 'hidden' }}>
        <div className="animate-scroll-strip" style={{ display: 'flex', gap: 64, whiteSpace: 'nowrap', width: 'max-content' }}>
          {[...STRIP_ITEMS, ...STRIP_ITEMS].map((item, i) => (
            <span key={i} className="font-mono" style={{ fontSize: 12, color: 'rgba(255,255,255,0.55)', letterSpacing: '0.1em', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 16 }}>
              {item} <span style={{ color: '#52b788' }}>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── ABOUT SNIPPET ── */}
      <section style={{ padding: '120px 48px', maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center' }}>
        <div>
          <div className="eyebrow">Who We Are</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(32px,4vw,52px)', fontWeight: 300, letterSpacing: '-0.02em', color: '#0f0f0e', lineHeight: 1.1, marginBottom: 20 }}>
            Built at the <strong style={{ fontWeight: 600, color: '#1a3d2b' }}>intersection</strong> of security and autonomy
          </h2>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: '#6b6b68', marginBottom: 32 }}>
            Green Guava Tech Labs is a deep-technology startup pioneering post-quantum cybersecurity and intelligent robotics. We secure the systems that move the world — and build the systems of tomorrow.
          </p>
          <Link href="/about" className="btn-primary">Our Story</Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: '#e0dfd9', border: '1px solid #e0dfd9', borderRadius: 8, overflow: 'hidden' }}>
          {PILLARS.map(p => (
            <div key={p.title} style={{ background: '#fff', padding: '28px 24px' }}>
              <div style={{ width: 36, height: 36, background: '#d8f3dc', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                <PillarIcon type={p.icon} />
              </div>
              <div style={{ fontSize: 14, fontWeight: 500, color: '#0f0f0e', marginBottom: 6 }}>{p.title}</div>
              <div style={{ fontSize: 13, color: '#6b6b68', lineHeight: 1.6 }}>{p.body}</div>
            </div>
          ))}
        </div>
        <style>{`@media(max-width:900px){section[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <div style={{ background: '#f7f7f5', borderTop: '1px solid #e0dfd9', borderBottom: '1px solid #e0dfd9', padding: '120px 48px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="eyebrow">What We Do</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48 }}>
            <h2 className="font-display" style={{ fontSize: 'clamp(32px,4vw,52px)', fontWeight: 300, letterSpacing: '-0.02em', color: '#0f0f0e', lineHeight: 1.1 }}>
              Eight domains.<br /><strong style={{ fontWeight: 600, color: '#1a3d2b' }}>One mission.</strong>
            </h2>
            <Link href="/services" className="btn-ghost">All Services →</Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 1, background: '#e0dfd9', border: '1px solid #e0dfd9', borderRadius: 8, overflow: 'hidden' }}>
            {SERVICES_PREVIEW.map(s => (
              <div key={s.num} className="service-card" style={{ background: '#fff', padding: '36px 28px' }}>
                <div className="font-mono" style={{ fontSize: 11, color: '#52b788', letterSpacing: '0.08em', marginBottom: 20 }}>{s.num}</div>
                <div style={{ fontSize: 15, fontWeight: 500, color: '#0f0f0e', marginBottom: 10, lineHeight: 1.3 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: '#6b6b68', lineHeight: 1.65 }}>{s.body}</div>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:900px){div[style*="grid-template-columns: repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important}}`}</style>
        </div>
      </div>
    </Layout>
  )
}
