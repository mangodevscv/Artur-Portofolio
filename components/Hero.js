'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      size: Math.random() * 1.4 + 0.4,
      opacity: Math.random() * 0.35 + 0.08,
    }))

    let animId
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(200,169,110,${p.opacity})`
        ctx.fill()
      })
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section id="home" className="hero-section">
      {/* Particle Canvas */}
      <canvas ref={canvasRef} className="hero-canvas" />

      <div className="hero-container">
        <div className="hero-content">
          {/* Left side - Text content */}
          <div className="hero-text">
            {/* Status badge */}
            <div className="reveal hero-badge">
              <span className="hero-dot" />
              <span className="hero-badge-text">DISPONÍVEL PARA PROJETOS</span>
            </div>

            {/* Name */}
            <h1 className="reveal hero-name">
              Artur<br />
              <span style={{ color: '#c8a96e' }}>de Pina</span>
            </h1>

            {/* Title */}
            <div className="reveal hero-title-row">
              <div className="hero-title-line" />
              <p className="hero-title-text">ENGENHEIRO DE SISTEMAS INFORMÁTICOS</p>
            </div>

            {/* Description */}
            <p className="reveal hero-desc">
              Perfil híbrido entre desenvolvimento de software, automação empresarial,
              DevOps e infraestrutura. Experiência desde 2017 em ambientes corporativos
              críticos, incluindo o setor bancário em Cabo Verde.
            </p>

            {/* CTAs */}
            <div className="reveal hero-ctas">
              <a href="#experience" className="btn-primary">
                VER EXPERIÊNCIA
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
              <a href="#contact" className="btn-secondary">CONTACTAR</a>
            </div>

            {/* Stats */}
            <div className="reveal hero-stats">
              {[
                { num: '8+', label: 'ANOS EXPERIÊNCIA' },
                { num: '3', label: 'PROJETOS PRÓPRIOS' },
                { num: 'MSc', label: 'CIBERSEGURANÇA' },
              ].map((s) => (
                <div key={s.label} className="hero-stat">
                  <div className="hero-stat-num">{s.num}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right side - Photo */}
          <div className="hero-photo">
            <div className="hero-photo-frame">
              <Image
                src="/foto_1.png"
                alt="Artur de Pina"
                width={400}
                height={400}
                priority
                className="hero-photo-img"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll">
        <span className="hero-scroll-text">SCROLL</span>
        <div className="hero-scroll-bar" />
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=JetBrains+Mono:wght@400;700&family=Inter:wght@400;500;600&display=swap');

        .hero-section {
          min-height: 100svh;
          display: flex;
          align-items: center;
          position: relative;
          padding: 0;
          overflow-x: hidden;
          overflow-y: auto;
          background: linear-gradient(135deg, #0d0c0a 0%, #1a1814 100%);
        }
        
        .hero-canvas {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 100%;
          opacity: 0.3;
          z-index: 0;
          pointer-events: none;
        }
        
        .hero-container {
          position: relative;
          z-index: 1;
          width: 100%;
          min-height: 100svh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 80px 40px;
        }
        
        .hero-content {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr auto;
          gap: 60px;
          align-items: center;
        }
        
        .hero-text {
          max-width: 600px;
        }
        
        /* Photo Styles */
        .hero-photo {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .hero-photo-frame {
          position: relative;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid rgba(200,169,110,0.3);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          transition: all 0.3s ease;
        }
        
        .hero-photo-frame:hover {
          transform: scale(1.02);
          border-color: rgba(200,169,110,0.6);
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
        }
        
        .hero-photo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 24px;
          padding: 8px 18px;
          border: 1px solid rgba(200,169,110,0.4);
          background: rgba(0, 0, 0, 0.5);
          backdrop-filter: blur(10px);
          border-radius: 2px;
        }
        
        .hero-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #c8a96e;
          display: inline-block;
          animation: pulse 2s infinite;
        }
        
        .hero-badge-text {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px;
          letter-spacing: 0.15em;
          color: #c8a96e;
          font-weight: 500;
        }
        
        .hero-name {
          font-family: 'Playfair Display', serif;
          font-size: clamp(48px, 8vw, 90px);
          font-weight: 700;
          line-height: 1.0;
          letter-spacing: -0.02em;
          color: #f0ece4;
          margin: 0 0 16px;
          text-shadow: 0 2px 20px rgba(0, 0, 0, 0.5);
        }
        
        .hero-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 24px 0 28px;
          flex-wrap: wrap;
        }
        
        .hero-title-line {
          width: 40px;
          height: 1px;
          background: #c8a96e;
          flex-shrink: 0;
        }
        
        .hero-title-text {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.15em;
          color: #c8a96e;
          margin: 0;
          font-weight: 500;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
        }
        
        .hero-desc {
          font-family: 'Inter', sans-serif;
          font-size: 15px;
          line-height: 1.75;
          color: #e0d8cc;
          margin: 0 0 40px;
          text-shadow: 0 1px 4px rgba(0, 0, 0, 0.4);
        }
        
        .hero-ctas {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 56px;
        }
        
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          background: #c8a96e;
          color: #0d0c0a;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          font-weight: 700;
          text-decoration: none;
          border-radius: 2px;
          transition: all 0.2s;
        }
        
        .btn-primary:hover { 
          background: #d4b87c;
          transform: translateY(-2px);
        }
        
        .btn-secondary {
          display: inline-flex;
          align-items: center;
          padding: 14px 24px;
          background: rgba(0, 0, 0, 0.6);
          backdrop-filter: blur(4px);
          color: #c8a96e;
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          font-weight: 700;
          text-decoration: none;
          border: 1px solid rgba(200,169,110,0.5);
          border-radius: 2px;
          transition: all 0.2s;
        }
        
        .btn-secondary:hover {
          border-color: #c8a96e;
          background: rgba(200,169,110,0.15);
          transform: translateY(-2px);
        }
        
        .hero-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1px;
          background: rgba(200,169,110,0.15);
          border: 1px solid rgba(200,169,110,0.15);
          border-radius: 2px;
          overflow: hidden;
          max-width: 480px;
          backdrop-filter: blur(10px);
        }
        
        .hero-stat {
          padding: 18px 16px;
          background: rgba(0, 0, 0, 0.7);
          text-align: center;
        }
        
        .hero-stat-num {
          font-family: 'Playfair Display', serif;
          font-size: 28px;
          font-weight: 700;
          color: #c8a96e;
          line-height: 1;
          margin-bottom: 6px;
        }
        
        .hero-stat-label {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.1em;
          color: #c8a96e;
          opacity: 0.8;
        }
        
        .hero-scroll {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          z-index: 2;
        }
        
        .hero-scroll-text {
          font-family: 'JetBrains Mono', monospace;
          font-size: 9px;
          letter-spacing: 0.15em;
          color: #c8a96e;
        }
        
        .hero-scroll-bar {
          width: 1px;
          height: 40px;
          background: linear-gradient(to bottom, #c8a96e, transparent);
          animation: fadeDown 1.5s ease infinite;
        }

        /* Mobile Responsive */
        @media (max-width: 968px) {
          .hero-container {
            padding: 60px 24px;
          }
          
          .hero-content {
            grid-template-columns: 1fr;
            gap: 40px;
            text-align: center;
          }
          
          .hero-text {
            max-width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
          }
          
          .hero-title-row {
            justify-content: center;
          }
          
          .hero-desc {
            text-align: center;
          }
          
          .hero-ctas {
            justify-content: center;
          }
          
          .hero-stats {
            margin: 0 auto;
          }
          
          .hero-photo-frame {
            width: 240px;
            height: 240px;
          }
        }

        @media (min-width: 769px) and (max-width: 1200px) {
          .hero-content {
            gap: 40px;
          }
          
          .hero-photo-frame {
            width: 280px;
            height: 280px;
          }
        }

        @keyframes pulse { 
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        
        @keyframes fadeDown {
          0% { opacity: 0; transform: translateY(-10px); }
          50% { opacity: 1; }
          100% { opacity: 0; transform: translateY(10px); }
        }
      `}</style>
    </section>
  )
}