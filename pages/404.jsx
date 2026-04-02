// pages/404.jsx
import Link from 'next/link'
import Layout from '../components/Layout'

export default function NotFound() {
  return (
    <Layout>
      <div style={{ height: 72 }} />
      <div style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '80px 48px', textAlign: 'center' }}>
        <div className="font-mono" style={{ fontSize: 11, color: '#52b788', letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 16 }}>404 · Page Not Found</div>
        <h1 className="font-display" style={{ fontSize: 'clamp(48px,8vw,96px)', fontWeight: 300, letterSpacing: '-0.04em', color: '#0f0f0e', lineHeight: 1, marginBottom: 20 }}>
          Lost in the<br /><strong style={{ fontWeight: 600, color: '#1a3d2b' }}>quantum noise</strong>
        </h1>
        <p style={{ fontSize: 16, color: '#6b6b68', marginBottom: 40, maxWidth: 400, lineHeight: 1.7 }}>
          This page doesn't exist — but our research, services, and team do. Let's get you back on track.
        </p>
        <Link href="/" className="btn-primary">Back to Home</Link>
      </div>
    </Layout>
  )
}
