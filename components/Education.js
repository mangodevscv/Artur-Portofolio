'use client'

import { useLang } from '@/contexts/LanguageContext'

const education = {
  pt: [
    {
      year: '2025 – 2027',
      title: 'Mestrado em Cibersegurança',
      institution: 'Universidade Mindelo',
      icon: '🛡️',
      description: 'Formação avançada em cibersegurança no formato remoto. Término previsto em 2027.',
      badge: 'Em curso',
    },
    {
      year: '2019 – 2023',
      title: 'Licenciatura em Engenharia de Sistemas Informáticos',
      institution: 'Universidade Jean Piaget de Cabo Verde',
      icon: '🎓',
      description: 'Aprofundamento de conhecimentos em diversas áreas da engenharia informática, com sólida base teórica e prática.',
    },
    {
      year: '2015',
      title: 'Especialização em Tecnologias IV',
      institution: 'Escola de Negócios e Tecnologias de Cabo Verde',
      icon: '📡',
      description: 'Formação profissional em redes de sistemas informáticos e computadores — base das primeiras oportunidades profissionais.',
    },
    {
      year: '2015',
      title: 'Projeto de Infraestrutura de Redes',
      institution: 'Escola Secundária Olegário Tavares',
      icon: '🔧',
      description: 'Integrei equipa que projetou e reestruturou toda a infraestrutura de redes informáticas, incluindo substituição de cabos e ativos de rede.',
    },
    {
      year: '2016',
      title: 'Estágio Técnico Informático',
      institution: 'Câmara Municipal Calheta São Miguel',
      icon: '🏛️',
      description: 'Estágio de 3 meses como técnico informático em entidade pública.',
    },
  ],
  en: [
    {
      year: '2025 – 2027',
      title: "Master's in Cybersecurity",
      institution: 'Universidade Mindelo',
      icon: '🛡️',
      description: 'Advanced cybersecurity training in remote format. Expected completion in 2027.',
      badge: 'In progress',
    },
    {
      year: '2019 – 2023',
      title: "Bachelor's in Computer Systems Engineering",
      institution: 'Universidade Jean Piaget de Cabo Verde',
      icon: '🎓',
      description: 'In-depth knowledge across various areas of computer engineering, with a solid theoretical and practical foundation.',
    },
    {
      year: '2015',
      title: 'Specialization in Technologies IV',
      institution: 'Escola de Negócios e Tecnologias de Cabo Verde',
      icon: '📡',
      description: 'Professional training in computer systems and networks — foundation of the first professional opportunities.',
    },
    {
      year: '2015',
      title: 'Network Infrastructure Project',
      institution: 'Escola Secundária Olegário Tavares',
      icon: '🔧',
      description: 'Joined team that designed and restructured the entire computer network infrastructure, including cable and network asset replacement.',
    },
    {
      year: '2016',
      title: 'IT Technical Internship',
      institution: 'Câmara Municipal Calheta São Miguel',
      icon: '🏛️',
      description: '3-month internship as an IT technician in a public entity.',
    },
  ],
}

const ui = {
  pt: { label: '// 04 formação', heading: 'Educação & Formação' },
  en: { label: '// 04 education', heading: 'Education & Training' },
}

export default function Education() {
  const { lang } = useLang()
  const t = ui[lang]
  const data = education[lang]

  return (
    <section
      id="formacao"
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

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
        }}>
          {data.map((item, i) => (
            <div
              key={i}
              className="card reveal"
              style={{
                padding: '32px 28px',
                transitionDelay: `${i * 0.1}s`,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Year badge */}
              <div style={{
                position: 'absolute', top: '20px', right: '20px',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                color: 'var(--accent)',
                letterSpacing: '0.1em',
              }}>
                {item.year}
              </div>

              {item.badge && (
                <div style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: 'rgba(200,169,110,0.1)', border: '1px solid rgba(200,169,110,0.3)',
                  borderRadius: '100px', padding: '3px 10px',
                  fontSize: '0.65rem', fontFamily: 'var(--font-mono)',
                  color: 'var(--accent)', letterSpacing: '0.08em',
                  marginBottom: '14px',
                }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80', boxShadow: '0 0 6px #4ade80' }} />
                  {item.badge}
                </div>
              )}

              <div style={{ fontSize: '2rem', marginBottom: '16px' }}>{item.icon}</div>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.05rem',
                fontWeight: '600',
                color: 'var(--text-primary)',
                lineHeight: 1.3,
                marginBottom: '8px',
                paddingRight: '60px',
              }}>
                {item.title}
              </h3>

              <div style={{
                fontSize: '0.8rem',
                color: 'var(--accent)',
                fontWeight: '500',
                marginBottom: '16px',
              }}>
                {item.institution}
              </div>

              <p style={{
                fontSize: '0.85rem',
                color: 'var(--text-muted)',
                lineHeight: 1.65,
                fontWeight: '300',
              }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
