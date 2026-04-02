// pages/_document.jsx
import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <meta name="description" content="Green Guava Tech Labs — Quantum-Secure. Robotics-Ready. Future-Built. Post-quantum cryptography, robotics repair, autonomous systems, and R&D." />
        <meta name="keywords" content="post-quantum cryptography, PQC, robotics, autonomous systems, cybersecurity, quantum computing, robot repair" />
        <meta property="og:title" content="Green Guava Tech Labs" />
        <meta property="og:description" content="Quantum-Secure. Robotics-Ready. Future-Built." />
        <meta property="og:url" content="https://greenguavatechlabs.com" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
