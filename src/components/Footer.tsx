import { Link } from 'react-router-dom'
import { clinic, hours, dayNames } from '../data/clinic'
import { fmt } from '../data/time'

export default function Footer() {
  const order = [1, 2, 3, 4, 5, 6, 0]
  return (
    <footer className="mt-24 bg-ink text-paper/80">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-serif text-3xl leading-tight text-paper">Mehr<br /><span className="italic text-paper/60">Dental Studio</span></p>
          <p className="mt-5 max-w-xs text-[15px]">Family dentistry in Gulberg since {clinic.founded}. Same three dentists, same receptionist, same building.</p>
        </div>
        <div className="md:col-span-3">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-paper/50">Visit</p>
          <p>{clinic.addressLines.join(', ')}</p>
          <p className="mt-2 text-[15px] text-paper/60">{clinic.directions}</p>
        </div>
        <div className="md:col-span-3">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-paper/50">Hours</p>
          <ul className="space-y-1 text-[15px]">
            {order.map((d) => (
              <li key={d} className="flex justify-between gap-3"><span>{dayNames[d].slice(0, 3)}</span><span className="text-right">{hours[d].length ? hours[d].map((s) => `${fmt(s.open)}–${fmt(s.close)}`).join(', ') : 'Closed'}</span></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-paper/50">Contact</p>
          <ul className="space-y-1.5 text-[15px]">
            <li>{clinic.phone}</li>
            <li>WhatsApp {clinic.whatsapp}</li>
            <li>{clinic.email}</li>
            <li className="pt-2"><Link className="link-u text-paper" to="/book">Book online</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="wrap flex flex-col gap-2 py-5 text-[13px] text-paper/50 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Mehr Dental Studio</span>
          <span>Concept site designed by Desiglo. Clinic, people and reviews are fictional.</span>
        </div>
      </div>
    </footer>
  )
}
