'use client'

import { useState, useEffect } from 'react'
import { useLang } from '@/contexts/LanguageContext'

const navLinks = {
  pt: [
    { href: '#sobre', label: 'Sobre' },
    { href: '#experiencia', label: 'Experiência' },
    { href: '#competencias', label: 'Competências' },
    { href: '#formacao', label: 'Formação' },
    { href: '#contacto', label: 'Contacto' },
  ],
  en: [
    { href: '#sobre', label: 'About' },
    { href: '#experiencia', label: 'Experience' },
    { href: '#competencias', label: 'Skills' },
    { href: '#formacao', label: 'Education' },
    { href: '#contacto', label: 'Contact' },
  ],
}

const cta = { pt: 'Contactar', en: 'Contact' }

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { lang, toggle } = useLang()
  const links = navLinks[lang]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '20px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(10, 10, 15, 0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(200, 169, 110, 0.1)' : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      {/* Logo */}
      <a
        href="#"
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.1rem',
          fontStyle: 'italic',
          color: 'var(--accent)',
          textDecoration: 'none',
          letterSpacing: '0.02em',
        }}
      >
        AP
      </a>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }} className="hidden md:flex">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="nav-link" style={{ textDecoration: 'none' }}>
            {link.label}
          </a>
        ))}
      </div>

      {/* Right side: lang toggle + CTA */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {/* Language toggle */}
        <button
          onClick={toggle}
          style={{
            background: 'none', border: '1px solid var(--border-strong)',
            borderRadius: '100px', padding: '5px 12px',
            cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px',
            fontFamily: 'var(--font-mono)', fontSize: '0.7rem', letterSpacing: '0.1em',
          }}
        >
          <span style={{ color: lang === 'pt' ? 'var(--accent)' : 'var(--text-muted)', transition: 'color 0.2s' }}>PT</span>
          <span style={{ color: 'var(--border-strong)' }}>/</span>
          <span style={{ color: lang === 'en' ? 'var(--accent)' : 'var(--text-muted)', transition: 'color 0.2s' }}>EN</span>
        </button>

        <a
          href="mailto:arturbaessa18@gmail.com"
          className="btn-glow hidden md:inline-flex"
          style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        >
          <span>{cta[lang]}</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-primary)' }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            {menuOpen ? (
              <path d="M4 4L18 18M18 4L4 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            ) : (
              <>
                <line x1="3" y1="7" x2="19" y2="7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                <line x1="3" y1="15" x2="19" y2="15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed', top: '70px', left: 0, right: 0,
          background: 'rgba(10, 10, 15, 0.98)', backdropFilter: 'blur(20px)',
          padding: '30px 40px', borderBottom: '1px solid var(--border)',
          display: 'flex', flexDirection: 'column', gap: '24px',
        }}>
          {links.map((link) => (
            <a
              key={link.href} href={link.href} className="nav-link"
              style={{ textDecoration: 'none', fontSize: '0.9rem' }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
