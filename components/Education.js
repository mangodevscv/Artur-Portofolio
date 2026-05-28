'use client'

const education = [
  {
    degree: 'Mestrado em Cibersegurança',
    institution: 'Universidade do Mindelo',
    period: '2025 — Atual',
    status: 'Em curso',
    current: true,
    note: 'Especialização em segurança aplicacional, redes e infraestrutura segura.',
  },
  {
    degree: 'Licenciatura em Engenharia de Sistemas Informáticos',
    institution: 'Universidade Jean Piaget de Cabo Verde',
    period: '2019 — 2023',
    status: 'Concluído',
    current: false,
    note: 'Formação completa em engenharia de software, sistemas e infraestrutura.',
  },
  {
    degree: 'Especialização em Tecnologias IV',
    institution: 'Escola de Negócios e Tecnologias de Cabo Verde',
    period: '2015',
    status: 'Concluído',
    current: false,
    note: 'Base técnica em tecnologias de informação e comunicação.',
  },
]

export default function Education() {
  return (
    <section id="education" className="section-pad">
      <div className="reveal" style={{ marginBottom: '48px' }}>
        <span className="section-label">04 — Formação</span>
        <h2 className="section-title">
          Percurso<br />
          <span style={{ color: '#c8a96e' }}>académico</span>
        </h2>
      </div>

      <div className="edu-timeline reveal">
        {/* Vertical line */}
        <div className="edu-line" />

        <div className="edu-items">
          {education.map((ed, i) => (
            <div key={ed.degree} className="edu-item" data-stagger>
              {/* Dot */}
              <div className={`edu-dot ${ed.current ? 'current' : ''}`} />

              <div
                className="edu-card"
                style={{ borderColor: ed.current ? 'rgba(200,169,110,0.25)' : 'rgba(200,169,110,0.1)' }}
              >
                <div className="edu-card-top">
                  <h3 className="edu-degree">{ed.degree}</h3>
                  <span className={`edu-status ${ed.current ? 'current' : ''}`}>{ed.status}</span>
                </div>
                <div className="edu-institution">{ed.institution}</div>
                <div className="edu-period">{ed.period}</div>
                <p className="edu-note">{ed.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .edu-timeline {
          position: relative;
        }
        .edu-line {
          position: absolute;
          left: 10px; top: 8px; bottom: 8px;
          width: 1px;
          background: linear-gradient(to bottom, #c8a96e, rgba(200,169,110,0.05));
        }
        .edu-items {
          padding-left: 36px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .edu-item { position: relative; }
        .edu-dot {
          position: absolute;
          left: -31px; top: 8px;
          width: 10px; height: 10px;
          border-radius: 50%;
          background: rgba(13,12,10,0.9);
          border: 1px solid rgba(200,169,110,0.3);
        }
        .edu-dot.current {
          background: #c8a96e;
          border-color: #c8a96e;
          box-shadow: 0 0 10px rgba(200,169,110,0.35);
        }
        .edu-card {
          padding: 20px;
          border: 1px solid;
          border-radius: 4px;
          background: rgba(200,169,110,0.03);
          transition: background 0.2s, border-color 0.2s;
        }
        .edu-card:hover { background: rgba(200,169,110,0.06); }
        .edu-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 6px;
        }
        .edu-degree {
          font-family: 'Playfair Display', serif;
          font-size: 17px; font-weight: 700;
          color: #f0ece4; margin: 0;
          flex: 1; min-width: 0;
        }
        .edu-status {
          flex-shrink: 0;
          padding: 3px 9px;
          border-radius: 2px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px; letter-spacing: 0.08em;
          text-transform: uppercase;
          background: rgba(200,169,110,0.06);
          border: 1px solid rgba(200,169,110,0.15);
          color: #705040;
        }
        .edu-status.current {
          background: rgba(200,169,110,0.15);
          border-color: rgba(200,169,110,0.4);
          color: #c8a96e;
        }
        .edu-institution {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; color: #c8a96e;
          letter-spacing: 0.05em; margin-bottom: 3px;
        }
        .edu-period {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; color: #504030;
          margin-bottom: 10px;
        }
        .edu-note {
          font-family: 'Inter', sans-serif;
          font-size: 13px; line-height: 1.6;
          color: #706050; margin: 0;
        }

        @media (min-width: 768px) {
          .edu-line { left: 14px; }
          .edu-items { padding-left: 48px; gap: 28px; }
          .edu-dot { left: -39px; top: 10px; width: 12px; height: 12px; }
          .edu-degree { font-size: 19px; }
          .edu-card { padding: 24px 28px; }
        }
      `}</style>
    </section>
  )
}