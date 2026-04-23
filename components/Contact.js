'use client'

import { useLang } from '@/contexts/LanguageContext'

const ui = {
  pt: {
    label: '// 05 contacto',
    heading: 'Vamos trabalhar juntos',
    desc: 'Estou aberto a novas oportunidades, projetos freelance e colaborações. Entre em contacto — responderei com brevidade.',
    phone: 'Telefone',
    cta: 'Enviar Email',
  },
  en: {
    label: '// 05 contact',
    heading: "Let's work together",
    desc: "I'm open to new opportunities, freelance projects and collaborations. Get in touch — I'll reply promptly.",
    phone: 'Phone',
    cta: 'Send Email',
  },
}

export default function Contact() {
  const { lang } = useLang()
  const t = ui[lang]

  const contacts = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="2"/>
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
        </svg>
      ),
      label: 'Email',
      value: 'arturbaessa18@gmail.com',
      href: 'mailto:arturbaessa18@gmail.com',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.76-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.41 16z"/>
        </svg>
      ),
      label: t.phone,
      value: '9807066',
      href: 'tel:9807066',
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
          <circle cx="4" cy="4" r="2"/>
        </svg>
      ),
      label: 'LinkedIn',
      value: 'arturbaessapina',
      href: 'https://linkedin.com/in/arturbaessapina',
    },
  ]

  return (
    <section
      id="contacto"
      style={{ padding: '120px 40px', maxWidth: '1200px', margin: '0 auto' }}
    >
      <div className="reveal" style={{ textAlign: 'center', marginBottom: '80px' }}>
        <span className="section-label">{t.label}</span>
        <h2 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: '600',
          color: 'var(--text-primary)',
          marginTop: '12px',
          letterSpacing: '-0.02em',
        }}>
          {t.heading}
        </h2>
        <p style={{
          marginTop: '20px', fontSize: '1rem',
          color: 'var(--text-secondary)', maxWidth: '480px',
          margin: '20px auto 0', lineHeight: 1.7, fontWeight: '300',
        }}>
          {t.desc}
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '20px',
        maxWidth: '800px',
        margin: '0 auto',
      }}>
        {contacts.map((c, i) => (
          <a
            key={i}
            href={c.href}
            target={c.href.startsWith('http') ? '_blank' : undefined}
            rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="card reveal"
            style={{
              padding: '28px 24px',
              textDecoration: 'none',
              display: 'flex', alignItems: 'center', gap: '16px',
              transitionDelay: `${i * 0.1}s`,
              cursor: 'pointer',
            }}
          >
            <div style={{
              width: '44px', height: '44px',
              borderRadius: '12px',
              background: 'var(--accent-muted)',
              border: '1px solid var(--border-strong)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--accent)',
              flexShrink: 0,
            }}>
              {c.icon}
            </div>
            <div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em', marginBottom: '4px' }}>
                {c.label}
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-primary)', fontWeight: '400' }}>
                {c.value}
              </div>
            </div>
            <div style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 13L13 1M13 1H5M13 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </a>
        ))}
      </div>

      {/* CTA */}
      <div className="reveal" style={{ textAlign: 'center', marginTop: '60px' }}>
        <a
          href="mailto:arturbaessa18@gmail.com"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '12px',
            background: 'var(--accent)', color: '#0a0a0f',
            padding: '18px 44px', borderRadius: '100px',
            fontWeight: '600', fontSize: '0.9rem',
            textDecoration: 'none', letterSpacing: '0.04em',
            transition: 'all 0.3s',
            boxShadow: '0 8px 40px rgba(200, 169, 110, 0.25)',
          }}
          onMouseOver={e => { e.currentTarget.style.background = 'var(--accent-light)'; e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 16px 60px rgba(200,169,110,0.35)'; }}
          onMouseOut={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 8px 40px rgba(200, 169, 110, 0.25)'; }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2"/>
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
          {t.cta}
        </a>
      </div>
    </section>
  )
}
