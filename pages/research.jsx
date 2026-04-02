// pages/research.jsx
import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'

const PROPOSALS = [
  { type: 'Quantum Materials · Active Proposal', title: 'Quantum Materials for Qubit Development', abstract: 'Systematic investigation of 2D van der Waals heterostructures, topological insulators, and epitaxial superconducting thin films to identify material properties that maximize qubit coherence while enabling scalable fabrication compatible with existing semiconductor processes.', meta: '6-Month Program · Target: Physical Review Applied, npj Quantum Information' },
  { type: 'Topological Computing · Active Proposal', title: 'Topological Insulators in Quantum Computing', abstract: 'Experimental and theoretical investigation of TI-superconductor heterostructures (Bi₂Se₃/NbSe₂, Bi₂Te₃/Al) to detect and manipulate Majorana zero modes and assess their viability as topologically protected qubits for scalable quantum computing.', meta: '6-Month Program · Target: Physical Review Letters, Nature Physics' },
  { type: 'Superconducting Systems · Active Proposal', title: 'Superconducting Materials for Quantum Processors', abstract: 'Systematic benchmarking of Ta, NbTiN, TaN, MoRe, and W thin-film candidates for transmon qubit and coplanar waveguide resonator fabrication, targeting materials and surface treatments that push qubit T1 times beyond 1 millisecond.', meta: '6-Month Program · Target: Physical Review Applied, Applied Physics Letters' },
  { type: 'Quantum Simulation · Active Proposal', title: 'Quantum Simulation of Material Properties', abstract: 'Application of VQE, ADAPT-VQE, and QPE algorithms on IBM Quantum, IonQ, and QuEra backends for electronic structure simulation of quantum materials. Includes error mitigation benchmarking and fault-tolerant resource estimation.', meta: '6-Month Program · Target: npj Quantum Information, PRX Quantum' },
  { type: 'Post-Quantum Cryptography · Active Proposal', title: 'PQC Algorithms to Replace RSA in Quantum-Resistant Environments', abstract: 'Production-ready, constant-time Rust implementations of ML-KEM-768 and ML-DSA-65 with formal QROM security proofs, side-channel resistance validation, and TLS 1.3 integration benchmarking across embedded and enterprise deployment targets.', meta: '6-Month Program · Target: IEEE S&P, USENIX Security, ACM CCS' },
  { type: 'Cybersecurity Tooling · Active Proposal', title: 'Quantum-Resistant Vulnerability Assessment Scanner (QRVAS)', abstract: 'Open-source, CI/CD-integrated toolchain performing cryptographic bill-of-materials generation, multi-layer RSA discovery, and risk-prioritized remediation guidance aligned with NIST SP 800-208 and NSA CNSA 2.0.', meta: '6-Month Program · Target: IEEE S&P, Black Hat, RSA Conference' },
]

const PILLARS = ['Quantum Computing', 'Post-Quantum Cryptography', 'Autonomous Systems', 'Materials Science']
const JOURNALS = 'Physical Review Applied · npj Quantum Information · IEEE S&P · USENIX Security · Nature Materials · ACM CCS'

export default function Research() {
  return (
    <Layout>
      <Head><title>Research & Publications — Green Guava Tech Labs</title></Head>
      <div style={{ height: 72 }} />

      <section style={{ padding: '80px 48px', maxWidth: 1200, margin: '0 auto' }}>
        <div className="eyebrow">Research & Publications</div>
        <h1 className="font-display" style={{ fontSize: 'clamp(36px,5vw,64px)', fontWeight: 300, letterSpacing: '-0.03em', color: '#0f0f0e', lineHeight: 1.05, marginBottom: 20 }}>
          Advancing the frontier of<br /><strong style={{ fontWeight: 600, color: '#1a3d2b' }}>quantum autonomy</strong>
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.75, color: '#6b6b68', maxWidth: 560, marginBottom: 64 }}>
          Our research spans quantum materials science, post-quantum cryptography, topological computing, and autonomous systems security. All work is grounded in formal academic methodology and targeted for peer-reviewed publication.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: 64, alignItems: 'start' }}>
          {/* Sidebar */}
          <div style={{ position: 'sticky', top: 'calc(72px + 40px)' }}>
            <div className="font-mono" style={{ fontSize: 11, color: '#9e9e9b', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 16 }}>Research Pillars</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 32 }}>
              {PILLARS.map((p, i) => (
                <div key={p} style={{ padding: '12px 16px', background: i === 0 ? '#d8f3dc' : '#f7f7f5', border: `1px solid ${i === 0 ? '#74c69d' : '#e0dfd9'}`, borderRadius: 4, fontSize: 13, fontWeight: i === 0 ? 500 : 400, color: i === 0 ? '#1a3d2b' : '#6b6b68' }}>
                  {p}
                </div>
              ))}
            </div>

            <div style={{ padding: 20, background: '#f7f7f5', border: '1px solid #e0dfd9', borderRadius: 8, marginBottom: 16 }}>
              <div className="font-mono" style={{ fontSize: 10, color: '#9e9e9b', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>Target Journals</div>
              <p style={{ fontSize: 13, color: '#6b6b68', lineHeight: 1.7 }}>{JOURNALS}</p>
            </div>

            <div style={{ padding: 20, background: '#d8f3dc', borderRadius: 8 }}>
              <div className="font-mono" style={{ fontSize: 10, color: '#40916c', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>Collaborations Open</div>
              <p style={{ fontSize: 13, color: '#1a3d2b', lineHeight: 1.7, marginBottom: 12 }}>Universities · National Labs · Fortune 100 R&D divisions</p>
              <Link href="/contact" className="btn-primary" style={{ fontSize: 12, padding: '10px 18px' }}>Partner With Us</Link>
            </div>
          </div>

          {/* Proposals */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {PROPOSALS.map(p => (
              <div key={p.title} className="card" style={{ padding: 28, cursor: 'default' }}>
                <div className="font-mono" style={{ fontSize: 10, color: '#52b788', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>{p.type}</div>
                <h3 style={{ fontSize: 16, fontWeight: 500, color: '#0f0f0e', marginBottom: 8, lineHeight: 1.4 }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: '#6b6b68', lineHeight: 1.65, marginBottom: 14 }}>{p.abstract}</p>
                <div className="font-mono" style={{ fontSize: 11, color: '#9e9e9b', letterSpacing: '0.04em' }}>{p.meta}</div>
              </div>
            ))}
          </div>
        </div>
        <style>{`@media(max-width:900px){div[style*="grid-template-columns: 280px 1fr"]{grid-template-columns:1fr!important}}`}</style>
      </section>
    </Layout>
  )
}
