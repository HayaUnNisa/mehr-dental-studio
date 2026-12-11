import { cases } from '../data/clinic'
import PageHead from '../components/PageHead'
import BeforeAfter from '../components/BeforeAfter'
import Reveal from '../components/Reveal'

export default function Cases() {
  return (
    <>
      <PageHead eyebrow="Before & after" title={<>Real results, <em className="text-teal">same light, same angle.</em></>}>
        Drag the line on each picture. Every patient here gave written permission. Results vary from person to person, and we'll tell you what's realistic for your teeth.
      </PageHead>
      <div className="wrap space-y-20">
        {cases.map((c, i) => (
          <Reveal key={c.id}>
            <div className="grid items-end gap-8 lg:grid-cols-12">
              <BeforeAfter c={c} className={`lg:col-span-8 ${i % 2 ? 'lg:order-2 lg:col-start-5' : ''}`} />
              <div className={`lg:col-span-4 ${i % 2 ? 'lg:order-1 lg:col-start-1 lg:row-start-1' : ''}`}>
                <p className="font-serif text-6xl font-light text-clay/70">0{c.id}</p>
                <h2 className="mt-3 text-3xl font-light leading-tight">{c.title}</h2>
                <p className="mt-3 text-muted">{c.detail}</p>
                <p className="mt-4 text-[14px] text-ink/60">{c.who}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  )
}
