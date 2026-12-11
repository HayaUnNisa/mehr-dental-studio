import { hours, dayNames } from './clinic'

// Current day/minutes in Pakistan time, whatever the visitor's timezone.
export function karachiNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '0'
  const map: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 }
  return { day: map[get('weekday')], mins: (+get('hour') % 24) * 60 + +get('minute') }
}

const toMins = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }
export const fmt = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  const hh = ((h + 11) % 12) + 1
  return `${hh}${m ? ':' + String(m).padStart(2, '0') : ''}${h < 12 ? 'am' : 'pm'}`
}

export function openStatus() {
  const { day, mins } = karachiNow()
  for (const s of hours[day]) {
    if (mins >= toMins(s.open) && mins < toMins(s.close)) {
      const left = toMins(s.close) - mins
      return { open: true, text: left <= 45 ? `Open, closing soon (${fmt(s.close)})` : `Open now · until ${fmt(s.close)}` }
    }
  }
  const later = hours[day].find((s) => toMins(s.open) > mins)
  if (later) return { open: false, text: `Closed · opens again at ${fmt(later.open)} today` }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7
    if (hours[d].length) return { open: false, text: `Closed · opens ${i === 1 ? 'tomorrow' : dayNames[d]} at ${fmt(hours[d][0].open)}` }
  }
  return { open: false, text: 'Closed' }
}
