import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Github, ExternalLink, X } from 'lucide-react'
import Section from '../components/Section'
import { projects, type Project } from '../data/projects'
const filters = ['All', 'Full Stack', 'Frontend', 'Backend']
export default function Projects() {
  const [f, setF] = useState('All'); const [sel, setSel] = useState<Project | null>(null)
  const list = projects.filter(p => f === 'All' || p.category === f)
  return (
    <Section id="projects" title="Projects">
      <div className="flex flex-wrap gap-2 mb-8">{filters.map(x => <button key={x} onClick={() => setF(x)} aria-pressed={f === x} className={`btn ${f === x ? 'btn-primary' : ''}`}>{x}</button>)}</div>
      <div className="grid md:grid-cols-2 gap-5">
        {list.map(p => (
          <motion.article layout key={p.name} className="card overflow-hidden flex flex-col hover:-translate-y-1 transition">
            <div className="h-40 grid place-items-center" style={{ background: 'linear-gradient(135deg,var(--line),var(--surface))' }}>
              {p.image ? <img src={p.image} alt={p.name} className="w-full h-full object-cover"/> : <span className="muted text-sm">Add screenshot in projects.ts</span>}
            </div>
            <div className="p-5 flex flex-col gap-3 flex-1">
              <div className="flex justify-between gap-2"><h3 className="text-lg font-bold">{p.name}</h3><span className="chip h-fit">{p.category}</span></div>
              <p className="muted text-sm">{p.description}</p>
              <div className="flex flex-wrap gap-1.5">{p.tech.slice(0, 6).map(t => <span key={t} className="chip">{t}</span>)}</div>
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {p.github && <a className="btn text-sm" href={p.github} target="_blank" rel="noreferrer"><Github size={14}/>GitHub</a>}
                {p.demo && <a className="btn text-sm" href={p.demo} target="_blank" rel="noreferrer"><ExternalLink size={14}/>Live demo</a>}
                <button className="btn text-sm" onClick={() => setSel(p)}>View details</button>
              </div>
            </div>
          </motion.article>))}
      </div>
      <AnimatePresence>{sel && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center p-4 bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSel(null)}>
          <motion.div role="dialog" aria-modal className="card p-6 max-w-lg w-full" initial={{ scale: .95 }} animate={{ scale: 1 }} onClick={e => e.stopPropagation()}>
            <div className="flex justify-between"><h3 className="text-xl font-bold">{sel.name}</h3><button onClick={() => setSel(null)} aria-label="Close"><X/></button></div>
            <p className="muted mt-3 text-sm">{sel.details}</p>
            <div className="flex flex-wrap gap-1.5 mt-4">{sel.tech.map(t => <span key={t} className="chip">{t}</span>)}</div>
          </motion.div></motion.div>)}</AnimatePresence>
    </Section>)
}
