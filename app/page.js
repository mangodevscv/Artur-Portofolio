'use client'

import { useEffect, useRef } from 'react'
import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Education from '@/components/Education'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Home() {
  useEffect(() => {
    // Intersection Observer for scroll reveals
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            // Add staggered delay for children
            const children = entry.target.querySelectorAll('[data-stagger]')
            children.forEach((child, i) => {
              child.style.transitionDelay = `${i * 0.1}s`
              child.classList.add('visible')
            })
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <main className="grain relative min-h-screen bg-grid">
      {/* Ambient background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          style={{
            position: 'absolute', top: '5%', left: '10%',
            width: '500px', height: '500px',
            background: 'radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%)',
            borderRadius: '50%', filter: 'blur(40px)',
          }}
        />
        <div
          style={{
            position: 'absolute', bottom: '20%', right: '5%',
            width: '400px', height: '400px',
            background: 'radial-gradient(circle, rgba(200,169,110,0.04) 0%, transparent 70%)',
            borderRadius: '50%', filter: 'blur(60px)',
          }}
        />
        <div
          style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
            width: '800px', height: '400px',
            background: 'radial-gradient(ellipse, rgba(200,169,110,0.02) 0%, transparent 70%)',
            borderRadius: '50%', filter: 'blur(80px)',
          }}
        />
      </div>

      <Nav />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />
      <Footer />
    </main>
  )
}
