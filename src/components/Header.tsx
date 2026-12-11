import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone } from 'lucide-react'
import { clinic } from '../data/clinic'
import OpenBadge from './OpenBadge'

const nav = [
  ['Treatments', '/treatments'],
  ['Prices', '/prices'],
  ['Our team', '/team'],
  ['Before & after', '/before-after'],
  ['Patient guide', '/patient-guide'],
  ['Find us', '/contact'],
]

export function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${clinic.name} home`}>
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
        <circle cx="17" cy="17" r="16" fill="#1F5552" />
        <path d="M9 15c2.5 7.5 13.5 7.5 16 0" stroke="#F6F1E9" strokeWidth="2.4" fill="none" strokeLinecap="round" className="origin-center transition-transform duration-500 group-hover:scale-y-125" />
        <circle cx="25" cy="10.5" r="2" fill="#C0714F" />
      </svg>
      <span className="leading-none">
        <span className="block font-serif text-[21px] font-medium">Mehr</span>
        <span className="block text-[10.5px] font-semibold uppercase tracking-[0.2em] text-muted">Dental Studio</span>
      </span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const loc = useLocation()
  useEffect(() => setOpen(false), [loc.pathname])
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40)
    f(); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f)
  }, [])

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-teal-deep text-[13px] text-paper/90">
        <div className="wrap flex h-9 items-center justify-between gap-4">
          <OpenBadge />
          <span className="hidden sm:block">Gulberg III, Lahore · <a className="hover:text-white" href={`tel:${clinic.phone.replace(/\s/g, '')}`}>{clinic.phone}</a></span>
        </div>
      </div>
      <div className={`border-b transition-colors ${scrolled ? 'border-ink/10 bg-paper/95 backdrop-blur' : 'border-transparent bg-paper'}`}>
        <div className="wrap flex h-[72px] items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-7 lg:flex">
            {nav.map(([l, h]) => (
              <NavLink key={h} to={h} className={({ isActive }) => `text-[15px] transition-colors hover:text-teal ${isActive ? 'text-teal font-semibold' : 'text-ink/80'}`}>{l}</NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/book" className="btn-dark hidden sm:inline-flex">Book a visit</Link>
            <a href={`tel:${clinic.phone.replace(/\s/g, '')}`} className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 sm:hidden" aria-label="Call"><Phone size={18} /></a>
            <button onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 lg:hidden" aria-label="Menu">{open ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {open && (
          <div className="border-t border-ink/10 bg-paper lg:hidden">
            <div className="wrap flex flex-col py-3">
              {nav.map(([l, h]) => <Link key={h} to={h} className="border-b border-ink/10 py-3.5 font-serif text-xl">{l}</Link>)}
              <Link to="/book" className="btn-dark mt-4 justify-center">Book a visit</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
