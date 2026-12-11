import { clinic, hours, dayNames, photos } from '../data/clinic'
import { fmt, karachiNow } from '../data/time'
import PageHead from '../components/PageHead'
import Photo from '../components/Photo'
import Reveal from '../components/Reveal'
import OpenBadge from '../components/OpenBadge'

function StreetSketch() {
  return (
    <svg viewBox="0 0 600 420" className="h-full w-full" role="img" aria-label="Sketch map showing the clinic on the side lane off Main Boulevard, Gulberg III">
      <rect width="600" height="420" fill="#EDE5D8" />
      <g stroke="#FFFDF8" strokeLinecap="round">
        <path d="M-10 120 L610 160" strokeWidth="46" />
        <path d="M380 -10 L340 430" strokeWidth="22" />
        <path d="M120 -10 L90 430" strokeWidth="16" />
        <path d="M90 300 L610 330" strokeWidth="14" />
      </g>
      <g fill="#1E2A2B" fillOpacity=".08">
        <rect x="150" y="190" width="160" height="90" rx="3" /><rect x="400" y="190" width="170" height="110" rx="3" />
        <rect x="150" y="345" width="160" height="70" rx="3" /><rect x="160" y="20" width="180" height="70" rx="3" />
        <rect x="420" y="20" width="160" height="80" rx="3" />
      </g>
      <text x="40" y="104" className="fill-ink/60 font-sans text-[13px] font-semibold uppercase tracking-[0.15em]" transform="rotate(3.7 40 104)">Main Boulevard</text>
      <text x="354" y="410" className="fill-ink/50 font-sans text-[11px]" transform="rotate(-84 354 410)">Side lane</text>
      <text x="420" y="345" className="fill-ink/50 font-sans text-[11px]">Parking after 6pm</text>
      <rect x="400" y="190" width="70" height="55" rx="3" fill="#1F5552" />
      <circle cx="435" cy="217" r="9" fill="#C0714F" />
      <path d="M445 240 q40 -40 80 -10" stroke="#C0714F" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
      <text x="480" y="222" className="fill-ink font-serif text-[16px] italic">We're here, 1st floor</text>
      <text x="400" y="268" className="fill-ink/60 font-sans text-[11px]">Shifa Pharmacy (ground)</text>
    </svg>
  )
}

export default function Contact() {
  const today = karachiNow().day
  const order = [1, 2, 3, 4, 5, 6, 0]
  return (
    <>
      <PageHead eyebrow="Find us" title={<>Upstairs from the pharmacy, <em className="text-teal">side entrance.</em></>}>
        <OpenBadge className="text-ink" />
      </PageHead>
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <div className="aspect-[10/7] overflow-hidden rounded-[4px]"><StreetSketch /></div>
          <a href="https://maps.google.com/?q=Gulberg+III+Lahore" target="_blank" rel="noreferrer" className="link-u mt-4 inline-block font-semibold">Open in Google Maps</a>
          <Photo src={photos.room1} label="Treatment room 1" tone="bone" className="mt-8 aspect-[16/9] rounded-[4px]" />
        </Reveal>
        <div className="space-y-10 lg:col-span-4 lg:col-start-9">
          <Reveal>
            <p className="font-serif text-2xl">{clinic.addressLines.join(', ')}</p>
            <p className="mt-3 text-[15px] text-muted">{clinic.directions}</p>
            <p className="mt-3 text-[15px] text-muted">{clinic.parking}</p>
          </Reveal>
          <Reveal>
            <p className="eyebrow">Hours</p>
            <ul className="mt-4 text-[15px]">
              {order.map((d) => (
                <li key={d} className={`flex justify-between border-t border-ink/15 py-2.5 ${d === today ? 'font-semibold text-teal' : ''}`}>
                  <span>{dayNames[d]}{d === today && ' (today)'}</span>
                  <span>{hours[d].length ? hours[d].map((s) => `${fmt(s.open)}–${fmt(s.close)}`).join(' & ') : 'Closed'}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[13px] text-muted">Closed on both Eid holidays and 14 August.</p>
          </Reveal>
          <Reveal>
            <p className="eyebrow">Reach us</p>
            <ul className="mt-4 space-y-2">
              <li><a className="link-u" href={`tel:${clinic.phone.replace(/\s/g, '')}`}>{clinic.phone}</a> <span className="text-muted">(landline)</span></li>
              <li><a className="link-u" href={`https://wa.me/92${clinic.whatsapp.replace(/\s/g, '').slice(1)}`}>{clinic.whatsapp}</a> <span className="text-muted">(WhatsApp)</span></li>
              <li><a className="link-u" href={`mailto:${clinic.email}`}>{clinic.email}</a></li>
            </ul>
            <p className="mt-5 rounded-lg bg-clay-soft px-4 py-3 text-[15px]">In pain after hours? {clinic.emergency}</p>
          </Reveal>
        </div>
      </div>
    </>
  )
}
