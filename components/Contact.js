'use client'

import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value })
  }

  return (
    <section id="contact" className="section-pad">
      <div className="reveal" style={{ marginBottom: '48px' }}>
        <span className="section-label">05 — Contacto</span>
        <h2 className="section-title">
          Vamos trabalhar<br />
          <span style={{ color: '#c8a96e' }}>juntos?</span>
        </h2>
      </div>

      <div className="contact-grid">
        {/* Info */}
        <div className="reveal-left contact-info">
          <p className="contact-desc">
            Disponível para projetos de desenvolvimento, automação, integração de sistemas
            ou consultoria técnica. Baseado em Cabo Verde, com disponibilidade para colaboração remota.
          </p>

          <div className="contact-details">
            {[
              {
                icon: (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                ),
                label: 'Localização',
                value: 'Cabo Verde',
              },
              {
                icon: (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                ),
                label: 'Email',
                value: 'artur.depina@email.cv',
              },
              {
                icon: (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="1.5">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                    <rect x="2" y="9" width="4" height="12"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                ),
                label: 'LinkedIn',
                value: 'linkedin.com/in/artur-de-pina',
              },
              {
                icon: (
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="1.5">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                  </svg>
                ),
                label: 'GitHub',
                value: 'github.com/artur-depina',
              },
            ].map((item) => (
              <div key={item.label} className="contact-detail-row">
                <div className="contact-detail-icon">{item.icon}</div>
                <div>
                  <div className="contact-detail-label">{item.label}</div>
                  <div className="contact-detail-value">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="reveal-right contact-form-wrap">
          {sent ? (
            <div className="contact-success">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#c8a96e" strokeWidth="1.5">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                <polyline points="22 4 12 14.01 9 11.01"/>
              </svg>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: '20px', color: '#f0ece4', margin: '16px 0 8px' }}>
                Mensagem enviada!
              </h3>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '14px', color: '#8a8070', margin: 0 }}>
                Entrarei em contacto brevemente.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              {[
                { id: 'name', label: 'Nome', type: 'text', placeholder: 'O seu nome' },
                { id: 'email', label: 'Email', type: 'email', placeholder: 'arturbaessa18@gmail.com' },
              ].map((f) => (
                <div key={f.id} className="form-group">
                  <label htmlFor={f.id} className="form-label">{f.label}</label>
                  <input
                    id={f.id}
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.id]}
                    onChange={handleChange}
                    required
                    className="form-input"
                  />
                </div>
              ))}

              <div className="form-group">
                <label htmlFor="message" className="form-label">Mensagem</label>
                <textarea
                  id="message"
                  placeholder="Descreva o seu projeto ou necessidade..."
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  required
                  className="form-input form-textarea"
                />
              </div>

              <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                Enviar Mensagem
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        .contact-grid {
          display: flex;
          flex-direction: column;
          gap: 40px;
        }
        .contact-desc {
          font-family: 'Inter', sans-serif;
          font-size: 15px; line-height: 1.8;
          color: #8a8070; margin: 0 0 28px;
        }
        .contact-details { display: flex; flex-direction: column; gap: 16px; }
        .contact-detail-row {
          display: flex; align-items: center; gap: 12px;
        }
        .contact-detail-icon {
          width: 34px; height: 34px;
          border: 1px solid rgba(200,169,110,0.2);
          border-radius: 2px;
          display: flex; align-items: center; justify-content: center;
          background: rgba(200,169,110,0.05);
          flex-shrink: 0;
        }
        .contact-detail-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px; letter-spacing: 0.08em;
          color: #504030; text-transform: uppercase;
          margin-bottom: 2px;
        }
        .contact-detail-value {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px; color: #a08060;
        }
        .contact-form { display: flex; flex-direction: column; gap: 16px; }
        .form-group { display: flex; flex-direction: column; gap: 6px; }
        .form-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px; letter-spacing: 0.1em;
          color: '#605040';
          color: #605040; text-transform: uppercase;
        }
        .form-input {
          width: 100%; box-sizing: border-box;
          padding: 11px 14px;
          background: rgba(200,169,110,0.04);
          border: 1px solid rgba(200,169,110,0.15);
          border-radius: 2px;
          color: #d4c4a0;
          font-family: 'Inter', sans-serif;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s;
        }
        .form-input:focus { border-color: rgba(200,169,110,0.5); }
        .form-textarea { resize: vertical; }
        .contact-success {
          display: flex; flex-direction: column; align-items: center;
          justify-content: center;
          padding: 48px 24px;
          border: 1px solid rgba(200,169,110,0.15);
          border-radius: 4px;
          background: rgba(200,169,110,0.03);
          text-align: center;
          min-height: 240px;
        }

        @media (min-width: 860px) {
          .contact-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2px;
            background: rgba(200,169,110,0.08);
            border: 1px solid rgba(200,169,110,0.1);
            border-radius: 4px;
            overflow: hidden;
          }
          .contact-info {
            background: rgba(13,12,10,0.75);
            padding: 40px 36px;
          }
          .contact-form-wrap {
            background: rgba(13,12,10,0.5);
            padding: 40px 36px;
          }
        }
      `}</style>
    </section>
  )
}