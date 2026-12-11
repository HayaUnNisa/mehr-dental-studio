import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { faqs } from '../data/clinic'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'

const bring = ['Your CNIC or any ID (for the record card)', 'A list of medicines you take, or a photo of the boxes', 'Old X-rays if you have them, even on your phone', 'Your glasses if you need them to read the plan']

export default function Guide() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <>
      <PageHead eyebrow="Patient guide" title={<>The questions people <em className="text-teal">ask Bilal on the phone.</em></>} />
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {faqs.map((f, i) => (
            <div key={f.q} className="border-t border-ink/15 last:border-b">
              <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-6 py-6 text-left" aria-expanded={open === i}>
                <span className="font-serif text-xl md:text-2xl">{f.q}</span>
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="shrink-0 text-clay"><Plus /></motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <p className="max-w-xl pb-6 leading-relaxed text-ink/75">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          <Reveal className="rounded-[4px] bg-bone p-7">
            <p className="font-serif text-2xl">What to bring</p>
            <ul className="mt-5 space-y-3 text-[15px]">
              {bring.map((b) => <li key={b} className="flex gap-3"><span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-sm border border-ink/40" />{b}</li>)}
            </ul>
          </Reveal>
          <Reveal className="border-l-2 border-clay pl-5">
            <p className="font-serif text-2xl">Running late?</p>
            <p className="mt-2 text-[15px] text-muted">Message us. Up to 15 minutes late we can usually still see you. Later than that, we may need to shorten the appointment or move it.</p>
          </Reveal>
          <Reveal className="border-l-2 border-teal pl-5">
            <p className="font-serif text-2xl">Cancelling</p>
            <p className="mt-2 text-[15px] text-muted">Please give us a day's notice so someone in pain can have your slot. We don't charge cancellation fees.</p>
          </Reveal>
        </aside>
      </div>
    </>
  )
}
