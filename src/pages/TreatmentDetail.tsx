import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { treatments, groupPhoto } from '../data/clinic'
import Photo from '../components/Photo'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'

export default function TreatmentDetail() {
  const { slug } = useParams()
  const i = treatments.findIndex((t) => t.slug === slug)
  if (i < 0) return <NotFound />
  const t = treatments[i]
  const next = treatments[(i + 1) % treatments.length]
  return (
    <article className="wrap pt-12 md:pt-16">
      <Link to="/treatments" className="inline-flex items-center gap-2 text-[15px] text-muted hover:text-ink"><ArrowLeft size={16} /> All treatments</Link>
      <div className="mt-8 grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow">{t.group}</p>
            <h1 className="mt-4 text-[44px] font-light leading-[1.05] md:text-[64px]">{t.name}</h1>
            <p className="mt-6 text-xl leading-relaxed text-ink/80">{t.intro}</p>
          </Reveal>
          <Reveal className="mt-10"><Photo src={groupPhoto[t.group]} label={t.name} className="aspect-[16/9] rounded-[4px]" /></Reveal>
          <Reveal className="mt-14">
            <h2 className="text-3xl font-light">What happens</h2>
            <ol className="mt-6">
              {t.steps.map((s, k) => (
                <li key={k} className="grid grid-cols-[3rem_1fr] border-t border-ink/15 py-4">
                  <span className="font-serif text-lg text-clay">{k + 1}</span><span>{s}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="mt-14">
            <h2 className="text-3xl font-light">Afterwards</h2>
            <ul className="mt-6 space-y-3">
              {t.after.map((a) => <li key={a} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />{a}</li>)}
            </ul>
          </Reveal>
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <div className="sticky top-32 space-y-6">
            <div className="rounded-[4px] bg-bone p-7">
              <dl className="space-y-4 text-[15px]">
                <div><dt className="text-muted">Price</dt><dd className="mt-1 font-serif text-xl">{t.price}</dd></div>
                <div className="rule pt-4"><dt className="text-muted">Chair time</dt><dd className="mt-1">{t.time}</dd></div>
                <div className="rule pt-4"><dt className="text-muted">Visits</dt><dd className="mt-1">{t.visits}</dd></div>
              </dl>
              <Link to={`/book?t=${t.slug}`} className="btn-dark mt-7 w-full justify-center">Book this</Link>
            </div>
            <div className="border-l-2 border-clay pl-5">
              <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-clay">Worth knowing</p>
              <p className="mt-2 font-serif text-lg italic leading-relaxed">{t.honest}</p>
            </div>
          </div>
        </aside>
      </div>
      <Link to={`/treatments/${next.slug}`} className="group mt-24 flex items-center justify-between border-y border-ink/15 py-8">
        <span><span className="text-[14px] text-muted">Next</span><span className="block font-serif text-3xl transition-colors group-hover:text-teal">{next.name}</span></span>
        <ArrowRight className="transition group-hover:translate-x-1" />
      </Link>
    </article>
  )
}
