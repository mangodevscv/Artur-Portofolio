'use client'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        A<span style={{ color: '#c8a96e' }}>.</span>Pina
      </div>
      <p className="footer-copy">
        © {new Date().getFullYear()} Artur de Pina — Engenheiro de Sistemas Informáticos
      </p>
      <div className="footer-location">
        <span className="footer-dot" />
        Cabo Verde
      </div>

      <style>{`
        .footer {
          padding: 28px 20px;
          border-top: 1px solid rgba(200,169,110,0.1);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          text-align: center;
        }
        .footer-logo {
          font-family: 'Playfair Display', serif;
          font-size: 16px; font-weight: 700;
          color: #f0ece4;
        }
        .footer-copy {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; letter-spacing: 0.07em;
          color: #403020; margin: 0;
        }
        .footer-location {
          font-family: 'JetBrains Mono', monospace;
          font-size: 10px; letter-spacing: 0.06em;
          color: #504030;
          display: flex; align-items: center; gap: 6px;
        }
        .footer-dot {
          width: 5px; height: 5px;
          border-radius: 50%;
          background: #c8a96e;
          display: inline-block;
        }

        @media (min-width: 600px) {
          .footer {
            flex-direction: row;
            justify-content: space-between;
            padding: 28px 32px;
            text-align: left;
          }
        }
      `}</style>
    </footer>
  )
}