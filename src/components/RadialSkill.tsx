import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { useCountUp } from '../hooks/useCountUp'
import type { Skill } from '../data/skills'
const R = 42, C = 2 * Math.PI * R
export default function RadialSkill({ skill }: { skill: Skill }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const n = useCountUp(skill.percentage, inView)
  const pct = Math.max(0, Math.min(100, skill.percentage))
  return (
    <div ref={ref} className="card p-4 flex flex-col items-center group" title={`${skill.name}: ${pct}%`}>
      <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90" role="img" aria-label={`${skill.name} ${pct} percent`}>
        <circle cx="50" cy="50" r={R} fill="none" stroke="var(--line)" strokeWidth="7" />
        <motion.circle cx="50" cy="50" r={R} fill="none" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round"
          strokeDasharray={C} initial={{ strokeDashoffset: C }} animate={{ strokeDashoffset: inView ? C * (1 - pct / 100) : C }}
          transition={{ duration: 1.2, ease: 'easeOut' }} />
        <text x="50" y="50" textAnchor="middle" dominantBaseline="central" transform="rotate(90 50 50)" fill="var(--text)" fontSize="20" fontFamily="Space Grotesk">{n}%</text>
      </svg>
      <p className="mt-2 font-medium text-sm text-center">{skill.name}</p>
      <p className="text-xs muted">{skill.category}</p>
    </div>
  )
}
