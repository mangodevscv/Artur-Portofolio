'use client'

import { useEffect, useRef } from 'react'
import { useLang } from '@/contexts/LanguageContext'

const skillGroups = {
  pt: [
    {
      category: 'Frontend & Backend',
      icon: '⚡',
      skills: [
        { name: 'JavaScript / TypeScript', level: 90 },
        { name: 'Node.js / Express.js', level: 88 },
        { name: 'Next.js / React', level: 85 },
        { name: 'PHP / Laravel', level: 85 },
        { name: 'C# / ASP.NET', level: 78 },
      ],
    },
    {
      category: 'DevOps & Infraestrutura',
      icon: '🛡️',
      skills: [
        { name: 'Windows Server', level: 88 },
        { name: 'Ubuntu / Linux', level: 85 },
        { name: 'Docker', level: 75 },
        { name: 'REST API Integration', level: 90 },
        { name: 'Power Apps / Microsoft 365', level: 80 },
      ],
    },
    {
      category: 'Bases de Dados',
      icon: '🗄️',
      skills: [
        { name: 'Oracle', level: 82 },
        { name: 'MySQL', level: 85 },
        { name: 'PostgreSQL', level: 75 },
        { name: 'Redis', level: 70 },
      ],
    },
    {
      category: 'Outras Competências',
      icon: '🤖',
      skills: [
        { name: 'Cibersegurança', level: 80 },
        { name: 'Machine Learning / IA', level: 68 },
        { name: 'Scrum / Kanban', level: 85 },
        { name: 'Processmaker BPM', level: 80 },
      ],
    },
  ],
  en: [
    {
      category: 'Frontend & Backend',
      icon: '⚡',
      skills: [
        { name: 'JavaScript / TypeScript', level: 90 },
        { name: 'Node.js / Express.js', level: 88 },
        { name: 'Next.js / React', level: 85 },
        { name: 'PHP / Laravel', level: 85 },
        { name: 'C# / ASP.NET', level: 78 },
      ],
    },
    {
      category: 'DevOps & Infrastructure',
      icon: '🛡️',
      skills: [
        { name: 'Windows Server', level: 88 },
        { name: 'Ubuntu / Linux', level: 85 },
        { name: 'Docker', level: 75 },
        { name: 'REST API Integration', level: 90 },
        { name: 'Power Apps / Microsoft 365', level: 80 },
      ],
    },
    {
      category: 'Databases',
      icon: '🗄️',
      skills: [
        { name: 'Oracle', level: 82 },
        { name: 'MySQL', level: 85 },
        { name: 'PostgreSQL', level: 75 },
        { name: 'Redis', level: 70 },
      ],
    },
    {
      category: 'Other Skills',
      icon: '🤖',
      skills: [
        { name: 'Cybersecurity', level: 80 },
        { name: 'Machine Learning / AI', level: 68 },
        { name: 'Scrum / Kanban', level: 85 },
        { name: 'Processmaker BPM', level: 80 },
      ],
    },
  ],
}

const ui = {
  pt: { label: '// 03 competências técnicas', heading: 'Stack & Ferramentas', addTech: 'TECNOLOGIAS ADICIONAIS' },
  en: { label: '// 03 technical skills', heading: 'Stack & Tools', addTech: 'ADDITIONAL TECHNOLOGIES' },
}

function SkillBar({ name, level, delay = 0 }) {
  const barRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && barRef.current) {
            setTimeout(() => {
              if (barRef.current) {
                barRef.current.style.width = `${level}%`
              }
            }, delay)
          }
        })
      },
      { threshold: 0.3 }
    )
    if (barRef.current) observer.observe(barRef.current.parentElement)
    return () => observer.disconnect()
  }, [level, delay])

  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '400' }}>{name}</span>
        <span style={{ fontSize: '0.7rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>{level}%</span>
      </div>
      <div style={{
        height: '3px', background: 'var(--border)', borderRadius: '100px', overflow: 'hidden',
      }}>
        <div
          ref={barRef}
          style={{
            height: '100%', width: '0%',
            background: 'linear-gradient(90deg, var(--accent), var(--accent-light))',
            borderRadius: '100px',
            transition: `width 1.2s cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
            boxShadow: '0 0 10px rgba(200, 169, 110, 0.4)',
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const { lang } = useLang()
  const t = ui[lang]
  const groups = skillGroups[lang]

  return (
    <section
      id="competencias"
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
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
      }}>
        {groups.map((group, gi) => (
          <div
            key={group.category}
            className="card reveal"
            style={{ padding: '32px 28px', transitionDelay: `${gi * 0.1}s` }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '28px' }}>
              <span style={{ fontSize: '1.3rem' }}>{group.icon}</span>
              <h3 style={{
                fontSize: '0.85rem',
                color: 'var(--text-primary)',
                fontWeight: '600',
                letterSpacing: '0.02em',
              }}>
                {group.category}
              </h3>
            </div>
            {group.skills.map((skill, si) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                level={skill.level}
                delay={si * 120}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Tech cloud */}
      <div className="reveal" style={{ marginTop: '60px', textAlign: 'center' }}>
        <div style={{
          padding: '40px',
          border: '1px solid var(--border)',
          borderRadius: '20px',
          background: 'var(--bg-card)',
        }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.2em', marginBottom: '24px' }}>
            {t.addTech}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
            {['HTML5', 'CSS3', 'Git', 'VPS Deploy', 'SSH', 'Nginx', 'Processmaker', 'Active Directory', 'VLANS', 'TCP/IP'].map(tech => (
              <span key={tech} className="skill-tag" style={{ fontSize: '0.75rem', padding: '6px 16px' }}>
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
