import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { treatments } from '../data/clinic'

type Kind = 'incisor' | 'canine' | 'premolar' | 'molar' | 'wisdom'
type Tooth = { n: number; x: number; y: number; rot: number; kind: Kind; upper: boolean; rx: number; ry: number }

const kindOf = (fromMid: number): Kind =>
  fromMid <= 2 ? 'incisor' : fromMid === 3 ? 'canine' : fromMid <= 5 ? 'premolar' : fromMid <= 7 ? 'molar' : 'wisdom'
const size: Record<Kind, [number, number]> = { incisor: [15, 11], canine: [14, 13], premolar: [16, 15], molar: [21, 20], wisdom: [19, 18] }
const label: Record<Kind, string> = { incisor: 'front tooth', canine: 'canine (eye tooth)', premolar: 'premolar', molar: 'back molar', wisdom: 'wisdom tooth' }

function buildArch(upper: boolean): Tooth[] {
  const cx = 300, cy = upper ? 222 : 248, rx = 170, ry = 200
  // weight spacing so molars take more room than incisors
  const w = Array.from({ length: 16 }, (_, i) => { const m = i < 8 ? 8 - i : i - 7; return size[kindOf(m)][0] })
  const total = w.reduce((a, b) => a + b, 0)
  let acc = 0
  return w.map((wi, i) => {
    const mid = acc + wi / 2; acc += wi
    const t = Math.PI * (0.03 + 0.94 * (mid / total)) // 0..π
    const angle = upper ? Math.PI + t : Math.PI - t
    const x = cx + rx * Math.cos(angle)
    const y = cy + ry * Math.sin(angle)
    const fromMid = i < 8 ? 8 - i : i - 7
    const kind = kindOf(fromMid)
    const [a, b] = size[kind]
    return { n: upper ? i + 1 : 32 - i, x, y, rot: (angle * 180) / Math.PI + 90, kind, upper, rx: b, ry: a }
  })
}

const symptoms = [
  { id: 'cold', text: 'Sharp twinge with cold or sweet' },
  { id: 'throb', text: 'Throbbing, keeps me up at night' },
  { id: 'broken', text: 'Chipped or broken' },
  { id: 'gums', text: 'Gum is sore, swollen or bleeds' },
  { id: 'colour', text: 'Looks darker than the others' },
  { id: 'missing', text: "It's missing" },
] as const
type Sym = (typeof symptoms)[number]['id']

function advise(t: Tooth, s: Sym) {
  const front = t.kind === 'incisor' || t.kind === 'canine'
  const pick = (slug: string, why: string, urgent = false) => ({ tr: treatments.find((x) => x.slug === slug)!, why, urgent })
  switch (s) {
    case 'cold':
      return pick('fillings', 'A short, sharp twinge that stops when the cold is gone usually means a small cavity or worn enamel. Caught now, it is normally a simple filling.')
    case 'throb':
      if (t.kind === 'wisdom') return pick('extractions', 'Throbbing around a wisdom tooth is often an infection in the gum flap over it, or decay you cannot reach to clean. We would X-ray it first.', true)
      return pick('root-canal', 'Pain that lingers, throbs or wakes you usually means the nerve inside is inflamed or infected. A root canal can save the tooth.', true)
    case 'broken':
      return front
        ? pick('veneers', 'Small chips on front teeth can usually be rebuilt with composite bonding in one visit. Larger breaks may need a veneer or crown.')
        : pick('crowns', 'A broken back tooth often needs a crown to stop it cracking further. If the break is small, a filling may be enough.')
    case 'gums':
      if (t.kind === 'wisdom') return pick('extractions', 'Swollen gum over a wisdom tooth is very common when it has only partly come through. Sometimes cleaning settles it, sometimes the tooth needs to come out.')
      return pick('check-up-and-cleaning', 'Bleeding or puffy gums are usually caused by tartar along the gum line. A thorough clean and better brushing fixes most cases within two weeks.')
    case 'colour':
      return pick('root-canal', 'One tooth turning grey or dark can mean the nerve has died, often after an old knock. It needs an X-ray. If the nerve is fine, whitening or a veneer can even it out.')
    case 'missing':
      return pick('implants', 'A gap can be filled with an implant, a bridge, or a removable denture. Which is best depends on the bone and the teeth either side.')
  }
}

export default function ToothMap() {
  const arch = useMemo(() => [...buildArch(true), ...buildArch(false)], [])
  const [sel, setSel] = useState<Tooth | null>(null)
  const [sym, setSym] = useState<Sym | null>(null)
  const [hover, setHover] = useState<number | null>(null)
  const result = sel && sym ? advise(sel, sym) : null
  const side = (t: Tooth) => (t.x < 300 ? 'right' : 'left')

  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div className="relative">
        <svg viewBox="60 0 480 470" className="w-full" role="group" aria-label="Map of your teeth. Select the one that hurts.">
          <text x="300" y="232" textAnchor="middle" className="fill-muted font-sans text-[11px] uppercase tracking-[0.2em]">upper</text>
          <text x="300" y="258" textAnchor="middle" className="fill-muted font-sans text-[11px] uppercase tracking-[0.2em]">lower</text>
          <text x="64" y="240" className="fill-muted font-sans text-[11px]">your right</text>
          <text x="536" y="240" textAnchor="end" className="fill-muted font-sans text-[11px]">your left</text>
          {arch.map((t) => {
            const active = sel?.n === t.n
            const hot = hover === t.n
            return (
              <g key={t.n} transform={`translate(${t.x} ${t.y}) rotate(${t.rot})`} className="cursor-pointer" onMouseEnter={() => setHover(t.n)} onMouseLeave={() => setHover(null)}
                onClick={() => { setSel(t); setSym(null) }} tabIndex={0} role="button" aria-label={`Tooth ${t.n}, ${label[t.kind]}`}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(t); setSym(null) } }}>
                <motion.ellipse rx={t.rx} ry={t.ry} animate={{ scale: active ? 1.18 : hot ? 1.08 : 1 }} transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  fill={active ? '#C0714F' : hot ? '#F0D9CB' : '#FFFDF8'} stroke={active ? '#9A5536' : '#1E2A2B'} strokeOpacity={active ? 1 : 0.35} strokeWidth="1.3" />
                {t.kind === 'molar' || t.kind === 'wisdom' ? (
                  <path d={`M-${t.rx / 2.4} 0 H${t.rx / 2.4} M0 -${t.ry / 2.4} V${t.ry / 2.4}`} stroke={active ? '#fff' : '#1E2A2B'} strokeOpacity="0.25" />
                ) : null}
              </g>
            )
          })}
        </svg>
        <p className="mt-1 text-center text-[13px] text-muted">Drawn the way your dentist sees it, so your right side is on the left. Tap a tooth.</p>
      </div>

      <div className="min-h-[340px]">
        <AnimatePresence mode="wait">
          {!sel && (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <p className="font-serif text-3xl font-light leading-snug md:text-4xl">Which one is bothering you?</p>
              <p className="mt-4 max-w-md text-muted">Pick the tooth, tell us how it feels, and we'll tell you what it usually turns out to be and what it costs here. It takes about ten seconds.</p>
            </motion.div>
          )}
          {sel && !result && (
            <motion.div key="sym" initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
              <p className="eyebrow">{sel.upper ? 'Upper' : 'Lower'} {side(sel)} · {label[sel.kind]}</p>
              <p className="mt-3 font-serif text-3xl font-light">How does it feel?</p>
              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {symptoms.map((s) => (
                  <button key={s.id} onClick={() => setSym(s.id)} className="rounded-xl border border-ink/15 bg-white/60 px-4 py-3.5 text-left text-[15px] transition hover:border-teal hover:bg-teal-soft/50">{s.text}</button>
                ))}
              </div>
            </motion.div>
          )}
          {result && sel && (
            <motion.div key="res" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
              <p className="eyebrow">Most likely</p>
              <p className="mt-3 font-serif text-4xl font-light">{result.tr.name}</p>
              <p className="mt-4 max-w-md text-[16px] leading-relaxed text-ink/80">{result.why}</p>
              <dl className="mt-6 grid max-w-md grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-ink/15 pt-5 text-[15px]">
                <dt className="text-muted">Usually costs</dt><dd>{result.tr.price}</dd>
                <dt className="text-muted">Time</dt><dd>{result.tr.time}</dd>
              </dl>
              {result.urgent && <p className="mt-5 max-w-md rounded-lg bg-clay-soft px-4 py-3 text-[15px]">If there is swelling in your face or you have a fever, message us on WhatsApp today. We keep two evening slots for this.</p>}
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to={`/book?t=${result.tr.slug}`} className="btn-dark">Book for this <ArrowRight size={16} /></Link>
                <button onClick={() => { setSel(null); setSym(null) }} className="btn-line"><RotateCcw size={15} /> Start again</button>
              </div>
              <p className="mt-5 text-[13px] text-muted">A guide, not a diagnosis. We'll confirm with a proper look.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
