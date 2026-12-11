import type { ReactNode } from 'react'
import Reveal from './Reveal'

export default function PageHead({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <section className="wrap pb-10 pt-14 md:pt-20">
      <Reveal>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl text-[40px] font-light leading-[1.05] md:text-[64px]">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-lg text-muted">{children}</div>}
      </Reveal>
    </section>
  )
}
