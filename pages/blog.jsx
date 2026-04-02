// pages/blog.jsx
import Head from 'next/head'
import Layout from '../components/Layout'

const POSTS = [
  { tag: 'Post-Quantum Cryptography', title: "Why RSA-2048 Has an Expiry Date — And What to Do Before It Arrives", excerpt: "A practical guide to understanding the 'harvest now, decrypt later' threat model and how organizations can begin their PQC migration today without disrupting existing operations.", date: 'March 2026', read: '8 min read' },
  { tag: 'Robotics', title: "The Hidden Failure Modes of Collaborative Robots — And How to Catch Them Early", excerpt: "Most robot failures are predictable. We break down the most common mechanical, firmware, and software failure patterns in collaborative arms and how proactive servicing prevents costly downtime.", date: 'February 2026', read: '6 min read' },
  { tag: 'Quantum Computing', title: "Tantalum vs. Aluminum: Why the Material Under Your Qubit Matters More Than You Think", excerpt: "The shift from aluminum to tantalum in superconducting qubit fabrication represents more than a materials swap — it's a paradigm shift in how we think about coherence, loss, and scalability.", date: 'January 2026', read: '10 min read' },
  { tag: 'Autonomous Systems', title: "Securing Autonomous Vehicles Against Quantum-Era Attacks: A Framework for Fleet Operators", excerpt: "As autonomous vehicles increasingly rely on V2X communications secured by classical cryptography, the quantum threat is not hypothetical — it's a design flaw baked into today's fleets.", date: 'December 2025', read: '7 min read' },
  { tag: 'Cybersecurity', title: "NIST PQC Standards Are Final. Now Comes the Hard Part.", excerpt: "With ML-KEM, ML-DSA, and FALCON standardized, the industry's attention turns to implementation. We analyze the migration challenges across enterprise, embedded, and cloud-native environments.", date: 'November 2025', read: '9 min read' },
  { tag: 'Company', title: "Why We Founded Green Guava Tech Labs at the Intersection of Quantum and Robotics", excerpt: "The founding story — why two of the most consequential technology transitions of the century demand a company built to operate in both simultaneously.", date: 'October 2025', read: '5 min read' },
]

export default function Blog() {
  return (
    <Layout>
      <Head><title>Blog & Insights — Green Guava Tech Labs</title></Head>
      <div style={{ height: 72 }} />

      <section style={{ padding: '80px 48px', maxWidth: 1200, margin: '0 auto' }}>
        <div className="eyebrow">Blog & Insights</div>
        <h1 className="font-display" style={{ fontSize: 'clamp(36px,5vw,64px)', fontWeight: 300, letterSpacing: '-0.03em', color: '#0f0f0e', lineHeight: 1.05, marginBottom: 20 }}>
          Ideas at the<br /><strong style={{ fontWeight: 600, color: '#1a3d2b' }}>quantum frontier</strong>
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.75, color: '#6b6b68', maxWidth: 480, marginBottom: 64 }}>
          Technical insights, industry analysis, and research updates from the Green Guava Tech Labs team.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}>
          {POSTS.map(p => (
            <article key={p.title} className="card" style={{ overflow: 'hidden', cursor: 'pointer' }}>
              <div className="blog-img-pattern" style={{ height: 160, background: '#f7f7f5', borderBottom: '1px solid #e0dfd9', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <span className="font-mono" style={{ fontSize: 10, color: '#52b788', letterSpacing: '0.1em', textTransform: 'uppercase', background: '#fff', border: '1px solid #e0dfd9', padding: '6px 14px', borderRadius: 2, position: 'relative', zIndex: 1 }}>{p.tag}</span>
              </div>
              <div style={{ padding: 24 }}>
                <h3 style={{ fontSize: 15, fontWeight: 500, color: '#0f0f0e', lineHeight: 1.4, marginBottom: 10 }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: '#6b6b68', lineHeight: 1.65, marginBottom: 16 }}>{p.excerpt}</p>
                <div className="font-mono" style={{ fontSize: 11, color: '#9e9e9b' }}>{p.date} · {p.read}</div>
              </div>
            </article>
          ))}
        </div>
        <style>{`@media(max-width:900px){div[style*="repeat(3,1fr)"]{grid-template-columns:1fr!important}}`}</style>
      </section>
    </Layout>
  )
}
