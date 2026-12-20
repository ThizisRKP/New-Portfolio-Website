import { motion } from 'framer-motion'
import Section from '../components/Section'
import { experience } from '../data/experience'
export default function Experience() {
  return (
    <Section id="experience" title="Experience & milestones">
      <ol className="relative border-l border-[var(--line)] ml-2 space-y-8">
        {experience.map((e, i) => (
          <motion.li key={e.title} className="pl-6 relative" initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
            <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full" style={{ background: 'var(--accent)' }}/>
            <p className="text-xs muted">{e.date}</p><h3 className="font-bold">{e.title}</h3><p className="text-sm accent">{e.org}</p><p className="muted text-sm mt-1">{e.text}</p>
          </motion.li>))}
      </ol>
    </Section>)
}
