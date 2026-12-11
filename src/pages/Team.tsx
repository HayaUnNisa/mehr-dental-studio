import { Link } from 'react-router-dom'
import { team } from '../data/clinic'
import PageHead from '../components/PageHead'
import Photo from '../components/Photo'
import Reveal from '../components/Reveal'

export default function Team() {
  return (
    <>
      <PageHead eyebrow="Our team" title={<>Four people. <em className="text-teal">No rotating locums.</em></>}>
        You will see the same dentist each time unless you ask otherwise. Here is who they are and which days they work.
      </PageHead>
      <div className="wrap space-y-20">
        {team.map((p, i) => (
          <Reveal key={p.id}>
            <section className={`grid items-center gap-10 md:grid-cols-12 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
              <Photo src={p.photo} pos={p.pos} label={p.name} tone={i % 2 ? 'clay' : 'teal'} className="aspect-[4/5] rounded-[4px] md:col-span-5" />
              <div className={`md:col-span-6 ${i % 2 ? 'md:col-start-1' : 'md:col-start-7'}`}>
                <p className="eyebrow">{p.role}</p>
                <h2 className="mt-3 text-5xl font-light">{p.name}</h2>
                <p className="mt-3 text-[15px] text-muted">{p.quals}</p>
                <p className="mt-6 text-lg leading-relaxed">{p.bio}</p>
                <p className="mt-5 font-serif text-lg italic text-ink/70">{p.aside}</p>
                <dl className="mt-8 flex gap-10 border-t border-ink/15 pt-5 text-[15px]">
                  <div><dt className="text-muted">Works</dt><dd>{p.days}</dd></div>
                  <div><dt className="text-muted">Experience</dt><dd>{p.years}</dd></div>
                </dl>
                {p.id !== 'saima' && <Link to={`/book?d=${p.id}`} className="link-u mt-6 inline-block font-semibold">Book with {p.name.split(' ')[1]}</Link>}
              </div>
            </section>
          </Reveal>
        ))}
        <Reveal className="rounded-[4px] bg-bone p-8 md:p-12">
          <p className="font-serif text-2xl">And Bilal at the front desk,</p>
          <p className="mt-2 max-w-2xl text-muted">who answers the phone, remembers everyone's children's names, and will find you a slot if one exists. He has been with us since the day we opened.</p>
        </Reveal>
      </div>
    </>
  )
}
