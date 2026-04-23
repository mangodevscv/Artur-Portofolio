'use client'

import { useLang } from '@/contexts/LanguageContext'

const content = {
  pt: {
    label: '// 01 sobre mim',
    heading1: 'Construo soluções',
    heading2: 'que fazem diferença',
    p1: 'Engenheiro de Sistemas Informáticos com sólida experiência desde 2017 em suporte técnico, desenvolvimento de aplicações e administração de sistemas.',
    p2: 'Possuo forte conhecimento em DevOps, segurança da informação e metodologias ágeis. Focado em resultados, sou altamente adaptável a mudanças tecnológicas, com excelente capacidade de resolução de problemas e trabalho em equipa.',
    stats: [
      { number: '8+', label: 'Anos de Experiência' },
      { number: '3+', label: 'Empresas' },
      { number: '10+', label: 'Tecnologias' },
      { number: '∞', label: 'Curiosidade' },
    ],
    softLabel: 'COMPETÊNCIAS COMPORTAMENTAIS',
    softSkills: ['Análise crítica', 'Proatividade', 'Autonomia', 'Gestão de tempo', 'Resiliência', 'Espírito de equipa', 'Aprendizagem contínua'],
  },
  en: {
    label: '// 01 about me',
    heading1: 'I build solutions',
    heading2: 'that make a difference',
    p1: 'Computer Systems Engineer with solid experience since 2017 in technical support, application development and system administration.',
    p2: 'I have strong knowledge in DevOps, information security and agile methodologies. Results-oriented, highly adaptable to technological changes, with excellent problem-solving and teamwork skills.',
    stats: [
      { number: '8+', label: 'Years of Experience' },
      { number: '3+', label: 'Companies' },
      { number: '10+', label: 'Technologies' },
      { number: '∞', label: 'Curiosity' },
    ],
    softLabel: 'SOFT SKILLS',
    softSkills: ['Critical thinking', 'Proactivity', 'Autonomy', 'Time management', 'Resilience', 'Team spirit', 'Continuous learning'],
  },
}

export default function About() {
  const { lang } = useLang()
  const t = content[lang]

  return (
    <section
      id="sobre"
      style={{
        padding: '120px 40px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '100px', alignItems: 'start' }}>

        {/* Left */}
        <div className="reveal-left">
          <span className="section-label">{t.label}</span>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
            fontWeight: '600',
            lineHeight: 1.1,
            color: 'var(--text-primary)',
            marginTop: '16px',
            marginBottom: '28px',
            letterSpacing: '-0.02em',
          }}>
            {t.heading1}<br />
            <span style={{ fontStyle: 'italic', color: 'var(--accent)' }}>{t.heading2}</span>
          </h2>

          <p style={{
            fontSize: '1rem', color: 'var(--text-secondary)',
            lineHeight: 1.85, fontWeight: '300', marginBottom: '24px',
          }}>
            {t.p1}
          </p>
          <p style={{
            fontSize: '1rem', color: 'var(--text-secondary)',
            lineHeight: 1.85, fontWeight: '300', marginBottom: '40px',
          }}>
            {t.p2}
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            {['Português', 'English'].map(l => (
              <div key={l} style={{
                padding: '8px 20px',
                border: '1px solid var(--border-strong)',
                borderRadius: '100px',
                fontSize: '0.8rem',
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-mono)',
                display: 'flex', alignItems: 'center', gap: '8px',
              }}>
                <span style={{ fontSize: '0.9rem' }}>{l === 'Português' ? '🇨🇻' : '🇬🇧'}</span>
                {l}
              </div>
            ))}
          </div>
        </div>

        {/* Right — Stats */}
        <div className="reveal-right">
          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px',
          }}>
            {t.stats.map((stat, i) => (
              <div
                key={stat.label}
                className="card"
                style={{
                  padding: '32px 28px',
                  transitionDelay: `${i * 0.1}s`,
                }}
              >
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '3rem',
                  fontWeight: '700',
                  color: 'var(--accent)',
                  lineHeight: 1,
                  marginBottom: '8px',
                }}>
                  {stat.number}
                </div>
                <div style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  letterSpacing: '0.05em',
                  fontWeight: '400',
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* Soft skills */}
          <div className="card" style={{ marginTop: '20px', padding: '28px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', letterSpacing: '0.1em', marginBottom: '16px' }}>
              {t.softLabel}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {t.softSkills.map(s => (
                <span key={s} className="skill-tag">{s}</span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
