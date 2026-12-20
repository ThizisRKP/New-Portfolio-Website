import Section from '../components/Section'
import { education, expertise } from '../data/education'
export default function Education() {
  return (
    <Section id="education" title="Education & expertise">
      <div className="grid md:grid-cols-2 gap-5 mb-12">
        {education.map(e => <div key={e.title} className="card p-5"><p className="text-xs muted">{e.date}</p><h3 className="font-bold mt-1">{e.title}</h3><p className="muted text-sm">{e.org}</p>{e.note && <p className="accent text-sm mt-1">{e.note}</p>}</div>)}
      </div>
      <h3 className="text-2xl font-bold mb-5">Technical expertise</h3>
      <div className="grid md:grid-cols-2 gap-5">
        {Object.entries(expertise).map(([g, items]) => (
          <div key={g} className="card p-5"><h4 className="font-bold mb-3">{g}</h4>
            <div className="flex flex-wrap gap-2">{items.map(t => <span key={t} className="chip hover:border-[var(--accent)] hover:text-[var(--text)] transition">{t}</span>)}</div></div>))}
      </div>
    </Section>)
}
