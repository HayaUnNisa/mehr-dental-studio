// All clinic content lives here. For a real client, replace this file's content
// (name, people, prices, reviews) with their actual details.

// Free photos from Unsplash (unsplash.com/license), loaded straight from their CDN.
// For a real client, swap these for the clinic's own photos.
export const img = (id: string, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`
export const photos = {
  surgery: img('photo-1629909613654-28e377c37b09', 1400),
  chair: img('photo-1681939282781-341ac4f61996', 900),
  room1: img('photo-1643660526741-094639fbe53a', 1400),
  room2: img('photo-1734518352234-a58257a579be', 1400),
  smileA: img('photo-1654373535457-383a0a4d00f9', 1200),
  smileB: img('photo-1677026010083-78ec7f1b84ed', 1200),
  smileC: img('photo-1663182234283-28941e7612da', 1200),
  smileD: img('photo-1489278353717-f64c6ee8a4d2', 1200),
}
export const groupPhoto: Record<string, string> = {
  'Everyday care': photos.chair,
  'Fixing problems': photos.room2,
  Cosmetic: photos.smileA,
  Straightening: photos.smileB,
  Children: photos.smileC,
}

export const clinic = {
  name: 'Mehr Dental Studio',
  short: 'Mehr',
  addressLines: ['41-E1, Gulberg III', 'Lahore 54660'],
  directions:
    'First floor, above Shifa Pharmacy. Use the side lane entrance next to the bakery. There is a lift.',
  parking: 'Free parking in the lane behind the building after 6pm. Before that, use the paid lot on Main Boulevard.',
  phone: '042 3578 2240',
  whatsapp: '0321 4417 090',
  email: 'hello@mehrdental.pk',
  emergency: '0321 4417 090 (WhatsApp first, we call back within 30 minutes until 11pm)',
  rating: { score: 4.9, count: 312 },
  founded: 2014,
}

// Times are in Pakistan time (Asia/Karachi). 0 = Sunday.
export type Session = { open: string; close: string }
export const hours: Record<number, Session[]> = {
  0: [],
  1: [{ open: '11:00', close: '14:00' }, { open: '17:00', close: '21:00' }],
  2: [{ open: '11:00', close: '14:00' }, { open: '17:00', close: '21:00' }],
  3: [{ open: '11:00', close: '14:00' }, { open: '17:00', close: '21:00' }],
  4: [{ open: '11:00', close: '14:00' }, { open: '17:00', close: '21:00' }],
  5: [{ open: '17:00', close: '21:00' }],
  6: [{ open: '11:00', close: '14:00' }, { open: '17:00', close: '21:00' }],
}
export const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export type Treatment = {
  slug: string
  name: string
  group: 'Everyday care' | 'Fixing problems' | 'Cosmetic' | 'Straightening' | 'Children'
  line: string
  price: string
  time: string
  visits: string
  intro: string
  steps: string[]
  after: string[]
  honest: string
}

export const treatments: Treatment[] = [
  {
    slug: 'check-up-and-cleaning',
    name: 'Check-up & cleaning',
    group: 'Everyday care',
    line: 'The appointment most people put off for three years. Forty-five minutes, no lecture.',
    price: 'Rs 2,000 check-up · Rs 4,500 to 6,000 scale & polish',
    time: '45 to 60 min',
    visits: '1 visit',
    intro:
      'We look at every tooth, check your gums, and take X-rays only if something needs a closer look. Saima, our hygienist, then removes tartar and stains. If you have not had a cleaning in a while, it may take two shorter sittings so your gums are not sore.',
    steps: [
      'A short chat about anything bothering you, and any medicines you take',
      'Full check of teeth, gums, tongue and bite',
      'Digital X-ray if needed (Rs 1,200 per film, we tell you before taking it)',
      'Scaling with an ultrasonic scaler, then polishing',
      'You leave with a written plan and prices, with no pressure to book anything',
    ],
    after: ['Gums may feel tender for a day', 'Avoid tea and coffee for two hours if we polished stains', 'Come back in six months, or twelve if your gums are healthy'],
    honest: 'Cleaning will not make teeth whiter than their natural shade. It removes stains, which often looks like a big change.',
  },
  {
    slug: 'fillings',
    name: 'Tooth-coloured fillings',
    group: 'Fixing problems',
    line: 'Small cavities fixed in one sitting, matched to the shade of your tooth.',
    price: 'Rs 5,000 to 8,000 per tooth',
    time: '30 to 50 min',
    visits: '1 visit',
    intro:
      'We use composite (white) fillings, not silver. We numb the area first and check that you are numb before starting. Most people say the injection was the only part they felt.',
    steps: ['Numbing gel, then a local anaesthetic', 'Decay removed and the tooth cleaned', 'Filling placed in layers and hardened with a blue light', 'Bite checked and polished'],
    after: ['Do not chew on that side until the numbness wears off (about 2 hours)', 'Mild sensitivity to cold for a few days is normal'],
    honest: 'If the cavity is deep and close to the nerve, a filling may not be enough. We will tell you before we start, not halfway through.',
  },
  {
    slug: 'root-canal',
    name: 'Root canal treatment',
    group: 'Fixing problems',
    line: 'Saves a tooth that is infected or throbbing at night. Done under a microscope.',
    price: 'Rs 15,000 front tooth · Rs 25,000 to 35,000 back tooth',
    time: '60 to 90 min',
    visits: '1 to 2 visits',
    intro:
      'Dr Ayesha does all our root canals. Most take a single long visit. If the infection is heavy, we clean it, put medicine inside and finish a week later. Back teeth usually need a crown afterwards so they do not crack.',
    steps: ['X-ray to see the roots', 'Tooth numbed and isolated with a rubber sheet', 'Infected nerve removed and canals cleaned', 'Canals sealed, tooth filled', 'Crown planned for back teeth'],
    after: ['Tenderness when biting for 2 to 4 days', 'Take the painkiller we suggest on the first night', 'Avoid hard food on that tooth until the crown is fitted'],
    honest: 'Root canals have a bad reputation from older techniques. With good numbing, most patients find it similar to a long filling.',
  },
  {
    slug: 'crowns',
    name: 'Crowns & bridges',
    group: 'Fixing problems',
    line: 'A cap for a weak or broken tooth. Zirconia or porcelain, made in a Lahore lab we have used for nine years.',
    price: 'Rs 18,000 porcelain-fused · Rs 35,000 to 45,000 zirconia',
    time: '2 sittings, about 1 week apart',
    visits: '2 visits',
    intro:
      'We shape the tooth, take a scan, and fit a temporary crown the same day. The permanent crown comes back from the lab in five to seven working days.',
    steps: ['Tooth shaped and shade matched in daylight', 'Digital scan, no gooey trays', 'Temporary crown fitted', 'Permanent crown checked, adjusted and cemented'],
    after: ['Avoid sticky sweets on the temporary crown', 'Floss by pulling the floss out sideways, not up'],
    honest: 'Zirconia is stronger and looks more natural at the front. For back teeth, porcelain-fused crowns are a perfectly good, cheaper option.',
  },
  {
    slug: 'extractions',
    name: 'Extractions & wisdom teeth',
    group: 'Fixing problems',
    line: 'Simple extractions and surgical wisdom teeth, with clear aftercare sent on WhatsApp.',
    price: 'Rs 4,000 simple · Rs 15,000 to 25,000 surgical wisdom tooth',
    time: '20 to 60 min',
    visits: '1 visit + check',
    intro:
      'We only take a tooth out when it cannot be saved or is causing trouble. Wisdom teeth get an OPG X-ray first so we can see how close they sit to the nerve.',
    steps: ['OPG X-ray for wisdom teeth (Rs 2,500)', 'Local anaesthetic', 'Tooth removed, stitches if needed', 'Gauze, instructions and a check-up call the next day'],
    after: ['Bite on gauze for 30 minutes', 'No spitting, straws or smoking for 48 hours', 'Soft, cool food for the first day'],
    honest: 'Swelling peaks on day two or three after wisdom tooth surgery. Plan a quiet couple of days.',
  },
  {
    slug: 'whitening',
    name: 'Teeth whitening',
    group: 'Cosmetic',
    line: 'In-chair or take-home trays. Usually 3 to 6 shades lighter, depending on your teeth.',
    price: 'Rs 18,000 take-home trays · Rs 30,000 in-chair',
    time: '75 min in-chair · 2 weeks at home',
    visits: '1 to 2 visits',
    intro:
      'We check your teeth and clean them first, because whitening over tartar gives patchy results. We photograph your starting shade so you can see the real difference, not just remember it.',
    steps: ['Shade recorded with a shade guide and photo', 'Cleaning if needed', 'Gums protected, gel applied in three rounds (in-chair)', 'Or: custom trays made, gel used at home for 10 to 14 nights'],
    after: ['Avoid tea, coffee, paan and cola for 48 hours', 'Some sensitivity for a day or two is common'],
    honest: 'Whitening does not change the colour of fillings or crowns. If you have front fillings, they may need replacing afterwards to match.',
  },
  {
    slug: 'veneers',
    name: 'Veneers & smile design',
    group: 'Cosmetic',
    line: 'Thin porcelain or composite shells for chipped, gappy or uneven front teeth.',
    price: 'Rs 12,000 composite · Rs 40,000 to 55,000 porcelain, per tooth',
    time: '2 to 3 visits',
    visits: '2 to 3 visits',
    intro:
      'Before anything is shaped, we make a trial smile in temporary material so you can see it in your own mouth and show your family. Only when you are happy do we go ahead.',
    steps: ['Photos, scan and a long conversation about what you want', 'Trial smile fitted for you to try', 'Minimal shaping, scan sent to the lab', 'Veneers bonded and polished'],
    after: ['Do not open bottles or bite nails', 'A night guard is advised if you grind'],
    honest: 'Sometimes whitening plus a little bonding gives 80% of the result for a fifth of the price. We will say so if that is the case.',
  },
  {
    slug: 'aligners-and-braces',
    name: 'Aligners & braces',
    group: 'Straightening',
    line: 'Clear aligners or fixed braces with Dr Hamza, our orthodontist. Tuesdays and Saturdays.',
    price: 'Rs 150,000 metal braces · aligners from Rs 250,000',
    time: '6 to 24 months',
    visits: 'Every 4 to 8 weeks',
    intro:
      'The first orthodontic consultation includes photos, a scan and an OPG, and you get a written plan with the full cost, including retainers. Instalments over the treatment are available.',
    steps: ['Consultation, scan and X-ray (Rs 5,000, adjusted in fee if you start)', 'Plan with a 3D preview of the end result', 'Braces fitted or first aligners given', 'Regular reviews', 'Retainers at the end (included)'],
    after: ['Aligners need wearing 22 hours a day', 'Brush after meals before putting aligners back in'],
    honest: 'Aligners only work if you wear them. If you know you will not, braces are the more reliable choice.',
  },
  {
    slug: 'implants',
    name: 'Dental implants',
    group: 'Fixing problems',
    line: 'A permanent replacement for a missing tooth, planned on a 3D scan.',
    price: 'Rs 140,000 to 180,000 per implant with crown',
    time: '3 to 6 months total',
    visits: '3 to 4 visits',
    intro:
      'We take a CBCT scan (done at a partner centre on Jail Road) to check bone and plan the exact position. The implant heals for about three months before the crown is fitted.',
    steps: ['CBCT scan and planning', 'Implant placed under local anaesthetic', 'Healing period with a temporary tooth if it shows', 'Final crown fitted'],
    after: ['Soft food for a week', 'Antibiotic and mouthwash as prescribed', 'Smokers: implants fail more often, we will talk about this honestly'],
    honest: 'Implants are not right for everyone. If bone is thin or you have uncontrolled diabetes, a bridge may be the better choice.',
  },
  {
    slug: 'childrens-dentistry',
    name: "Children's dentistry",
    group: 'Children',
    line: 'Wednesday afternoons are for children with Dr Sana. Slow, patient, with a lot of explaining.',
    price: 'Rs 1,500 check-up · Rs 2,500 per sealant · Rs 3,000 fluoride',
    time: '30 min',
    visits: 'Every 6 months',
    intro:
      "A child's first visit is mostly about sitting in the chair, counting teeth and riding it up and down. We do not do any treatment on a first visit unless it is urgent.",
    steps: ['Ride in the chair, count teeth with a mirror', 'Gentle check and clean', 'Fluoride varnish or sealants if needed', 'A sticker and a small toothbrush to take home'],
    after: ['No eating for 30 minutes after fluoride', 'Parents: we will show you how to brush for them until about age 8'],
    honest: 'Milk teeth matter. Infections in them can affect the adult teeth growing underneath.',
  },
]

export type Person = {
  id: string
  name: string
  role: string
  quals: string
  days: string
  years: string
  bio: string
  aside: string
  photo: string
  pos?: string
}

export const team: Person[] = [
  {
    id: 'ayesha',
    name: 'Dr Ayesha Mehr',
    role: 'Principal dentist, root canals',
    quals: 'BDS (Lahore), FCPS Operative Dentistry · PMDC registered',
    days: 'Mon to Sat',
    years: 'In practice since 2009',
    bio: 'Ayesha opened the studio in 2014 after five years at a teaching hospital. She does all root canal treatment here and most of the fillings and crowns.',
    aside: 'Will turn the screen towards you and explain the X-ray. Patients say she is the first dentist who did.',
    photo: img('photo-1659353888906-adb3e0041693', 900), pos: '50% 30%',
  },
  {
    id: 'hamza',
    name: 'Dr Hamza Qureshi',
    role: 'Orthodontist, braces & aligners',
    quals: 'BDS, MOrth (RCS Edinburgh) · PMDC registered',
    days: 'Tue & Sat',
    years: 'In practice since 2013',
    bio: 'Hamza trained in orthodontics in Edinburgh and joined Mehr in 2019. He treats teenagers and adults, and is careful about who aligners will and will not work for.',
    aside: 'Keeps a box of old retainers to show how small they really are. Plays club cricket on Sundays.',
    photo: img('photo-1612349317150-e413f6a5b16d', 900), pos: '48% 30%',
  },
  {
    id: 'sana',
    name: 'Dr Sana Iqbal',
    role: "Children's & general dentist",
    quals: 'BDS, MSc Paediatric Dentistry · PMDC registered',
    days: 'Mon, Wed, Thu',
    years: 'In practice since 2016',
    bio: 'Sana sees most of our younger patients and nervous adults. Wednesday afternoons are kept free for children so nobody feels rushed.',
    aside: "Has a hand puppet called Daant Sahib. It's been to more check-ups than most people.",
    photo: img('photo-1623854767648-e7bb8009f0db', 900), pos: '50% 35%',
  },
  {
    id: 'saima',
    name: 'Saima Khalid',
    role: 'Dental hygienist',
    quals: 'Diploma in Dental Hygiene · 11 years experience',
    days: 'Mon to Sat',
    years: 'With us since 2015',
    bio: 'Saima does our cleanings and gum care, and teaches flossing in a way people actually remember.',
    aside: 'Has strong opinions about electric toothbrushes (she is for them).',
    photo: img('photo-1681939282741-9ace0a227977', 900), pos: '72% 40%',
  },
]

// Demo reviews. Replace with real Google reviews (with permission) for a client site.
export const reviews = [
  { name: 'Faraz A.', when: '2 months ago', text: "Had a root canal with Dr Ayesha and honestly expected worse. She told me what she was doing at every step. Tooth hasn't hurt since." },
  { name: 'Mahnoor K.', when: '5 months ago', text: 'Took my 4 year old for his first visit. Dr Sana spent 20 minutes just letting him play with the chair. He asks when we are going back.' },
  { name: 'Usman R.', when: '3 weeks ago', text: 'Prices on the website matched what I paid. That alone is rare. Parking is a bit of a pain before 6 though.' },
  { name: 'Hira S.', when: '1 year ago', text: 'Aligners with Dr Hamza, 14 months. He was upfront that my lower teeth would take longer and they did. Very happy with the result.' },
]

// Before/after demo: real teeth photos; the "before" stain is simulated on top.
// Region = where the teeth sit in the photo (% of width/height) for the stain overlay.
export type Case = { id: number; title: string; detail: string; who: string; src: string; stain: number; region: { x: number; y: number; w: number; h: number } }
export const cases: Case[] = [
  { id: 1, title: 'In-chair whitening', detail: 'One 75-minute session. A3 to A1 on the shade guide.', who: 'Patient, 29', src: photos.smileC, stain: 0.65, region: { x: 48, y: 52, w: 64, h: 30 } },
  { id: 2, title: 'Scale & polish for tea stains', detail: 'Two cups of doodh patti a day for ten years. One 50-minute clean.', who: 'Patient, 35', src: photos.smileB, stain: 0.8, region: { x: 64, y: 43, w: 42, h: 22 } },
  { id: 3, title: 'Take-home whitening trays', detail: '12 nights with custom trays, worn for an hour each evening.', who: 'Patient, 31', src: photos.smileD, stain: 0.65, region: { x: 71, y: 26, w: 38, h: 17 } },
]

export const faqs = [
  { q: 'Do I need an appointment, or can I walk in?', a: 'Appointments are best. We keep two slots each evening for pain and emergencies, so if it hurts, message us on WhatsApp and we will try to fit you in the same day.' },
  { q: 'Will you tell me the cost before starting?', a: 'Always. After your check-up you get a written plan with prices. If something changes during treatment, we stop and tell you before continuing.' },
  { q: 'Do you accept insurance or panel patients?', a: 'We give itemised receipts that most corporate panels and insurers accept for reimbursement. We are not on any direct-billing panels yet.' },
  { q: 'How do I pay?', a: 'Cash, debit or credit card, bank transfer, JazzCash or Easypaisa. Instalments are available for braces, aligners and implants.' },
  { q: "I'm really nervous about dentists. Is that okay?", a: 'Tell us when you book. We give nervous patients longer appointments, explain things before doing them, and agree a hand signal so you can stop us at any time.' },
  { q: 'How do you clean the instruments?', a: 'Every instrument is washed, sealed in a pouch and sterilised in a Class B autoclave. You will see us open a fresh pouch in front of you. Needles, gloves and bibs are single use.' },
  { q: 'Can I bring my child to my own appointment?', a: 'Yes, there is a corner in the waiting area with books and crayons. Our receptionist will keep an eye on them, but under-6s are better in the room with you.' },
  { q: 'Is there female staff for women patients?', a: 'Yes. Dr Ayesha, Dr Sana and Saima are all women, and you can ask for a female dentist when you book.' },
]
