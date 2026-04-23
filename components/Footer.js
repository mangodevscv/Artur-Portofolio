'use client'

import { useLang } from '@/contexts/LanguageContext'

const availability = {
  pt: 'Cabo Verde · Disponível Remotamente',
  en: 'Cape Verde · Available Remotely',
}

export default function Footer() {
  const { lang } = useLang()

  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '40px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '16px',
      maxWidth: '1200px',
      margin: '0 auto',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1rem',
          fontStyle: 'italic',
          color: 'var(--accent)',
        }}>
          AP
        </span>
        <span style={{
          fontSize: '0.75rem',
          color: 'var(--text-muted)',
          fontFamily: 'var(--font-mono)',
        }}>
          Artur de Pina © {new Date().getFullYear()}
        </span>
      </div>

      <div style={{
        fontSize: '0.75rem',
        color: 'var(--text-muted)',
        fontFamily: 'var(--font-mono)',
        letterSpacing: '0.05em',
      }}>
        {availability[lang]}
      </div>
    </footer>
  )
}
