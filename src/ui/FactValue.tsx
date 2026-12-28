import type { Fact } from '../content/property'

const href = (f: Fact) => {
  const v = f.value!, digits = v.replace(/[^\d+]/g, '')
  if (f.link === 'tel') return `tel:${digits}`
  if (f.link === 'mailto') return `mailto:${v}`
  if (f.link === 'whatsapp') return `https://wa.me/${digits.replace(/\D/g, '')}`
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v)}`
}

/** A confirmed fact, or an unmistakable placeholder for one. */
export function FactValue({ fact }: { fact: Fact }) {
  if (fact.value === null) return <span className="pending">To be confirmed</span>
  return fact.link ? <a className="fact-link" href={href(fact)}>{fact.value}</a> : <>{fact.value}</>
}

export const FactList = ({ facts, className = '' }: { facts: Fact[]; className?: string }) => (
  <dl className={`facts ${className}`}>
    {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd><FactValue fact={f} /></dd></div>)}
  </dl>
)
