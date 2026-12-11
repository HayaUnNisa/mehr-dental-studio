import { useState } from 'react'

// Shows the photo; if it fails to load, a calm tonal placeholder
// with a caption, so the layout still reads like a real photo slot.
export default function Photo({ src, label, className = '', tone = 'teal', labelRight = false, pos }: { src: string; label: string; className?: string; tone?: 'teal' | 'clay' | 'bone'; labelRight?: boolean; pos?: string }) {
  const [ok, setOk] = useState(true)
  const bg = { teal: 'from-teal-soft to-[#BFD2CC]', clay: 'from-clay-soft to-[#E5C3AE]', bone: 'from-bone to-[#DDD2C0]' }[tone]
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${bg} ${className}`}>
      {ok ? (
        <img src={src} alt={label} onError={() => setOk(false)} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: pos }} loading="lazy" />
      ) : (
        <div className="absolute inset-0">
          <svg className="absolute inset-0 h-full w-full opacity-[0.18]" aria-hidden>
            <defs><pattern id={`p-${label.length}`} width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="22" stroke="#1E2A2B" strokeWidth="1" /></pattern></defs>
            <rect width="100%" height="100%" fill={`url(#p-${label.length})`} />
          </svg>
          <span className={`absolute bottom-3 ${labelRight ? 'right-3' : 'left-3'} rounded-full bg-paper/85 px-3 py-1 text-[12px] font-medium text-ink/70`}>Photo · {label}</span>
        </div>
      )}
    </div>
  )
}
