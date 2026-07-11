import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Blogs from './pages/Blogs'
import BlogPost from './pages/BlogPost'
import './App.css'

/** Scroll to #hash targets after route changes; otherwise return to top. */
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      // allow the destination page to paint first
      const t = setTimeout(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}

/** Gentle scroll-reveal for every section, honouring reduced-motion. */
function RevealManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const sections = document.querySelectorAll('main section:not(.di-hero)')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )
    sections.forEach((s) => {
      s.classList.add('di-reveal')
      // anything already in view on load appears immediately
      if (s.getBoundingClientRect().top < window.innerHeight * 0.9) {
        s.classList.add('is-revealed')
      } else {
        observer.observe(s)
      }
    })
    return () => observer.disconnect()
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <div className="di-app">
        <ScrollManager />
        <RevealManager />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<BlogPost />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
