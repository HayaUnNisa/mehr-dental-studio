import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="wrap py-28 text-center">
      <p className="font-serif text-[120px] font-light leading-none text-clay/70">4<span className="text-teal">0</span>4</p>
      <h1 className="mt-6 text-4xl font-light">This page has gone missing, like a wisdom tooth.</h1>
      <Link to="/" className="btn-dark mt-8">Back to the homepage</Link>
    </section>
  )
}
