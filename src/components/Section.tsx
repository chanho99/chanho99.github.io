import type { ReactNode } from 'react'
import Reveal from './Reveal'

type Props = { id: string; title: string; children: ReactNode }

export default function Section({ id, title, children }: Props) {
  return (
    <section id={id} className="section">
      <Reveal className="section-head">
        <h2>{title}</h2>
      </Reveal>
      {children}
    </section>
  )
}
