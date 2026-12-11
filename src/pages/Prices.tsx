import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'

const table: [string, [string, string][]][] = [
  ['Check-ups & X-rays', [['Check-up (adult)', '2,000'], ['Check-up (child under 12)', '1,500'], ['Small X-ray, per film', '1,200'], ['OPG (full mouth) X-ray', '2,500'], ['Emergency appointment', '2,500']]],
  ['Cleaning & gums', [['Scale & polish', '4,500 – 6,000'], ['Deep cleaning, per quarter of mouth', '6,000'], ['Air polish stain removal', '3,500']]],
  ['Fillings & root canals', [['Tooth-coloured filling', '5,000 – 8,000'], ['Root canal, front tooth', '15,000'], ['Root canal, premolar', '20,000'], ['Root canal, molar', '25,000 – 35,000']]],
  ['Crowns, bridges & implants', [['Porcelain-fused-to-metal crown', '18,000'], ['Zirconia crown', '35,000 – 45,000'], ['Bridge, per unit', 'same as crown'], ['Implant with crown', '140,000 – 180,000']]],
  ['Extractions', [['Simple extraction', '4,000'], ['Surgical wisdom tooth', '15,000 – 25,000']]],
  ['Cosmetic', [['Take-home whitening trays', '18,000'], ['In-chair whitening', '30,000'], ['Composite bonding, per tooth', '12,000'], ['Porcelain veneer, per tooth', '40,000 – 55,000']]],
  ['Straightening', [['Orthodontic consultation & records', '5,000'], ['Metal braces, full treatment', '150,000'], ['Ceramic braces, full treatment', '190,000'], ['Clear aligners, full treatment', 'from 250,000']]],
  ['Children', [['Fissure sealant, per tooth', '2,500'], ['Fluoride varnish', '3,000'], ['Milk tooth filling', '3,500']]],
]

export default function Prices() {
  return (
    <>
      <PageHead eyebrow="Prices" title={<>Our price list, <em className="text-teal">in full.</em></>}>
        All prices are in Pakistani rupees and were last updated in December 2026. Where there's a range, we'll give you the exact figure after your check-up, before any work starts.
      </PageHead>
      <div className="wrap grid gap-x-16 gap-y-12 md:grid-cols-2">
        {table.map(([h, rows], i) => (
          <Reveal key={h} delay={(i % 2) * 0.06}>
            <h2 className="font-serif text-2xl">{h}</h2>
            <table className="mt-4 w-full text-[15px]">
              <tbody>
                {rows.map(([n, p]) => (
                  <tr key={n} className="border-t border-ink/15">
                    <td className="py-3 pr-4">{n}</td>
                    <td className="whitespace-nowrap py-3 text-right tabular-nums">{p.startsWith('same') || p.startsWith('from') ? p : `Rs ${p}`}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        ))}
      </div>
      <Reveal className="wrap mt-16">
        <div className="grid gap-6 rounded-[4px] bg-bone p-8 md:grid-cols-3 md:p-10">
          <p className="font-serif text-xl">Instalments</p>
          <p className="text-[15px] text-muted md:col-span-2">Braces, aligners and implants can be paid in monthly instalments over the length of treatment at no extra cost. We'll set the schedule with you at the start. Itemised receipts are available for corporate panels and insurance claims.</p>
        </div>
        <Link to="/book" className="btn-dark mt-8">Book a check-up</Link>
      </Reveal>
    </>
  )
}
