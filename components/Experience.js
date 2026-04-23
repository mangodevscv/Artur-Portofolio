'use client'

import { useLang } from '@/contexts/LanguageContext'

const experiences = {
  pt: [
    {
      period: 'Jan 2024 – Presente',
      role: 'Suporte IT e Aplicações',
      company: 'Ecobank Cabo Verde',
      type: 'Tempo Integral',
      current: true,
      description: 'Foco em desenvolvimento de aplicativos e soluções de automatização de processos e tarefas em ambiente bancário.',
      highlights: [
        'Suporte hardware, software, redes e administração de servidores Windows Server (cloud incluso)',
        'Soluções automatizadas com Processmaker (JavaScript, PHP, HTML)',
        'Desenvolvimento de aplicativos em C# com .NET e PHP com Laravel',
        'Integração de sistemas via REST API',
        'Consultas SQL avançadas em Oracle',
        'Desenvolvimento em Power Apps Microsoft',
      ],
      tags: ['C#', '.NET', 'Laravel', 'PHP', 'Oracle', 'REST API', 'Power Apps', 'Windows Server'],
    },
    {
      period: '2025',
      role: 'Fundador & Desenvolvedor',
      company: 'Belezarte',
      type: 'Projeto Independente',
      current: false,
      description: 'Desenvolvimento completo de um sistema de Marketplace específico para o setor de estética.',
      highlights: [
        'Análise e levantamento de requisitos',
        'Frontend com Next.js',
        'Backend com Express.js',
        'Dockerização completa da aplicação',
        'Base de dados com PostgreSQL e Redis',
        'Deploy em VPS com Ubuntu',
      ],
      tags: ['Next.js', 'Express.js', 'Docker', 'PostgreSQL', 'Redis', 'Ubuntu VPS'],
    },
    {
      period: '2023',
      role: 'Programador',
      company: 'CV Innovation',
      type: 'Projeto',
      current: false,
      description: 'Desenvolvimento frontend e backend numa solução inovadora aplicando as melhores práticas de UX e segurança.',
      highlights: [
        'Frontend com técnicas de UX aplicadas',
        'Backend com foco em segurança',
        'Criação e validação de APIs',
        'Integração com sistemas externos',
      ],
      tags: ['Node.js', 'Next.js', 'UX', 'API Design', 'Security'],
    },
    {
      period: '2017 – 2024',
      role: 'Técnico Informático',
      company: 'Record TV',
      type: 'Tempo Integral',
      current: false,
      description: 'Cargo de suporte técnico em ambiente de media, com responsabilidades crescentes ao longo de 7 anos.',
      highlights: [
        'Suporte hardware e software',
        'Administração de servidores Ubuntu e Windows Server',
        'Administração de infraestrutura de rede local',
      ],
      tags: ['Ubuntu', 'Windows Server', 'Networking', 'Hardware', 'IT Support'],
    },
  ],
  en: [
    {
      period: 'Jan 2024 – Present',
      role: 'IT & Applications Support',
      company: 'Ecobank Cabo Verde',
      type: 'Full Time',
      current: true,
      description: 'Focus on application development and process automation solutions in a banking environment.',
      highlights: [
        'Hardware, software, network support and Windows Server administration (cloud included)',
        'Automated solutions with Processmaker (JavaScript, PHP, HTML)',
        'Application development in C# with .NET and PHP with Laravel',
        'System integration via REST API',
        'Advanced SQL queries in Oracle',
        'Development in Microsoft Power Apps',
      ],
      tags: ['C#', '.NET', 'Laravel', 'PHP', 'Oracle', 'REST API', 'Power Apps', 'Windows Server'],
    },
    {
      period: '2025',
      role: 'Founder & Developer',
      company: 'Belezarte',
      type: 'Independent Project',
      current: false,
      description: 'Full development of a Marketplace system specific to the beauty and aesthetics sector.',
      highlights: [
        'Requirements analysis and gathering',
        'Frontend with Next.js',
        'Backend with Express.js',
        'Full application dockerization',
        'Database with PostgreSQL and Redis',
        'Deploy on Ubuntu VPS',
      ],
      tags: ['Next.js', 'Express.js', 'Docker', 'PostgreSQL', 'Redis', 'Ubuntu VPS'],
    },
    {
      period: '2023',
      role: 'Programmer',
      company: 'CV Innovation',
      type: 'Project',
      current: false,
      description: 'Frontend and backend development in an innovative solution applying best UX and security practices.',
      highlights: [
        'Frontend with applied UX techniques',
        'Security-focused backend',
        'API creation and validation',
        'Integration with external systems',
      ],
      tags: ['Node.js', 'Next.js', 'UX', 'API Design', 'Security'],
    },
    {
      period: '2017 – 2024',
      role: 'IT Technician',
      company: 'Record TV',
      type: 'Full Time',
      current: false,
      description: 'Technical support role in a media environment, with growing responsibilities over 7 years.',
      highlights: [
        'Hardware and software support',
        'Ubuntu and Windows Server administration',
        'Local network infrastructure administration',
      ],
      tags: ['Ubuntu', 'Windows Server', 'Networking', 'Hardware', 'IT Support'],
    },
  ],
}

const ui = {
  pt: { label: '// 02 experiência', heading: 'Percurso Profissional', current: 'ATUAL' },
  en: { label: '// 02 experience', heading: 'Professional Journey', current: 'CURRENT' },
}

export default function Experience() {
  const { lang } = useLang()
  const t = ui[lang]
  const data = experiences[lang]

  return (
    <section
      id="experiencia"
      style={{
        padding: '120px 40px',
        background: 'rgba(255,255,255,0.01)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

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
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {data.map((exp, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                display: 'grid',
                gridTemplateColumns: '180px 40px 1fr',
                gap: '0 24px',
                transitionDelay: `${i * 0.12}s`,
              }}
            >
              {/* Date */}
              <div style={{
                paddingTop: '6px', paddingBottom: '40px',
                textAlign: 'right',
              }}>
                <div style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  color: exp.current ? 'var(--accent)' : 'var(--text-muted)',
                  letterSpacing: '0.08em',
                  lineHeight: 1.4,
                }}>
                  {exp.period}
                </div>
                <div style={{
                  marginTop: '4px',
                  fontSize: '0.65rem',
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-mono)',
                }}>
                  {exp.type}
                </div>
              </div>

              {/* Timeline */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div className={exp.current ? 'timeline-dot' : ''} style={
                  exp.current ? {} : {
                    width: '10px', height: '10px', borderRadius: '50%',
                    border: '2px solid var(--border-strong)',
                    background: 'var(--bg)', flexShrink: 0,
                    marginTop: '2px',
                  }
                } />
                {i < data.length - 1 && (
                  <div className="timeline-line" style={{ flex: 1, minHeight: '60px' }} />
                )}
              </div>

              {/* Content */}
              <div style={{ paddingBottom: '48px' }}>
                <div
                  className="card"
                  style={{
                    padding: '28px 32px',
                    marginBottom: '0',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                      <h3 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.25rem',
                        fontWeight: '600',
                        color: 'var(--text-primary)',
                        marginBottom: '4px',
                      }}>
                        {exp.role}
                      </h3>
                      <div style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: '500' }}>
                        {exp.company}
                      </div>
                    </div>
                    {exp.current && (
                      <span style={{
                        padding: '4px 12px',
                        background: 'rgba(74, 222, 128, 0.1)',
                        border: '1px solid rgba(74, 222, 128, 0.3)',
                        borderRadius: '100px',
                        fontSize: '0.65rem',
                        color: '#4ade80',
                        fontFamily: 'var(--font-mono)',
                        letterSpacing: '0.1em',
                        whiteSpace: 'nowrap',
                      }}>
                        {t.current}
                      </span>
                    )}
                  </div>

                  <p style={{
                    fontSize: '0.9rem', color: 'var(--text-secondary)',
                    lineHeight: 1.7, marginBottom: '20px', fontWeight: '300',
                  }}>
                    {exp.description}
                  </p>

                  <ul style={{ listStyle: 'none', padding: 0, marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {exp.highlights.map((h, j) => (
                      <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        <span style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '5px', fontSize: '0.5rem' }}>◆</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {exp.tags.map(tag => (
                      <span key={tag} className="skill-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
