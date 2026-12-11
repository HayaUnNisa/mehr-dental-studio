import { useEffect, useState } from 'react'
import { openStatus } from '../data/time'

export default function OpenBadge({ className = '' }: { className?: string }) {
  const [s, setS] = useState(openStatus())
  useEffect(() => { const t = setInterval(() => setS(openStatus()), 60000); return () => clearInterval(t) }, [])
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="relative flex h-2 w-2">
        {s.open && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />}
        <span className={`relative inline-flex h-2 w-2 rounded-full ${s.open ? 'bg-emerald-600' : 'bg-clay'}`} />
      </span>
      {s.text}
    </span>
  )
}
