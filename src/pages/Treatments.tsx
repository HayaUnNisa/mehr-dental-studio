import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { treatments, photos } from '../data/clinic'
import Photo from '../components/Photo'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'

const groups = ['Everyday care', 'Fixing problems', 'Cosmetic', 'Straightening', 'Children'] as const

export default function Treatments() {
  return (
    <>
      <PageHead eyebrow="Treatments" title={<>Everything we do, <em className="text-teal">and what it costs.</em></>}>
        Each page explains what happens in the chair, how long it takes, and one honest thing we think you should know before deciding.
      </PageHead>
      <div className="wrap mb-16"><Photo src={photos.room2} label="Treatment room" className="aspect-[21/9] rounded-[4px]" /></div>
      <div className="wrap space-y-16">
        {groups.map((g) => (
          <section key={g} className="grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-3"><h2 className="font-serif text-2xl text-muted">{g}</h2></Reveal>
            <div className="lg:col-span-9">
              {treatments.filter((t) => t.group === g).map((t) => (
                <Reveal key={t.slug}>
                  <Link to={`/treatments/${t.slug}`} className="group grid gap-2 border-t border-ink/15 py-6 md:grid-cols-[1fr_16rem_auto] md:items-baseline md:gap-8">
                    <span>
                      <span className="block font-serif text-[28px] leading-tight transition-colors group-hover:text-teal">{t.name}</span>
                      <span className="mt-1 block text-[15px] text-muted">{t.line}</span>
                    </span>
                    <span className="text-[14px] text-ink/70">{t.price}</span>
                    <ArrowUpRight className="hidden text-ink/40 transition group-hover:text-clay md:block" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
