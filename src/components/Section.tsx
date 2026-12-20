import type { ReactNode } from 'react'
export default function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return <section id={id} className="sec"><h2 className="text-3xl md:text-4xl font-bold mb-10">{title}</h2>{children}</section>
}
