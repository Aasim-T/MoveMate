import Link from 'next/link';
import { MapPin, Sparkle } from 'lucide-react';

export function route(screen, persona = 'ananya') {
  return '/' + screen + (persona === 'ananya' ? '' : '/' + persona);
}

export function Brand() {
  return <span className="brand"><Sparkle aria-hidden="true" /> MoveMate AI</span>;
}

export function Action({ href, children, primary = false, className = '' }) {
  return <Link className={['button', primary && 'primary', className].filter(Boolean).join(' ')} href={href}>{children}</Link>;
}

export function Location({ onboarding = false }) {
  return <div className="location">
    <span className="location-name"><MapPin aria-hidden="true" />{onboarding ? 'Your next chapter' : 'Chennai, Tamil Nadu'}</span>
    <span className="mobile-brand"><Brand /></span>
    <span className="eyebrow desktop-demo">Illustrative demo</span>
    <span className="eyebrow mobile-demo">Demo</span>
  </div>;
}

export function Heading({ eyebrow, title, intro }) {
  return <header className="page-heading">
    <p className="eyebrow">{eyebrow}</p>
    <h1>{title}</h1>
    <p>{intro}</p>
  </header>;
}

export function Hero({ eyebrow, title, description, children, aside, warning = false }) {
  return <section className={warning ? 'hero warning' : 'hero'}>
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{description}</p>
      {children}
    </div>
    {aside}
  </section>;
}

export function Cards({ cards, persona }) {
  return <div className="grid three">
    {cards.map(([label, title, meta, description, foot, link]) => <article className="panel listing" key={title}>
      <p className="eyebrow">{label}</p>
      <h3>{title}</h3>
      {meta && <p className="small">{meta}</p>}
      {description && <p>{description}</p>}
      {foot && (link
        ? <Link className="card-link" href={route(link, persona)}>{foot} <span aria-hidden="true">→</span></Link>
        : <strong>{foot}</strong>)}
    </article>)}
  </div>;
}

export function Footer() {
  return <footer className="smallprint">Illustrative sample data. Features and listings are for demonstration.</footer>;
}
