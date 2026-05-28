'use client'

import { useState, useEffect } from 'react'

const links = [
  { href: '#home', label: 'Início' },
  { href: '#about', label: 'Sobre' },
  { href: '#experience', label: 'Experiência' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Formação' },
  { href: '#contact', label: 'Contacto' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLink = (href) => {
    setActive(href)
    setMenuOpen(false)
  }

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: scrolled ? '10px 20px' : '18px 20px',
        background: scrolled || menuOpen ? 'rgba(13,12,10,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(200,169,110,0.1)' : '1px solid transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        transition: 'all 0.3s',
      }}>
        {/* Logo */}
        <a href="#home" onClick={() => handleLink('#home')} style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '18px', fontWeight: 700,
          color: '#f0ece4', textDecoration: 'none',
        }}>
          A<span style={{ color: '#c8a96e' }}>.</span>Pina
        </a>

        {/* Desktop links — hidden on mobile */}
        <div className="nav-desktop" style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => handleLink(l.href)} style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '11px', letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: active === l.href ? '#c8a96e' : '#604a30',
              textDecoration: 'none', transition: 'color 0.2s',
            }}>
              {l.label}
            </a>
          ))}
        </div>

        {/* Hamburger — shown on mobile */}
        <button
          className="nav-hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none', border: '1px solid rgba(200,169,110,0.25)',
            borderRadius: '2px', padding: '8px 10px',
            cursor: 'pointer', display: 'flex', flexDirection: 'column',
            gap: '4px', alignItems: 'center',
          }}
        >
          {[0, 1, 2].map((i) => (
            <span key={i} style={{
              display: 'block', width: '18px', height: '1.5px',
              background: '#c8a96e',
              transform: menuOpen
                ? i === 0 ? 'rotate(45deg) translate(4px, 4px)'
                  : i === 1 ? 'scaleX(0)'
                    : 'rotate(-45deg) translate(4px, -4px)'
                : 'none',
              transition: 'transform 0.25s',
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        zIndex: 99,
        background: 'rgba(13,12,10,0.97)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', gap: '8px',
        transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.35s ease',
      }}>
        {links.map((l, i) => (
          <a key={l.href} href={l.href} onClick={() => handleLink(l.href)} style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '28px', fontWeight: 700,
            color: active === l.href ? '#c8a96e' : '#f0ece4',
            textDecoration: 'none',
            padding: '12px 24px',
            transition: 'color 0.2s',
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? 'translateY(0)' : 'translateY(20px)',
            transitionDelay: `${i * 0.06}s`,
          }}>
            {l.label}
          </a>
        ))}
      </div>

      <style>{`
        .nav-hamburger { display: flex; }
        .nav-desktop { display: none; }
        @media (min-width: 768px) {
          .nav-hamburger { display: none; }
          .nav-desktop { display: flex; }
        }
      `}</style>
    </>
  )
}