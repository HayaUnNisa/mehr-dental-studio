import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { treatments, team, hours, dayNames, clinic } from '../data/clinic'
import { karachiNow, fmt } from '../data/time'

const dentistDays: Record<string, number[]> = { any: [1, 2, 3, 4, 5, 6], ayesha: [1, 2, 3, 4, 5, 6], hamza: [2, 6], sana: [1, 3, 4] }
const dentists = [{ id: 'any', name: 'First available', note: 'Quickest option' }, ...team.filter((p) => p.id !== 'saima').map((p) => ({ id: p.id, name: p.name, note: p.days }))]
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// stable pseudo-random "booked" slots so the calendar looks lived-in
const taken = (key: string) => { let h = 0; for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h % 5 < 2 }

function slotsFor(day: number, isToday: boolean, dentist: string, dateKey: string) {
  const nowMins = karachiNow().mins
  const out: { t: string; free: boolean }[] = []
  for (const s of hours[day]) {
    const [oh, om] = s.open.split(':').map(Number); const [ch] = s.close.split(':').map(Number)
    for (let m = oh * 60 + om; m < ch * 60 - 30 + 1; m += 30) {
      const t = `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
      if (isToday && m < nowMins + 60) continue
      out.push({ t, free: !taken(dateKey + t + dentist) })
    }
  }
  return out
}

const steps = ['Treatment', 'Dentist', 'Day & time', 'Your details']

export default function Book() {
  const [params] = useSearchParams()
  const [step, setStep] = useState(0)
  const [tr, setTr] = useState(params.get('t') ?? '')
  const [doc, setDoc] = useState(params.get('d') ?? '')
  const [date, setDate] = useState<{ key: string; day: number; label: string; today: boolean } | null>(null)
  const [time, setTime] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', first: 'yes', nervous: false, note: '' })
  const [done, setDone] = useState(false)
  const [err, setErr] = useState('')

  const days = useMemo(() => {
    const out: { key: string; day: number; label: string; today: boolean; d: number; m: string }[] = []
    const base = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi' }))
    for (let i = 0; out.length < 12 && i < 21; i++) {
      const dt = new Date(base); dt.setDate(base.getDate() + i)
      const wd = dt.getDay()
      if (!hours[wd].length || !(dentistDays[doc || 'any'] ?? dentistDays.any).includes(wd)) continue
      out.push({ key: dt.toDateString(), day: wd, today: i === 0, d: dt.getDate(), m: months[dt.getMonth()], label: `${dayNames[wd]} ${dt.getDate()} ${months[dt.getMonth()]}` })
    }
    return out
  }, [doc])

  const slots = date ? slotsFor(date.day, date.today, doc, date.key) : []
  const treatment = treatments.find((t) => t.slug === tr)
  const dentist = dentists.find((d) => d.id === doc)
  const can = [!!tr, !!doc, !!date && !!time, form.name.trim().length > 1 && /^03\d{2}\s?-?\d{7}$/.test(form.phone.replace(/\s/g, ''))][step]

  const submit = () => {
    if (!can) { setErr('Please add your name and a mobile number like 0300 1234567.'); return }
    setDone(true)
  }

  if (done) {
    return (
      <section className="wrap max-w-2xl py-24">
        <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="grid h-14 w-14 place-items-center rounded-full bg-teal text-paper"><Check /></motion.div>
        <h1 className="mt-8 text-5xl font-light">Thanks, {form.name.split(' ')[0]}.</h1>
        <p className="mt-5 text-lg text-muted">We've pencilled you in. Bilal will confirm on WhatsApp ({form.phone}) within two working hours. Nothing is final until he does.</p>
        <dl className="mt-10 grid grid-cols-[8rem_1fr] gap-y-3 border-t border-ink/15 pt-6">
          <dt className="text-muted">Treatment</dt><dd>{treatment?.name}</dd>
          <dt className="text-muted">With</dt><dd>{dentist?.name}</dd>
          <dt className="text-muted">When</dt><dd>{date?.label}, {fmt(time)}</dd>
          <dt className="text-muted">Where</dt><dd>{clinic.addressLines.join(', ')}</dd>
        </dl>
        <Link to="/patient-guide" className="link-u mt-10 inline-block font-semibold">What to bring to your appointment</Link>
      </section>
    )
  }

  return (
    <section className="wrap pt-12 md:pt-16">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Book a visit</p>
          <h1 className="mt-4 text-[44px] font-light leading-[1.05] md:text-[56px]">Pick a time that suits you.</h1>
          <p className="mt-5 text-muted">Prefer to talk? Call {clinic.phone} or WhatsApp {clinic.whatsapp}.</p>
          <ol className="mt-10 hidden space-y-1 lg:block">
            {steps.map((s, i) => (
              <li key={s} className={`flex items-center gap-3 py-2 text-[15px] ${i === step ? 'font-semibold text-ink' : i < step ? 'text-teal' : 'text-muted'}`}>
                <span className={`grid h-7 w-7 place-items-center rounded-full border text-[13px] ${i < step ? 'border-teal bg-teal text-paper' : i === step ? 'border-ink' : 'border-ink/25'}`}>{i < step ? <Check size={14} /> : i + 1}</span>{s}
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="mb-6 h-1 overflow-hidden rounded-full bg-ink/10 lg:hidden"><motion.div className="h-full bg-teal" animate={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
          <AnimatePresence mode="wait">
            <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>
              {step === 0 && (
                <div>
                  <h2 className="text-3xl font-light">What's it for?</h2>
                  <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {treatments.map((t) => (
                      <button key={t.slug} onClick={() => setTr(t.slug)} className={`rounded-xl border px-4 py-3.5 text-left transition ${tr === t.slug ? 'border-teal bg-teal-soft/60' : 'border-ink/15 bg-white/50 hover:border-ink/40'}`}>
                        <span className="block font-semibold">{t.name}</span>
                        <span className="text-[13px] text-muted">{t.time}</span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-4 text-[14px] text-muted">Not sure? Choose check-up and tell us in the notes.</p>
                </div>
              )}
              {step === 1 && (
                <div>
                  <h2 className="text-3xl font-light">Who would you like to see?</h2>
                  <div className="mt-6 grid gap-2.5">
                    {dentists.map((d) => (
                      <button key={d.id} onClick={() => { setDoc(d.id); setDate(null); setTime('') }} className={`flex items-center justify-between rounded-xl border px-5 py-4 text-left transition ${doc === d.id ? 'border-teal bg-teal-soft/60' : 'border-ink/15 bg-white/50 hover:border-ink/40'}`}>
                        <span className="font-serif text-xl">{d.name}</span><span className="text-[14px] text-muted">{d.note}</span>
                      </button>
                    ))}
                  </div>
                  {tr === 'aligners-and-braces' && doc && doc !== 'hamza' && doc !== 'any' && <p className="mt-4 text-[14px] text-clay">Braces and aligners are with Dr Hamza. You can still book a first chat with anyone.</p>}
                  {tr === 'childrens-dentistry' && doc && doc !== 'sana' && doc !== 'any' && <p className="mt-4 text-[14px] text-clay">Most children see Dr Sana on Wednesdays.</p>}
                </div>
              )}
              {step === 2 && (
                <div>
                  <h2 className="text-3xl font-light">Day & time</h2>
                  <div className="-mx-1 mt-6 flex gap-2 overflow-x-auto px-1 pb-2">
                    {days.map((d) => (
                      <button key={d.key} onClick={() => { setDate(d); setTime('') }} className={`w-[72px] shrink-0 rounded-xl border py-3 text-center transition ${date?.key === d.key ? 'border-teal bg-teal text-paper' : 'border-ink/15 bg-white/50 hover:border-ink/40'}`}>
                        <span className="block text-[12px] uppercase tracking-wide opacity-70">{d.today ? 'Today' : dayNames[d.day].slice(0, 3)}</span>
                        <span className="block font-serif text-2xl">{d.d}</span>
                        <span className="block text-[12px] opacity-70">{d.m}</span>
                      </button>
                    ))}
                  </div>
                  {date && (
                    <div className="mt-6">
                      {slots.length === 0 ? <p className="text-muted">No times left today. Try another day.</p> : (
                        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                          {slots.map((s) => (
                            <button key={s.t} disabled={!s.free} onClick={() => setTime(s.t)}
                              className={`rounded-lg border py-2.5 text-[15px] transition ${time === s.t ? 'border-teal bg-teal text-paper' : s.free ? 'border-ink/15 bg-white/50 hover:border-ink/40' : 'cursor-not-allowed border-transparent text-ink/30 line-through'}`}>{fmt(s.t)}</button>
                          ))}
                        </div>
                      )}
                      {date.day === 5 && <p className="mt-4 text-[14px] text-muted">Fridays we open after Jumu'ah, evenings only.</p>}
                    </div>
                  )}
                </div>
              )}
              {step === 3 && (
                <div>
                  <h2 className="text-3xl font-light">Your details</h2>
                  <div className="mt-6 grid gap-5">
                    <label className="block"><span className="text-[14px] text-muted">Full name</span>
                      <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="mt-1.5 w-full rounded-lg border border-ink/20 bg-white/70 px-4 py-3 outline-none focus:border-teal" /></label>
                    <label className="block"><span className="text-[14px] text-muted">Mobile (we'll confirm on WhatsApp)</span>
                      <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0300 1234567" inputMode="tel" className="mt-1.5 w-full rounded-lg border border-ink/20 bg-white/70 px-4 py-3 outline-none focus:border-teal" /></label>
                    <fieldset>
                      <legend className="text-[14px] text-muted">Have you been to Mehr before?</legend>
                      <div className="mt-2 flex gap-2">
                        {[['yes', 'First visit'], ['no', 'Been before']].map(([v, l]) => (
                          <button type="button" key={v} onClick={() => setForm({ ...form, first: v })} className={`rounded-full border px-4 py-2 text-[15px] ${form.first === v ? 'border-teal bg-teal-soft' : 'border-ink/20'}`}>{l}</button>
                        ))}
                      </div>
                    </fieldset>
                    <label className="flex items-start gap-3">
                      <input type="checkbox" checked={form.nervous} onChange={(e) => setForm({ ...form, nervous: e.target.checked })} className="mt-1 h-4 w-4 accent-[#1F5552]" />
                      <span className="text-[15px]">I get nervous at the dentist. <span className="text-muted">We'll give you a longer slot and go slowly.</span></span>
                    </label>
                    <label className="block"><span className="text-[14px] text-muted">Anything we should know? (optional)</span>
                      <textarea value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} rows={3} className="mt-1.5 w-full rounded-lg border border-ink/20 bg-white/70 px-4 py-3 outline-none focus:border-teal" /></label>
                    {err && !can && <p className="text-[14px] text-clay">{err}</p>}
                  </div>
                  <div className="mt-8 rounded-xl bg-bone p-5 text-[15px]">
                    <p><span className="text-muted">Booking:</span> {treatment?.name} with {dentist?.name}</p>
                    <p><span className="text-muted">On:</span> {date?.label} at {time && fmt(time)}</p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex items-center justify-between border-t border-ink/15 pt-6">
            <button onClick={() => setStep(step - 1)} disabled={step === 0} className="inline-flex items-center gap-2 text-[15px] text-muted disabled:opacity-0"><ArrowLeft size={16} /> Back</button>
            {step < 3
              ? <button onClick={() => setStep(step + 1)} disabled={!can} className="btn-dark disabled:cursor-not-allowed disabled:opacity-40">Continue <ArrowRight size={16} /></button>
              : <button onClick={submit} className="btn-dark">Request this appointment</button>}
          </div>
        </div>
      </div>
    </section>
  )
}
