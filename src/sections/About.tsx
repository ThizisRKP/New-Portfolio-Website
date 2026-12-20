import Section from '../components/Section'
import { personalInfo as p } from '../data/personalInfo'
export default function About() {
  return <Section id="about" title="About me"><div className="max-w-2xl space-y-4 muted">{p.about.map(t => <p key={t}>{t}</p>)}</div></Section>
}
