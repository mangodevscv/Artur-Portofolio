'use client'

export default function About() {
  return (
    <section id="about" className="section-pad">
      <div className="about-grid">
        {/* Left */}
        <div className="reveal-left">
          <span className="section-label">01 — Sobre</span>
          <h2 className="section-title">
            Engenharia que<br />
            <span style={{ color: '#c8a96e' }}>resolve problemas</span><br />
            reais
          </h2>
          <p className="about-text">
            Engenheiro de Sistemas Informáticos com experiência desde 2017 em desenvolvimento
            de aplicações, automação de processos, integração de sistemas e administração
            de infraestrutura.
          </p>
          <p className="about-text" style={{ marginBottom: '28px' }}>
            Perfil híbrido entre desenvolvimento de software, automação empresarial, DevOps e
            infraestrutura — com experiência em ambientes corporativos críticos, incluindo
            o setor bancário em Cabo Verde.
          </p>
          <div className="about-badges">
            {[
              { icon: '📍', text: 'Cabo Verde' },
              { icon: '🇵🇹', text: 'Português — Avançado' },
              { icon: '🇬🇧', text: 'Inglês — Avançado' },
              { icon: '🇫🇷', text: 'Francês — Básico' },
            ].map((b) => (
              <span key={b.text} className="about-badge">
                {b.icon} {b.text}
              </span>
            ))}
          </div>
        </div>

        {/* Right */}
        <div className="reveal-right about-cards">
          {[
            {
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="1.5">
                  <rect x="2" y="3" width="20" height="14" rx="2"/>
                  <polyline points="8 21 12 17 16 21"/>
                </svg>
              ),
              title: 'Desenvolvimento Full Stack',
              desc: 'Next.js, React, Node.js, Laravel, C# ASP.NET — frontend e backend com foco em qualidade e performance.',
            },
            {
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="2" y1="12" x2="22" y2="12"/>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              ),
              title: 'Automação & Integração',
              desc: 'ProcessMaker, bots, REST APIs e workflows automatizados para ambientes empresariais críticos.',
            },
            {
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="1.5">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.71 3.41 2 2 0 0 1 3.68 1.23h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6.13 6.13l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
              ),
              title: 'DevOps & Infraestrutura',
              desc: 'Docker, CI/CD, GitHub Actions, VPS, Windows Server e Ubuntu Server para ambientes de produção.',
            },
            {
              icon: (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              ),
              title: 'Cibersegurança',
              desc: 'Mestrando em Cibersegurança na Universidade do Mindelo, com foco em segurança aplicacional.',
            },
          ].map((item) => (
            <div key={item.title} className="about-card" data-stagger>
              <div style={{ marginTop: '1px', flexShrink: 0 }}>{item.icon}</div>
              <div>
                <h3 className="about-card-title">{item.title}</h3>
                <p className="about-card-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .about-grid {
          display: flex;
          flex-direction: column;
          gap: 48px;
        }
        .about-text {
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          line-height: 1.8;
          color: #8a8070;
          margin: 0 0 16px;
        }
        .about-badges {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .about-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 5px 12px;
          border: 1px solid rgba(200,169,110,0.2);
          border-radius: 2px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.05em;
          color: #a09070;
          background: rgba(200,169,110,0.04);
        }
        .about-cards {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .about-card {
          display: flex;
          gap: 14px;
          padding: 18px;
          border: 1px solid rgba(200,169,110,0.12);
          border-radius: 4px;
          background: rgba(200,169,110,0.03);
          transition: border-color 0.2s, background 0.2s;
        }
        .about-card:hover {
          border-color: rgba(200,169,110,0.3);
          background: rgba(200,169,110,0.06);
        }
        .about-card-title {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          font-weight: 700;
          color: #d4c4a0;
          margin: 0 0 5px;
          letter-spacing: 0.04em;
        }
        .about-card-desc {
          font-family: 'Inter', sans-serif;
          font-size: 13px;
          line-height: 1.6;
          color: #706050;
          margin: 0;
        }
        @media (min-width: 900px) {
          .about-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 72px;
            align-items: start;
          }
        }
      `}</style>
    </section>
  )
}