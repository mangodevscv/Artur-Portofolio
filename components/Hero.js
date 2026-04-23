'use client'

import { useLang } from '@/contexts/LanguageContext'

const text = {
  pt: {
    location: 'Cabo Verde · Praia',
    role: 'Engenheiro de Sistemas Informáticos',
    desc: 'Especialista em desenvolvimento web, DevOps e automação de processos. Com experiência sólida desde 2017, transformo desafios técnicos em soluções elegantes e escaláveis.',
    btnExp: 'Ver Experiência',
    btnContact: 'Falar comigo',
    connect: 'Conectar',
    since: 'Desde',
  },
  en: {
    location: 'Cape Verde · Praia',
    role: 'Computer Systems Engineer',
    desc: 'Specialist in web development, DevOps and process automation. With solid experience since 2017, I turn technical challenges into elegant and scalable solutions.',
    btnExp: 'View Experience',
    btnContact: 'Talk to me',
    connect: 'Connect',
    since: 'Since',
  },
}

export default function Hero() {
  const { lang } = useLang()
  const t = text[lang]

  return (
    <section
      id="inicio"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '120px 40px 80px',
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
      }}
    >
      <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr auto', gap: '80px', alignItems: 'center' }}>

        {/* Left — text */}
        <div>
          <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px', marginBottom: '28px'
            }}>
              <span style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: '#4ade80', display: 'inline-block',
                boxShadow: '0 0 10px #4ade80',
                animation: 'pulse-ring 2s ease infinite',
              }} />
              <span style={{ color: '#4ade80', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.08em' }}>
                {t.location}
              </span>
            </div>
          </div>

          <h1
            className="animate-fade-up"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 6vw, 5.5rem)',
              fontWeight: '600',
              lineHeight: 1.05,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              animationDelay: '0.2s',
              marginBottom: '12px',
            }}
          >
            Artur<br />
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>de Pina</span>
          </h1>

          <div
            className="animate-fade-up"
            style={{
              animationDelay: '0.35s',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              letterSpacing: '0.2em',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              marginBottom: '32px',
            }}
          >
            {t.role}
          </div>

          <p
            className="animate-fade-up"
            style={{
              animationDelay: '0.45s',
              fontSize: '1.05rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.75,
              maxWidth: '520px',
              fontWeight: '300',
              marginBottom: '48px',
            }}
          >
            {t.desc}
          </p>

          <div className="animate-fade-up" style={{ animationDelay: '0.55s', display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a
              href="#experiencia"
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '10px',
                background: 'var(--accent)', color: '#0a0a0f',
                padding: '14px 32px', borderRadius: '100px',
                fontWeight: '600', fontSize: '0.85rem',
                textDecoration: 'none', letterSpacing: '0.03em',
                transition: 'all 0.3s',
              }}
              onMouseOver={e => { e.currentTarget.style.background = 'var(--accent-light)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(200,169,110,0.3)'; }}
              onMouseOut={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              {t.btnExp}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 13L13 1M13 1H5M13 1V9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a href="#contacto" className="btn-glow" style={{ textDecoration: 'none' }}>
              {t.btnContact}
            </a>
          </div>

          {/* Social links */}
          <div className="animate-fade-up" style={{ animationDelay: '0.65s', display: 'flex', gap: '20px', marginTop: '48px', alignItems: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'var(--font-mono)' }}>
              {t.connect}
            </span>
            <div style={{ width: '40px', height: '1px', background: 'var(--border-strong)' }} />
            <a href="https://linkedin.com/in/arturbaessapina" target="_blank" rel="noopener noreferrer"
               style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', display: 'flex' }}
               onMouseOver={e => e.currentTarget.style.color = 'var(--accent)'}
               onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <a href="mailto:arturbaessa18@gmail.com"
               style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', display: 'flex' }}
               onMouseOver={e => e.currentTarget.style.color = 'var(--accent)'}
               onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
              </svg>
            </a>
            <a href="tel:9807066"
               style={{ color: 'var(--text-secondary)', transition: 'color 0.2s', display: 'flex' }}
               onMouseOver={e => e.currentTarget.style.color = 'var(--accent)'}
               onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.6 1.2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.78a16 16 0 0 0 6 6l.76-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.41 16z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Right — Photo */}
        <div
          className="animate-scale-in hidden lg:block"
          style={{ animationDelay: '0.4s' }}
        >
          <div style={{ position: 'relative' }}>
            {/* Decorative ring */}
            <div style={{
              position: 'absolute', inset: '-16px',
              borderRadius: '50%',
              border: '1px solid var(--border-strong)',
              animation: 'spin 20s linear infinite',
            }} />
            <div style={{
              position: 'absolute', inset: '-32px',
              borderRadius: '50%',
              border: '1px dashed var(--border)',
              animation: 'spin 30s linear infinite reverse',
            }} />

            {/* Photo frame */}
            <div
              className="animate-float"
              style={{
                width: '280px', height: '340px',
                borderRadius: '20px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-strong)',
                overflow: 'hidden',
                position: 'relative',
                boxShadow: '0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(200,169,110,0.1)',
              }}
            >
              <img
                src="/foto.jpg"
                alt="Artur de Pina"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
              />

              {/* Bottom tag */}
              <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                background: 'linear-gradient(to top, rgba(10,10,15,0.95), transparent)',
                padding: '30px 20px 20px',
                textAlign: 'center',
              }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                  Artur de Pina
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--accent)', letterSpacing: '0.15em', marginTop: '4px' }}>
                  {lang === 'pt' ? 'ENGENHEIRO · 8+ ANOS' : 'ENGINEER · 8+ YEARS'}
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div style={{
              position: 'absolute', top: '-20px', right: '-20px',
              background: 'var(--bg-card)', border: '1px solid var(--border-strong)',
              borderRadius: '12px', padding: '10px 16px',
              display: 'flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
              animation: 'float 3s ease-in-out infinite',
              animationDelay: '0.5s',
            }}>
              <span style={{ fontSize: '1.2rem' }}>🚀</span>
              <div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>{t.since}</div>
                <div style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: '600' }}>2017</div>
              </div>
            </div>

            <div style={{
              position: 'absolute', bottom: '-20px', left: '-24px',
              background: 'var(--bg-card)', border: '1px solid var(--border-strong)',
              borderRadius: '12px', padding: '10px 16px',
              display: 'flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.4)',
              animation: 'float 3.5s ease-in-out infinite',
            }}>
              <span style={{ fontSize: '1.2rem' }}>💻</span>
              <div>
                <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Stack</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-primary)', fontWeight: '500' }}>Full Stack</div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Scroll indicator */}
      <div
        className="animate-fade-in"
        style={{
          position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
          animationDelay: '1.2s',
          color: 'var(--text-muted)',
        }}
      >
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
          Scroll
        </span>
        <div style={{
          width: '1px', height: '40px',
          background: 'linear-gradient(to bottom, var(--border-strong), transparent)',
          animation: 'float 2s ease-in-out infinite',
        }} />
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  )
}
