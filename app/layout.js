import { DM_Sans, DM_Mono, Playfair_Display } from 'next/font/google'
import './globals.css'
import { LanguageProvider } from '@/contexts/LanguageContext'

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['300', '400', '500'],
})

export const metadata = {
  title: 'Artur de Pina — Engenheiro de Sistemas Informáticos',
  description: 'Portfolio profissional de Artur de Pina, Engenheiro de Sistemas Informáticos com experiência desde 2017.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt" className={`${dmSans.variable} ${playfair.variable} ${dmMono.variable}`}>
      <body><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  )
}
