// components/Logo.jsx
export default function Logo({ size = 'md', dark = false }) {
  const sizes = {
    sm: { guava: 18, tech: 9, leaf: 28 },
    md: { guava: 22, tech: 11, leaf: 34 },
    lg: { guava: 30, tech: 13, leaf: 44 },
  }
  const s = sizes[size] || sizes.md

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {/* SVG Guava Leaf Icon */}
      <svg width={s.leaf} height={s.leaf} viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer leaf shape */}
        <path
          d="M22 4C22 4 8 10 6 24C4 36 14 42 22 40C30 42 40 36 38 24C36 10 22 4 22 4Z"
          fill="#d8f3dc"
          stroke="#2d6a4f"
          strokeWidth="1.5"
        />
        {/* Inner circuit lines — PQC/tech motif */}
        <line x1="22" y1="10" x2="22" y2="34" stroke="#40916c" strokeWidth="1" strokeLinecap="round" />
        <line x1="14" y1="20" x2="30" y2="20" stroke="#40916c" strokeWidth="1" strokeLinecap="round" />
        <line x1="16" y1="15" x2="22" y2="20" stroke="#52b788" strokeWidth="0.8" strokeLinecap="round" />
        <line x1="28" y1="15" x2="22" y2="20" stroke="#52b788" strokeWidth="0.8" strokeLinecap="round" />
        <line x1="16" y1="29" x2="22" y2="24" stroke="#52b788" strokeWidth="0.8" strokeLinecap="round" />
        <line x1="28" y1="29" x2="22" y2="24" stroke="#52b788" strokeWidth="0.8" strokeLinecap="round" />
        {/* Circuit dots */}
        <circle cx="22" cy="20" r="1.5" fill="#1a3d2b" />
        <circle cx="22" cy="10" r="1" fill="#52b788" />
        <circle cx="22" cy="34" r="1" fill="#52b788" />
        <circle cx="14" cy="20" r="1" fill="#52b788" />
        <circle cx="30" cy="20" r="1" fill="#52b788" />
      </svg>

      {/* Wordmark */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 0 }}>
          <span style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 600,
            fontSize: s.guava,
            color: '#2d6a4f',
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}>Green</span>
          <span style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 300,
            fontSize: s.guava,
            color: dark ? 'rgba(255,255,255,0.85)' : '#0f0f0e',
            letterSpacing: '-0.02em',
            lineHeight: 1,
          }}>Guava</span>
        </div>
        <span style={{
          fontFamily: "'DM Mono', monospace",
          fontSize: s.tech,
          color: dark ? 'rgba(255,255,255,0.35)' : '#9e9e9b',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          lineHeight: 1.2,
          marginTop: 2,
        }}>Tech Labs</span>
      </div>
    </div>
  )
}
