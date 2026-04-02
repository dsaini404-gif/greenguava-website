// components/Footer.jsx
import Link from 'next/link'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer style={{
      background: '#0f0f0e', padding: '40px 48px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      flexWrap: 'wrap', gap: 24,
    }}>
      <Logo size="sm" dark />
      <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>
        © {new Date().getFullYear()} Green Guava Inc. · greenguavatechlabs.com
      </p>
      <div style={{ display: 'flex', gap: 28 }}>
        {[['About', '/about'], ['Services', '/services'], ['Research', '/research'], ['Blog', '/blog'], ['Careers', '/careers'], ['Contact', '/contact']].map(([label, href]) => (
          <Link key={href} href={href} style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.2s' }}>
            {label}
          </Link>
        ))}
      </div>
    </footer>
  )
}
