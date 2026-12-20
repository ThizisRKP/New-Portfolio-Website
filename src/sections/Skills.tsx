import { useState } from 'react'
import Section from '../components/Section'
import RadialSkill from '../components/RadialSkill'
import { skills, categories } from '../data/skills'
export default function Skills() {
  const [cat, setCat] = useState<string>('All')
  const list = skills.filter(s => cat === 'All' || s.category === cat)
  return (
    <Section id="skills" title="Skills">
      <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filter skills">
        {categories.map(c => <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c} className={`btn ${cat === c ? 'btn-primary' : ''}`}>{c}</button>)}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {list.map(s => <RadialSkill key={`${cat}-${s.name}`} skill={s} />)}
      </div>
      <p className="muted text-xs mt-6">Percentages are self-assessed display values, not verified scores.</p>
    </Section>)
}
