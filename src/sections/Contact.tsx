import { useState } from 'react'
import { Mail, Github, Linkedin, Download } from 'lucide-react'
import Section from '../components/Section'
import { personalInfo as p } from '../data/personalInfo'
export default function Contact() {
  const [v, setV] = useState({ name: '', email: '', subject: '', message: '' })
  const [err, setErr] = useState<Record<string, string>>({}); const [done, setDone] = useState(false)
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); const x: Record<string, string> = {}
    if (v.name.trim().length < 2) x.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(v.email)) x.email = 'Enter a valid email address.'
    if (v.subject.trim().length < 3) x.subject = 'Enter a subject.'
    if (v.message.trim().length < 10) x.message = 'Message must be at least 10 characters.'
    setErr(x); if (Object.keys(x).length) return
    // No backend is connected: this opens the visitor's email app with the message prefilled.
    window.location.href = `mailto:${p.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(`${v.message}\n\n${v.name} (${v.email})`)}`
    setDone(true)
  }
  const f = (k: keyof typeof v, label: string, area = false) => (
    <label className="block text-sm">{label}
      {area ? <textarea rows={5} className="input mt-1" value={v[k]} onChange={e => setV({ ...v, [k]: e.target.value })}/> : <input className="input mt-1" value={v[k]} onChange={e => setV({ ...v, [k]: e.target.value })}/>}
      {err[k] && <span className="text-red-400 text-xs" role="alert">{err[k]}</span>}</label>)
  return (
    <Section id="contact" title="Contact">
      <div className="grid md:grid-cols-2 gap-10">
        <div className="space-y-4">
          <p className="muted">Open to Java Full Stack and MERN roles. Send a message or reach out directly.</p>
          <a className="btn" href={`mailto:${p.email}`}><Mail size={16}/>{p.email}</a><br/>
          <div className="flex gap-3 flex-wrap">
            <a className="btn" href={p.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/>LinkedIn</a>
            <a className="btn" href={p.github} target="_blank" rel="noreferrer"><Github size={16}/>GitHub</a>
            <a className="btn btn-primary" href={p.resume} download><Download size={16}/>Download resume</a>
          </div>
        </div>
        <form onSubmit={submit} className="card p-5 space-y-4" noValidate>
          {f('name', 'Name')}{f('email', 'Email')}{f('subject', 'Subject')}{f('message', 'Message', true)}
          <button className="btn btn-primary" type="submit">Open in email app</button>
          {done && <p className="text-sm muted">Your email app should open with the message ready to send. This site has no server, so nothing was sent yet.</p>}
        </form>
      </div>
    </Section>)
}
