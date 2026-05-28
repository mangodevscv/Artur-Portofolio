'use client'

import { useState } from 'react'

const experiences = [
  {
    id: 'ecobank',
    company: 'Ecobank Cabo Verde',
    role: 'Suporte IT & Aplicações',
    period: 'Jan 2024 — Atual',
    type: 'Full-time',
    sector: 'Bancário',
    tech: ['ProcessMaker', 'PHP', 'JavaScript', 'C# ASP.NET', 'Laravel', 'Oracle DB', 'REST API', 'Next.js', 'Power Apps', 'Windows Server'],
    achievements: [
      'Automatização do processo de cobrança de produtos e serviços utilizando ProcessMaker, PHP e integrações internas.',
      'Desenvolvimento de aplicação corporativa para gestão de faturas em C# ASP.NET com geração de XML para o regulador.',
      'Desenvolvimento de bots para automação de processamento de faturas e tarefas operacionais.',
      'Desenvolvimento de simulador de crédito em Next.js.',
      'Integração entre sistemas via REST APIs e consultas SQL avançadas em Oracle Database.',
      'Administração de servidores Windows Server e desenvolvimento com Microsoft Power Apps.',
    ],
  },
  {
    id: 'belezarte',
    company: 'Belezarte.cv',
    role: 'Fundador & Engenheiro Full Stack',
    period: '2025 — Atual',
    type: 'Projeto Independente',
    sector: 'Marketplace / Estética',
    tech: ['Next.js', 'Express.js', 'PostgreSQL', 'Redis', 'Docker', 'VPS', 'GitHub Actions'],
    achievements: [
      'Marketplace digital para o setor de estética e beleza em Cabo Verde.',
      'Frontend em Next.js e backend em Express.js com arquitetura full stack.',
      'Dockerização da aplicação e gestão de VPS em produção.',
      'Modelagem de base de dados PostgreSQL e cache com Redis.',
      'CI/CD com GitHub Actions e versionamento completo.',
    ],
  },
  {
    id: 'knowcv',
    company: 'Know CV',
    role: 'Engenheiro Full Stack',
    period: 'Atual',
    type: 'Projeto Independente',
    sector: 'Turismo Digital',
    tech: ['Next.js', 'Node.js', 'PostgreSQL', 'REST APIs'],
    achievements: [
      'Plataforma digital para promoção do turismo em Cabo Verde.',
      'Sistema de reservas e experiências turísticas com perfis de agentes.',
      'Gestão de hotéis e locais turísticos com upload de imagens e vídeos.',
      'Sistema de avaliações e comentários integrado.',
    ],
  },
  {
    id: 'cvinnovation',
    company: 'CV Innovation',
    role: 'Programador Full Stack',
    period: '2023',
    type: 'Full-time',
    sector: 'Tecnologia',
    tech: ['Node.js', 'Next.js', 'REST APIs', 'GitHub'],
    achievements: [
      'Desenvolvimento de interfaces modernas com foco em UX.',
      'Backend seguro com criação e validação de APIs REST.',
      'Integração entre sistemas e versionamento com GitHub e CI/CD.',
    ],
  },
  {
    id: 'record',
    company: 'Record TV Cabo Verde',
    role: 'Técnico Informático',
    period: '2017 — 2024',
    type: 'Full-time',
    sector: 'Media / Broadcasting',
    tech: ['Windows Server', 'Ubuntu Server', 'Redes LAN', 'Hardware', 'Suporte Técnico'],
    achievements: [
      'Administração de servidores Windows Server e Ubuntu em ambiente 24/7.',
      'Gestão de infraestrutura de rede local e suporte hardware/software.',
      'Manutenção de ambientes corporativos críticos de broadcasting.',
    ],
  },
]

function ExpContent({ exp }) {
  return (
    <div className="exp-content">
      <div className="exp-header">
        <div>
          <h3 className="exp-role">{exp.role}</h3>
          <div className="exp-company">{exp.company}</div>
          <div className="exp-period">{exp.period}</div>
        </div>
        <div className="exp-meta">
          <span className="exp-type-badge">{exp.type}</span>
          <div className="exp-sector">{exp.sector}</div>
        </div>
      </div>

      <div className="exp-divider" />

      <ul className="exp-list">
        {exp.achievements.map((a, i) => (
          <li key={i} className="exp-item">
            <span className="exp-bullet">▸</span>
            {a}
          </li>
        ))}
      </ul>

      <div className="exp-tech-wrap">
        <div className="exp-tech-label">Tecnologias</div>
        <div className="exp-tech-tags">
          {exp.tech.map((t) => (
            <span key={t} className="exp-tag">{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  const [active, setActive] = useState('ecobank')
  const [openAccordion, setOpenAccordion] = useState('ecobank')
  const exp = experiences.find((e) => e.id === active)

  return (
    <section id="experience" className="section-pad">
      <div className="reveal" style={{ marginBottom: '48px' }}>
        <span className="section-label">02 — Experiência</span>
        <h2 className="section-title">
          Trajetória<br />
          <span style={{ color: '#c8a96e' }}>profissional</span>
        </h2>
      </div>

      {/* Mobile: accordion */}
      <div className="exp-accordion">
        {experiences.map((e) => (
          <div key={e.id} className="accordion-item reveal">
            <button
              className={`accordion-trigger ${openAccordion === e.id ? 'open' : ''}`}
              onClick={() => setOpenAccordion(openAccordion === e.id ? null : e.id)}
            >
              <div>
                <div className="accordion-company">{e.company}</div>
                <div className="accordion-role">{e.role}</div>
              </div>
              <svg
                width="16" height="16"
                viewBox="0 0 24 24" fill="none"
                stroke="#c8a96e" strokeWidth="2"
                style={{
                  transform: openAccordion === e.id ? 'rotate(180deg)' : 'none',
                  transition: 'transform 0.25s',
                  flexShrink: 0,
                }}
              >
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </button>
            {openAccordion === e.id && <ExpContent exp={e} />}
          </div>
        ))}
      </div>

      {/* Desktop: sidebar tabs */}
      <div className="exp-tabs reveal">
        <div className="exp-sidebar">
          {experiences.map((e) => (
            <button
              key={e.id}
              onClick={() => setActive(e.id)}
              className={`exp-tab-btn ${active === e.id ? 'active' : ''}`}
            >
              <div className="exp-tab-company">{e.company}</div>
              <div className="exp-tab-period">{e.period}</div>
            </button>
          ))}
        </div>
        <ExpContent exp={exp} />
      </div>

      <style>{`
        /* Mobile accordion */
        .exp-accordion { display: flex; flex-direction: column; gap: 2px; }
        .exp-tabs { display: none; }

        .accordion-item {
          border: 1px solid rgba(200,169,110,0.12);
          border-radius: 4px;
          overflow: hidden;
          background: rgba(13,12,10,0.5);
        }
        .accordion-trigger {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          padding: 16px 18px;
          background: none; border: none;
          cursor: pointer;
          text-align: left;
          transition: background 0.15s;
        }
        .accordion-trigger.open,
        .accordion-trigger:hover { background: rgba(200,169,110,0.05); }
        .accordion-company {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px; font-weight: 700;
          color: #c8a96e; letter-spacing: 0.04em;
          margin-bottom: 2px;
        }
        .accordion-role {
          font-family: 'Inter', sans-serif;
          font-size: 13px; color: #806050;
        }

        /* Shared content styles */
        .exp-content {
          padding: 20px 18px 24px;
          border-top: 1px solid rgba(200,169,110,0.08);
        }
        .exp-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 12px;
        }
        .exp-role {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700;
          color: #f0ece4; margin: 0 0 4px;
        }
        .exp-company {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px; color: #c8a96e;
          letter-spacing: 0.06em; margin-bottom: 2px;
        }
        .exp-period {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; color: #504030;
          letter-spacing: 0.06em;
        }
        .exp-meta { text-align: right; }
        .exp-type-badge {
          display: inline-block;
          padding: 3px 10px;
          border: 1px solid rgba(200,169,110,0.25);
          border-radius: 2px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px; letter-spacing: 0.08em;
          color: #a08060; text-transform: uppercase;
          margin-bottom: 4px;
        }
        .exp-sector {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; color: '#605040';
          color: #504030;
        }
        .exp-divider {
          height: 1px;
          background: rgba(200,169,110,0.1);
          margin: 14px 0;
        }
        .exp-list {
          list-style: none; padding: 0; margin: 0 0 20px;
        }
        .exp-item {
          display: flex; gap: 10px;
          font-family: 'Inter', sans-serif;
          font-size: 13px; line-height: 1.65;
          color: #806050; margin-bottom: 8px;
        }
        .exp-bullet { color: #c8a96e; margin-top: 2px; flex-shrink: 0; }
        .exp-tech-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px; letter-spacing: 0.1em;
          color: #504030; text-transform: uppercase;
          margin-bottom: 8px;
        }
        .exp-tech-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .exp-tag {
          padding: 4px 9px;
          background: rgba(200,169,110,0.08);
          border: 1px solid rgba(200,169,110,0.15);
          border-radius: 2px;
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; color: #c8a96e;
        }

        /* Desktop */
        @media (min-width: 800px) {
          .exp-accordion { display: none; }
          .exp-tabs {
            display: grid;
            grid-template-columns: 260px 1fr;
            gap: 2px;
            background: rgba(200,169,110,0.08);
            border: 1px solid rgba(200,169,110,0.1);
            border-radius: 4px;
            overflow: hidden;
          }
          .exp-sidebar {
            background: rgba(13,12,10,0.7);
            padding: 8px;
            display: flex;
            flex-direction: column;
          }
          .exp-tab-btn {
            width: 100%; text-align: left;
            padding: 14px 12px;
            background: transparent; border: none;
            border-left: 2px solid transparent;
            cursor: pointer;
            transition: all 0.15s;
            border-radius: 0 2px 2px 0;
            margin-bottom: 2px;
          }
          .exp-tab-btn.active {
            background: rgba(200,169,110,0.1);
            border-left-color: #c8a96e;
          }
          .exp-tab-btn:hover:not(.active) { background: rgba(200,169,110,0.04); }
          .exp-tab-company {
            font-family: 'JetBrains Mono', monospace;
            font-size: 11px; font-weight: 700;
            letter-spacing: 0.04em;
            margin-bottom: 2px;
            transition: color 0.15s;
          }
          .exp-tab-btn.active .exp-tab-company { color: #c8a96e; }
          .exp-tab-btn:not(.active) .exp-tab-company { color: #806040; }
          .exp-tab-period {
            font-family: 'Inter', sans-serif;
            font-size: 11px; color: #504030;
          }
          .exp-tabs > .exp-content {
            background: rgba(13,12,10,0.5);
            padding: 32px 36px;
            border-top: none;
          }
          .exp-role { font-size: 22px; }
          .exp-item { font-size: 14px; }
        }
      `}</style>
    </section>
  )
}