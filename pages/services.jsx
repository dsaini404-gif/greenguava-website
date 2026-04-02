// pages/services.jsx
import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'

const SERVICES = [
  { num: '01', title: 'PQC / Post-Quantum Cryptography', body: 'Design and deployment of NIST-standardized PQC algorithms — ML-KEM, ML-DSA, FALCON — as drop-in replacements for RSA and ECC. TLS 1.3 integration, X.509 certificate migration, and HSM compatibility assessment.' },
  { num: '02', title: 'Robotics Repair & Servicing', body: 'Comprehensive diagnostics, repair, and maintenance for industrial robots, collaborative arms, mobile platforms, and consumer robotic devices. Hardware, firmware, and software — all under one roof.' },
  { num: '03', title: 'Autonomous Systems & Vehicles', body: 'Integration, repair, security hardening, and software development for autonomous vehicles, UAVs, AGVs, and smart devices. Sensor fusion, perception stacks, and control system expertise.' },
  { num: '04', title: 'Robot Manufacturing', body: 'Future-phase design and manufacturing of purpose-built robotic systems — custom platforms engineered for industrial, defense, healthcare, and logistics applications. (Launching 2029–2030.)' },
  { num: '05', title: 'Cybersecurity Consulting', body: 'Quantum vulnerability assessments, crypto-agility gap analysis, CNSA 2.0 compliance roadmaps, and enterprise PQC migration strategy for Fortune 100, government, and critical infrastructure clients.' },
  { num: '06', title: 'Research & Development', body: 'Applied R&D in quantum materials, topological computing, superconducting qubits, and quantum simulation. Active research collaborations with national laboratories and universities.' },
  { num: '07', title: 'Software Development', body: 'PQC-native application development, robotics middleware, autonomous system software stacks, and enterprise security tooling. Quantum-resistant software architecture from the ground up.' },
  { num: '08', title: 'Technology Consulting', body: 'Strategic technology advisory for organizations navigating the convergence of AI, quantum computing, autonomous systems, and next-generation cybersecurity. Board-level and CTO-level engagements.' },
]

export default function Services() {
  return (
    <Layout>
      <Head><title>Services — Green Guava Tech Labs</title></Head>
      <div style={{ height: 72 }} />

      <div style={{ background: '#f7f7f5', borderBottom: '1px solid #e0dfd9', padding: '80px 48px 120px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="eyebrow">What We Do</div>
          <h1 className="font-display" style={{ fontSize: 'clamp(36px,5vw,64px)', fontWeight: 300, letterSpacing: '-0.03em', color: '#0f0f0e', lineHeight: 1.05, marginBottom: 20 }}>
            Eight service domains.<br /><strong style={{ fontWeight: 600, color: '#1a3d2b' }}>One integrated vision.</strong>
          </h1>
          <p style={{ fontSize: 16, lineHeight: 1.75, color: '#6b6b68', maxWidth: 560, marginBottom: 64 }}>
            From securing enterprise infrastructure against quantum threats to repairing the robots your operations depend on — we operate across the full technology stack of the autonomous future.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 1, background: '#e0dfd9', border: '1px solid #e0dfd9', borderRadius: 8, overflow: 'hidden' }}>
            {SERVICES.map(s => (
              <div key={s.num} className="service-card" style={{ background: '#fff', padding: '36px 28px' }}>
                <div className="font-mono" style={{ fontSize: 11, color: '#52b788', letterSpacing: '0.08em', marginBottom: 20 }}>{s.num}</div>
                <div style={{ fontSize: 15, fontWeight: 500, color: '#0f0f0e', marginBottom: 10, lineHeight: 1.3 }}>{s.title}</div>
                <div style={{ fontSize: 13, color: '#6b6b68', lineHeight: 1.65 }}>{s.body}</div>
              </div>
            ))}
          </div>
          <style>{`@media(max-width:900px){div[style*="repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important}}`}</style>
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: '#1a3d2b', padding: '80px 48px', textAlign: 'center' }}>
        <h2 className="font-display" style={{ fontSize: 36, fontWeight: 300, color: '#fff', marginBottom: 16 }}>Ready to work with us?</h2>
        <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)', marginBottom: 32, maxWidth: 480, marginLeft: 'auto', marginRight: 'auto' }}>
          Whether you need a PQC migration roadmap, a robot repaired, or a custom autonomous system built — we're ready.
        </p>
        <Link href="/contact" className="btn-primary" style={{ background: '#74c69d', color: '#1a3d2b' }}>Get in Touch</Link>
      </div>
    </Layout>
  )
}
