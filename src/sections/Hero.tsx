import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Instagram,FileText, FolderGit2, User } from 'lucide-react'
import { personalInfo as p } from '../data/personalInfo'
export default function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI(x => (x + 1) % p.typed.length), 2600); return () => clearInterval(t) }, [])
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <motion.div aria-hidden className="absolute -z-10 right-[-10%] top-[10%] w-[480px] h-[480px] rounded-full blur-3xl opacity-25" style={{ background: 'var(--accent)' }}
        animate={{ y: [0, 30, 0] }} transition={{ duration: 10, repeat: Infinity }} />
      <div className="sec w-full grid md:grid-cols-[1.4fr_1fr] gap-12 items-center">
        <div>
          <p className="muted mb-3">Hi, I’m</p>
          <h1 className="text-5xl md:text-7xl font-bold">{p.name}.</h1>
          <p className="mt-4 text-xl h-8 accent" aria-live="polite">
            <motion.span key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>{p.typed[i]}</motion.span></p>
          <p className="mt-5 max-w-xl muted">{p.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary" href={p.resume} target="_blank" rel="noreferrer"><FileText size={16}/>View Resume</a>
            <a className="btn" href="#projects"><FolderGit2 size={16}/>Explore Projects</a>
          </div>
          <div className="mt-6 flex gap-4 muted">
            <a href={p.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github/></a>
            <a href={p.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin/></a>
            <a href={p.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Instagram/></a>
          </div>
        </div>
        <div className="mx-auto w-56 h-56 md:w-72 md:h-72 rounded-2xl card overflow-hidden grid place-items-center">
          {p.profileImage ? <img src={p.profileImage} alt={p.name} className="w-full h-full object-cover"/> : <User size={80} className="muted" aria-label="Profile photo placeholder"/>}
        </div>
      </div>
    </section>)
}
