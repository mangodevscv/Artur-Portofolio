'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext({ lang: 'pt', toggle: () => {} })

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('pt')

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-lang')
    if (saved === 'en') setLang('en')
  }, [])

  function toggle() {
    setLang(prev => {
      const next = prev === 'pt' ? 'en' : 'pt'
      localStorage.setItem('portfolio-lang', next)
      return next
    })
  }

  return (
    <LanguageContext.Provider value={{ lang, toggle }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
