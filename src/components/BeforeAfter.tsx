import { useState } from 'react'
import { MoveHorizontal } from 'lucide-react'
import type { Case } from '../data/clinic'

function Shot({ c, before }: { c: Case; before?: boolean }) {
  const { x, y, w, h } = c.region
  return (
    <div className="absolute inset-0">
      <img src={c.src} alt={before ? `${c.title}, before` : `${c.title}, after`} draggable={false} loading="lazy"
        className="absolute inset-0 h-full w-full object-cover" style={before ? { filter: 'saturate(1.05) brightness(.97)' } : { filter: 'brightness(1.03)' }} />
      {before && (
        <span className="pointer-events-none absolute" style={{
          left: `${x - w / 2}%`, top: `${y - h / 2}%`, width: `${w}%`, height: `${h}%`,
          background: `radial-gradient(ellipse closest-side, rgba(196,150,62,${c.stain}) 0%, rgba(196,150,62,${c.stain * 0.75}) 55%, rgba(196,150,62,0) 100%)`,
          mixBlendMode: 'multiply',
        }} />
      )}
    </div>
  )
}

export default function BeforeAfter({ c, className = '' }: { c: Case; className?: string }) {
  const [pos, setPos] = useState(50)
  return (
    <div className={`relative aspect-[3/2] select-none overflow-hidden rounded-[4px] bg-bone ${className}`}>
      <Shot c={c} before />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}><Shot c={c} /></div>
      <span className="absolute left-3 top-3 rounded-full bg-ink/75 px-2.5 py-1 text-[12px] font-semibold text-paper">Before</span>
      <span className="absolute right-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[12px] font-semibold text-ink">After</span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-paper/90" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-ink shadow-md"><MoveHorizontal size={18} /></span>
      </div>
      <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(+e.target.value)} aria-label="Drag to compare before and after" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  )
}
