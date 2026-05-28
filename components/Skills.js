'use client'

const skillGroups = [
  {
    label: 'Frontend',
    skills: ['Next.js', 'React', 'JavaScript', 'Power Apps'],
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'Express.js', 'PHP', 'Laravel', 'C# ASP.NET'],
  },
  {
    label: 'Base de Dados',
    skills: ['Oracle Database', 'PostgreSQL', 'Redis', 'SQL Avançado'],
  },
  {
    label: 'DevOps & Infra',
    skills: ['Docker', 'GitHub', 'CI/CD', 'Windows Server', 'Ubuntu Server', 'VPS'],
  },
  {
    label: 'APIs & Integração',
    skills: ['REST APIs', 'ProcessMaker', 'Automação de Processos', 'Integração de Sistemas'],
  },
  {
    label: 'Especialidades',
    skills: ['Desenvolvimento Full Stack', 'DevOps', 'Segurança Aplicacional', 'Cibersegurança'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-pad">
      <div className="reveal" style={{ marginBottom: '48px' }}>
        <span className="section-label">03 — Competências</span>
        <h2 className="section-title">
          Stack técnico &<br />
          <span style={{ color: '#c8a96e' }}>ferramentas</span>
        </h2>
      </div>

      <div className="skills-grid reveal">
        {skillGroups.map((group) => (
          <div key={group.label} className="skill-group" data-stagger>
            <div className="skill-group-label">
              <span className="skill-group-line" />
              {group.label}
            </div>
            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="skills-note reveal">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <p className="skills-note-text">
          Mestrando em <strong style={{ color: '#a08060', fontWeight: 600 }}>Cibersegurança</strong> na
          Universidade do Mindelo (2025–Atual), reforçando o foco em segurança aplicacional e infraestrutura segura.
        </p>
      </div>

      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2px;
          background: rgba(200,169,110,0.08);
          border: 1px solid rgba(200,169,110,0.1);
          border-radius: 4px;
          overflow: hidden;
          margin-bottom: 24px;
        }
        .skill-group {
          padding: 22px 20px;
          background: rgba(13,12,10,0.65);
          transition: background 0.2s;
        }
        .skill-group:hover { background: rgba(200,169,110,0.04); }
        .skill-group-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; letter-spacing: 0.12em;
          color: #c8a96e; text-transform: uppercase;
          margin-bottom: 14px;
          display: flex; align-items: center; gap: 8px;
        }
        .skill-group-line {
          display: inline-block;
          width: 14px; height: 1px;
          background: #c8a96e;
          flex-shrink: 0;
        }
        .skill-tags { display: flex; flex-wrap: wrap; gap: 7px; }
        .skill-tag {
          padding: 6px 11px;
          border: 1px solid rgba(200,169,110,0.15);
          border-radius: 2px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; color: #a08060;
          background: rgba(200,169,110,0.04);
          transition: all 0.15s;
          cursor: default;
        }
        .skill-tag:hover {
          color: #c8a96e;
          border-color: rgba(200,169,110,0.35);
          background: rgba(200,169,110,0.1);
        }
        .skills-note {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 18px 20px;
          border: 1px solid rgba(200,169,110,0.12);
          border-radius: 4px;
          background: rgba(200,169,110,0.03);
        }
        .skills-note svg { flex-shrink: 0; margin-top: 1px; }
        .skills-note-text {
          font-family: 'Inter', sans-serif;
          font-size: 13px; line-height: 1.65;
          color: '#706050';
          color: #706050; margin: 0;
        }

        @media (min-width: 600px) {
          .skills-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (min-width: 960px) {
          .skills-grid { grid-template-columns: 1fr 1fr 1fr; }
        }
      `}</style>
    </section>
  )
}