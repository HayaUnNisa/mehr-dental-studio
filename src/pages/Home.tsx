import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Star, ShieldCheck, Clock, CreditCard } from 'lucide-react'
import { clinic, treatments, team, reviews, cases, photos } from '../data/clinic'
import Photo from '../components/Photo'
import Reveal from '../components/Reveal'
import SmileDivider from '../components/SmileDivider'
import ToothMap from '../components/ToothMap'
import BeforeAfter from '../components/BeforeAfter'
import OpenBadge from '../components/OpenBadge'

const firstVisit = [
  ['0 min', 'Tea or water while you fill a one-page form. No twenty-question clipboard.'],
  ['10 min', 'You tell us what is bothering you, in your own words. We listen before we look.'],
  ['25 min', 'Check-up, and X-rays only if needed. We show you the pictures on the screen.'],
  ['45 min', 'A written plan with prices. You take it home and decide. Nobody chases you.'],
]

export default function Home() {
  const pick = ['check-up-and-cleaning', 'root-canal', 'whitening', 'aligners-and-braces', 'childrens-dentistry', 'implants']
  const list = pick.map((s) => treatments.find((t) => t.slug === s)!)
  return (
    <>
      {/* HERO */}
      <section className="wrap grid gap-12 pb-16 pt-12 md:pt-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6 lg:pt-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow">Gulberg III, Lahore · since {clinic.founded}</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 text-[46px] font-light leading-[1.02] sm:text-[60px] xl:text-[76px]">
            A dentist who tells you the price <em className="font-normal text-teal">before</em> the drill.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-7 max-w-lg text-lg leading-relaxed text-muted">
            Mehr is a small family practice with three dentists and a hygienist. Evening appointments until 9pm, prices on the website, and enough time in each appointment to ask your questions.
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/book" className="btn-dark">Book an appointment <ArrowRight size={16} /></Link>
            <a href={`https://wa.me/92${clinic.whatsapp.replace(/\s/g, '').slice(1)}`} className="btn-line">WhatsApp us</a>
          </motion.div>
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-ink/15 pt-6 text-[14px]">
            <div><p className="flex items-center gap-1 font-serif text-2xl">{clinic.rating.score}<Star size={16} className="fill-clay text-clay" /></p><p className="text-muted">{clinic.rating.count} Google reviews</p></div>
            <div><p className="font-serif text-2xl">9pm</p><p className="text-muted">Open late, 6 days</p></div>
            <div><p className="font-serif text-2xl">3 of 4</p><p className="text-muted">clinicians are women</p></div>
          </div>
        </div>
        <div className="relative lg:col-span-6">
          <motion.div initial={{ clipPath: 'inset(100% 0 0 0)' }} animate={{ clipPath: 'inset(0% 0 0 0)' }} transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}>
            <Photo src={photos.surgery} label="Treatment room 2" labelRight className="ml-auto aspect-[4/5] w-full rounded-t-[200px] lg:w-[88%]" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
            className="absolute -bottom-6 left-0 w-[46%] border-[6px] border-paper lg:-left-4">
            <Photo src={photos.chair} label="In the chair" pos="60% 50%" tone="clay" className="aspect-square" />
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }}
            className="absolute right-3 top-8 rounded-2xl bg-paper/95 px-4 py-3 text-[14px] shadow-[0_10px_30px_-12px_rgba(30,42,43,.35)] lg:-right-2">
            <p className="text-muted">Front desk</p>
            <OpenBadge className="font-semibold" />
          </motion.div>
        </div>
      </section>

      <SmileDivider className="my-10" />

      {/* TREATMENT LIST */}
      <section className="wrap grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="eyebrow">What people come in for</p>
          <h2 className="mt-4 text-4xl font-light leading-tight md:text-5xl">Ordinary dentistry, done carefully.</h2>
          <p className="mt-5 text-muted">No packages, no "smile makeover" deals. Every price on our list is what most patients actually pay.</p>
          <Link to="/prices" className="link-u mt-6 inline-block font-semibold">See the full price list</Link>
        </Reveal>
        <div className="lg:col-span-8">
          {list.map((t, i) => (
            <Reveal key={t.slug} delay={i * 0.04}>
              <Link to={`/treatments/${t.slug}`} className="group grid grid-cols-[2.2rem_1fr_auto] items-baseline gap-4 border-t border-ink/15 py-6 last:border-b">
                <span className="font-serif text-sm text-muted">0{i + 1}</span>
                <span>
                  <span className="block font-serif text-2xl transition-colors group-hover:text-teal md:text-[28px]">{t.name}</span>
                  <span className="mt-1 block max-w-xl text-[15px] text-muted">{t.line}</span>
                </span>
                <ArrowUpRight className="text-ink/40 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-clay" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TOOTH MAP */}
      <section className="mt-28 bg-bone py-20 md:py-24">
        <div className="wrap">
          <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Where does it hurt?</p>
              <h2 className="mt-4 max-w-xl text-4xl font-light leading-tight md:text-5xl">Point to the tooth. We'll explain the usual suspects.</h2>
            </div>
          </Reveal>
          <ToothMap />
        </div>
      </section>

      {/* FIRST VISIT */}
      <section className="wrap mt-28">
        <Reveal>
          <p className="eyebrow">Your first visit</p>
          <h2 className="mt-4 max-w-2xl text-4xl font-light leading-tight md:text-5xl">Forty-five minutes, start to finish.</h2>
        </Reveal>
        <ol className="mt-12 grid gap-px overflow-hidden rounded-[4px] bg-ink/15 md:grid-cols-4">
          {firstVisit.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="bg-paper p-7">
              <p className="font-serif text-5xl font-light text-teal">{t.split(' ')[0]}<span className="ml-1 text-base text-muted">min</span></p>
              <p className="mt-6 text-[15px] leading-relaxed">{d}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10 grid gap-4 md:grid-cols-3">
          <Photo src={photos.room1} label="Room 1" className="aspect-[4/3] rounded-[4px] md:col-span-2" />
          <Photo src={photos.room2} label="Room 2" tone="clay" className="aspect-[4/3] rounded-[4px] md:aspect-auto" />
        </Reveal>
        <p className="mt-5 text-[15px] text-muted">First check-up: Rs 2,000. X-rays extra only if needed, and we ask before taking them.</p>
      </section>

      {/* TEAM */}
      <section className="wrap mt-28">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Who you'll see</p>
            <h2 className="mt-4 text-4xl font-light md:text-5xl">The same faces every time.</h2>
          </div>
          <Link to="/team" className="link-u font-semibold">Meet the whole team</Link>
        </Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {team.slice(0, 3).map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08} className={i === 1 ? 'md:mt-14' : ''}>
              <Photo src={p.photo} pos={p.pos} label={p.name} tone={i === 1 ? 'clay' : 'teal'} className="aspect-[4/5] rounded-[4px]" />
              <p className="mt-5 font-serif text-2xl">{p.name}</p>
              <p className="text-[15px] text-teal">{p.role}</p>
              <p className="mt-3 text-[15px] italic text-muted">"{p.aside}"</p>
            </Reveal>
          ))}
        </div>
      </section>

      <SmileDivider className="my-20" />

      {/* BEFORE AFTER */}
      <section className="wrap grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7"><BeforeAfter c={cases[0]} /></Reveal>
        <Reveal className="lg:col-span-5" delay={0.1}>
          <p className="eyebrow">Drag the line</p>
          <h2 className="mt-4 text-4xl font-light leading-tight">{cases[0].title}</h2>
          <p className="mt-4 text-muted">{cases[0].detail} We photograph every whitening patient in the same chair, under the same light, before and after.</p>
          <Link to="/before-after" className="btn-line mt-7">More results <ArrowRight size={16} /></Link>
        </Reveal>
      </section>

      {/* REVIEWS */}
      <section className="mt-28 bg-teal-deep py-20 text-paper md:py-24">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-clay-soft">From Google</p>
            <p className="mt-5 font-serif text-[88px] font-light leading-none">{clinic.rating.score}</p>
            <div className="mt-3 flex gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={18} className="fill-clay text-clay" />)}</div>
            <p className="mt-3 text-paper/70">Average of {clinic.rating.count} reviews. We reply to all of them, including the grumpy ones.</p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {reviews.slice(0, 4).map((r, i) => (
              <Reveal key={r.name} delay={i * 0.06} className={`border-t border-paper/20 pt-6 ${i % 2 ? 'sm:mt-10' : ''}`}>
                <p className="font-serif text-xl font-light leading-relaxed">"{r.text}"</p>
                <p className="mt-4 text-[14px] text-paper/60">{r.name} · {r.when}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PRACTICAL */}
      <section className="wrap mt-24 grid gap-10 md:grid-cols-3">
        {[
          [ShieldCheck, 'Sterilised, in front of you', 'Instruments come out of a sealed pouch from our Class B autoclave. Gloves, needles and bibs are used once.'],
          [CreditCard, 'Pay how you like', 'Cash, card, bank transfer, JazzCash or Easypaisa. Instalments on braces, aligners and implants.'],
          [Clock, 'Pain? Message us', `We hold two evening slots for emergencies. WhatsApp ${clinic.whatsapp} and we'll reply within 30 minutes until 11pm.`],
        ].map(([Icon, h, p], i) => {
          const I = Icon as typeof ShieldCheck
          return (
            <Reveal key={h as string} delay={i * 0.06}>
              <I className="text-clay" size={26} strokeWidth={1.5} />
              <p className="mt-4 font-serif text-2xl">{h as string}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{p as string}</p>
            </Reveal>
          )
        })}
      </section>

      {/* CTA */}
      <section className="wrap mt-24">
        <Reveal className="grid items-center gap-8 rounded-[4px] bg-clay-soft p-8 md:grid-cols-[1fr_auto] md:p-14">
          <div>
            <h2 className="text-3xl font-light leading-tight md:text-5xl">Overdue for a check-up? <em className="text-teal">Most people are.</em></h2>
            <p className="mt-4 max-w-xl text-ink/70">Book online in about a minute. We'll confirm on WhatsApp within two working hours.</p>
          </div>
          <Link to="/book" className="btn-dark justify-self-start">Choose a time <ArrowRight size={16} /></Link>
        </Reveal>
      </section>
    </>
  )
}
