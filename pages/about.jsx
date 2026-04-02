// pages/about.jsx
import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'

const ROADMAP = [
  { period: '2025–2026', phase: 'Foundation Phase', desc: 'PQC cybersecurity consulting & robotics repair services. Research program launch. First enterprise client engagements.' },
  { period: '2027–2028', phase: 'Product Phase', desc: 'PQC-native software applications. Autonomous systems servicing expansion. Government & Fortune 100 contracts.' },
  { period: '2029–2030', phase: 'Manufacturing Phase', desc: 'Robot design and manufacturing. Full-stack autonomous device ecosystem. Quantum-secured by default.' },
]

const STATS = [
  ['6', 'Active Research Proposals'],
  ['8', 'Service Domains'],
  ['3', 'Technology Pillars'],
  ['2030', 'Manufacturing Target'],
]

export default function About() {
  return (
    <Layout>
      <Head><title>About — Green Guava Tech Labs</title></Head>
      <div style={{ height: 72 }} />

      <section style={{ padding: '80px 48px', maxWidth: 1200, margin: '0 auto' }}>
        <div className="eyebrow">Our Story</div>
        <h1 className="font-display" style={{ fontSize: 'clamp(36px,5vw,64px)', fontWeight: 300, letterSpacing: '-0.03em', color: '#0f0f0e', lineHeight: 1.05, marginBottom: 24 }}>
          A startup with a<br /><strong style={{ fontWeight: 600, color: '#1a3d2b' }}>25-year vision</strong>
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.8, color: '#6b6b68', maxWidth: 640, marginBottom: 72 }}>
          Founded at the crossroads of quantum computing, cybersecurity, and robotics, Green Guava Tech Labs was born from a simple conviction: the most consequential threats and opportunities of the next century require organizations willing to work at the deepest layers of technology — simultaneously.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
          {/* Left */}
          <div>
            <h3 className="font-display" style={{ fontSize: 28, fontWeight: 600, color: '#1a3d2b', marginBottom: 16 }}>The Mission</h3>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: '#6b6b68', marginBottom: 20 }}>
              We exist to secure, repair, build, and manufacture the intelligent autonomous systems that will define the 21st century — while ensuring they are protected from the quantum-era threats that classical cryptography cannot withstand.
            </p>
            <p style={{ fontSize: 15, lineHeight: 1.8, color: '#6b6b68', marginBottom: 40 }}>
              From a robotics repair shop that fixes what others can't, to a PQC software house building quantum-resistant applications, to a future robot manufacturer — Green Guava Tech Labs is built to grow with the technology it serves.
            </p>

            <div style={{ padding: '28px 28px 28px 24px', borderLeft: '3px solid #52b788', background: '#f7f7f5', borderRadius: '0 8px 8px 0', marginBottom: 48 }}>
              <p className="font-display" style={{ fontSize: 20, fontWeight: 300, color: '#1a3d2b', lineHeight: 1.5, fontStyle: 'italic' }}>
                "We don't just consult on the future. We build it, secure it, and fix it when it breaks."
              </p>
            </div>

            <h3 className="font-display" style={{ fontSize: 24, fontWeight: 600, color: '#1a3d2b', marginBottom: 24 }}>5-Year Roadmap</h3>
            <div>
              {ROADMAP.map((r, i) => (
                <div key={r.period} style={{ display: 'flex', gap: 20, padding: '20px 0', borderBottom: i < ROADMAP.length - 1 ? '1px solid #e0dfd9' : 'none' }}>
                  <div className="font-mono" style={{ fontSize: 11, color: '#52b788', minWidth: 80, paddingTop: 2 }}>{r.period}</div>
                  <div>
                    <strong style={{ fontSize: 14, color: '#0f0f0e', display: 'block', marginBottom: 4 }}>{r.phase}</strong>
                    <p style={{ fontSize: 14, color: '#6b6b68', lineHeight: 1.6 }}>{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div>
            {/* Founder card */}
            <div style={{ background: '#f7f7f5', border: '1px solid #e0dfd9', borderRadius: 8, padding: 32, marginBottom: 24 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
                <div style={{ width: 56, height: 56, background: '#d8f3dc', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span className="font-display" style={{ fontSize: 22, fontWeight: 600, color: '#1a3d2b' }}>DS</span>
                </div>
                <div>
                  <div className="font-display" style={{ fontSize: 22, fontWeight: 600, color: '#1a3d2b' }}>Deepti Saini</div>
                  <div className="font-mono" style={{ fontSize: 11, color: '#9e9e9b', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 4 }}>Founder & Chief Executive · DBA Candidate</div>
                </div>
              </div>
              <p style={{ fontSize: 14, color: '#6b6b68', lineHeight: 1.7, marginBottom: 12 }}>
                A doctoral researcher (DBA, equiv. Ph.D.) specializing in quantum computing, post-quantum cryptography, and autonomous robotics. With active research proposals spanning quantum materials, PQC algorithm design, topological computing, and quantum-resistant vulnerability scanning, Deepti brings rare cross-disciplinary depth to Green Guava Tech Labs — bridging academic rigor with real-world engineering impact.
              </p>
              <p style={{ fontSize: 14, color: '#6b6b68', lineHeight: 1.7 }}>
                Currently pursuing summer research internships at Fortune 100 organizations, national laboratories, and universities to accelerate the company's research foundation.
              </p>
            </div>

            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1, background: '#e0dfd9', border: '1px solid #e0dfd9', borderRadius: 8, overflow: 'hidden' }}>
              {STATS.map(([num, label]) => (
                <div key={label} style={{ background: '#fff', padding: 24, textAlign: 'center' }}>
                  <div className="font-display" style={{ fontSize: 36, fontWeight: 600, color: '#1a3d2b' }}>{num}</div>
                  <div style={{ fontSize: 12, color: '#6b6b68', marginTop: 4 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <style>{`@media(max-width:900px){div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
      </section>
    </Layout>
  )
}
