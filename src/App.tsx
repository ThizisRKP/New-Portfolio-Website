import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Nav, { links } from './components/Nav'
import Hero from './sections/Hero'; import About from './sections/About'; import Skills from './sections/Skills'
import Projects from './sections/Projects'; import Experience from './sections/Experience'; import Education from './sections/Education'; import Contact from './sections/Contact'
import { useActiveSection } from './hooks/useActiveSection'
export default function App() {
  const [loading, setLoading] = useState(true); const [top, setTop] = useState(false)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const active = useActiveSection(links.map(l => l.toLowerCase()))
  useEffect(() => { const t = setTimeout(() => setLoading(false), 900); return () => clearTimeout(t) }, [])
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('theme', theme) }, [theme])
  useEffect(() => { const s = () => setTop(scrollY > 600); addEventListener('scroll', s); return () => removeEventListener('scroll', s) }, [])
  return (<>
    <AnimatePresence>{loading && <motion.div className="fixed inset-0 z-[60] grid place-items-center" style={{ background: 'var(--bg)' }} exit={{ opacity: 0 }}>
      <motion.div className="w-10 h-10 rounded-full border-2 border-[var(--line)] border-t-[var(--accent)]" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: .8, ease: 'linear' }} /></motion.div>}</AnimatePresence>
    <Nav active={active} theme={theme} toggle={() => setTheme(theme === 'dark' ? 'light' : 'dark')} />
    <main><Hero/><About/><Skills/><Projects/><Experience/><Education/><Contact/></main>
    <footer className="text-center muted text-sm py-8">© {new Date().getFullYear()} Krishnaprabhu R</footer>
    {top && <a href="#home" aria-label="Back to top" className="fixed bottom-5 right-5 btn btn-primary !p-3"><ArrowUp size={18}/></a>}
  </>)
}
