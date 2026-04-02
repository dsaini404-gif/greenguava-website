// pages/careers.jsx
import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'

const VALUES = [
  { num: '01', strong: 'Deep ownership.', rest: " Everyone at Green Guava owns real problems, not just tickets. We hire people who want to define the work, not just execute it." },
  { num: '02', strong: 'Research-grade rigor.', rest: " We publish, we prove, we build. If you want to work where academic depth meets real-world impact, this is the place." },
  { num: '03', strong: 'Long-term thinking.', rest: " Our roadmap runs to 2030 and beyond. We make decisions for the next decade, not the next quarter." },
  { num: '04', strong: 'Cross-disciplinary by design.', rest: " Our work sits at the intersection of physics, computer science, and mechanical engineering. Curiosity across disciplines is required." },
]

const JOBS = [
  { title: 'Quantum Cryptography Engineer', dept: 'Quantum Security', type: 'Full-time', location: 'Remote / On-site' },
  { title: 'Robotics Systems Engineer', dept: 'Robotics', type: 'Full-time', location: 'On-site' },
  { title: 'Autonomous Systems Software Developer', dept: 'Autonomy', type: 'Full-time', location: 'Remote / Hybrid' },
  { title: 'PQC Security Researcher (PhD/DBA preferred)', dept: 'Research', type: 'Full-time / Contract', location: 'Remote' },
  { title: 'Cybersecurity Consultant — Quantum Readiness', dept: 'Consulting', type: 'Full-time', location: 'Remote / Travel' },
  { title: 'Research Intern — Quantum Materials (Summer 2026)', dept: 'Research', type: 'Internship · 6 months', location: 'On-site' },
]

export default function Careers() {
  return (
    <Layout>
      <Head><title>Careers — Green Guava Tech Labs</title></Head>
      <div style={{ height: 72 }} />

      <section style={{ padding: '80px 48px', maxWidth: 1200, margin: '0 auto' }}>
        {/* Header grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'end', marginBottom: 64 }}>
          <div>
            <div className="eyebrow">Careers</div>
            <h1 className="font-display" style={{ fontSize: 'clamp(36px,5vw,64px)', fontWeight: 300, letterSpacing: '-0.03em', color: '#0f0f0e', lineHeight: 1.05, marginBottom: 20 }}>
              Build the future<br /><strong style={{ fontWeight: 600, color: '#1a3d2b' }}>with us</strong>
            </h1>
            <p style={{ fontSize: 16, lineHeight: 1.75, color: '#6b6b68' }}>
              We're assembling a team of people who are obsessed with hard problems — quantum cryptographers, robotics engineers, systems architects, and researchers who want their work to matter.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {VALUES.map(v => (
              <div key={v.num} style={{ display: 'flex', gap: 16 }}>
                <div className="font-mono" style={{ fontSize: 11, color: '#52b788', minWidth: 24, paddingTop: 2 }}>{v.num}</div>
                <p style={{ fontSize: 14, color: '#6b6b68', lineHeight: 1.6 }}>
                  <strong style={{ color: '#0f0f0e', fontWeight: 500 }}>{v.strong}</strong>{v.rest}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Jobs */}
        <div className="font-mono" style={{ fontSize: 11, color: '#9e9e9b', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 20 }}>Open Positions</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1, background: '#e0dfd9', border: '1px solid #e0dfd9', borderRadius: 8, overflow: 'hidden' }}>
          {JOBS.map(j => (
            <div key={j.title} style={{ background: '#fff', padding: '22px 28px', display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', gap: 24, cursor: 'pointer', transition: 'background 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.background = '#f7f7f5'}
              onMouseLeave={e => e.currentTarget.style.background = '#fff'}
            >
              <div>
                <div style={{ fontSize: 15, fontWeight: 500, color: '#0f0f0e', marginBottom: 4 }}>{j.title}</div>
                <div style={{ fontSize: 13, color: '#6b6b68', display: 'flex', gap: 12 }}>
                  <span>{j.dept}</span><span>·</span><span>{j.type}</span><span>·</span><span>{j.location}</span>
                </div>
              </div>
              <div className="font-mono" style={{ fontSize: 11, letterSpacing: '0.06em', color: '#52b788', border: '1px solid #74c69d', padding: '6px 14px', borderRadius: 2, whiteSpace: 'nowrap' }}>Apply →</div>
            </div>
          ))}
        </div>

        {/* Open CTA */}
        <div style={{ marginTop: 40, padding: 32, background: '#f7f7f5', border: '1px solid #e0dfd9', borderRadius: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 32, flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 500, color: '#0f0f0e', marginBottom: 6 }}>Don't see your role?</div>
            <div style={{ fontSize: 14, color: '#6b6b68' }}>We're always looking for exceptional people. Send us your background and what you'd like to work on.</div>
          </div>
          <Link href="/contact" className="btn-primary">Get In Touch</Link>
        </div>
        <style>{`@media(max-width:900px){div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;gap:40px!important}}`}</style>
      </section>
    </Layout>
  )
}
