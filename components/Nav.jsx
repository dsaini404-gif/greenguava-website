// components/Nav.jsx
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import Logo from './Logo'

const links = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Research', href: '/research' },
  { label: 'Blog', href: '/blog' },
  { label: 'Careers', href: '/careers' },
]

export default function Nav() {
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: 72,
      background: 'rgba(255,255,255,0.96)', backdropFilter: 'blur(12px)',
      borderBottom: '1px solid #ebebea', zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '0 48px',
    }}>
      <Link href="/" style={{ textDecoration: 'none' }}>
        <Logo size="md" />
      </Link>

      {/* Desktop links */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 36 }} className="nav-desktop">
        {links.map(l => (
          <Link key={l.href} href={l.href} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13.5,
            fontWeight: 400,
            color: router.pathname === l.href ? '#2d6a4f' : '#6b6b68',
            textDecoration: 'none',
            letterSpacing: '0.01em',
            transition: 'color 0.2s',
          }}>{l.label}</Link>
        ))}
        <Link href="/contact" className="btn-primary" style={{ fontSize: 13 }}>
          Contact Us
        </Link>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="nav-mobile-btn"
        style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8 }}
        aria-label="Menu"
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          {menuOpen
            ? <><line x1="4" y1="4" x2="18" y2="18" stroke="#2d6a4f" strokeWidth="1.5" strokeLinecap="round"/><line x1="18" y1="4" x2="4" y2="18" stroke="#2d6a4f" strokeWidth="1.5" strokeLinecap="round"/></>
            : <><line x1="3" y1="7" x2="19" y2="7" stroke="#2d6a4f" strokeWidth="1.5" strokeLinecap="round"/><line x1="3" y1="12" x2="19" y2="12" stroke="#2d6a4f" strokeWidth="1.5" strokeLinecap="round"/><line x1="3" y1="17" x2="19" y2="17" stroke="#2d6a4f" strokeWidth="1.5" strokeLinecap="round"/></>
          }
        </svg>
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: 72, left: 0, right: 0,
          background: '#fff', borderBottom: '1px solid #e0dfd9',
          padding: '16px 24px 24px', display: 'flex', flexDirection: 'column', gap: 12, zIndex: 99,
        }}>
          {links.map(l => (
            <Link key={l.href} href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{ fontSize: 16, color: '#2d6a4f', textDecoration: 'none', padding: '8px 0', borderBottom: '1px solid #ebebea' }}>
              {l.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-primary" style={{ marginTop: 8, textAlign: 'center' }}
            onClick={() => setMenuOpen(false)}>
            Contact Us
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
