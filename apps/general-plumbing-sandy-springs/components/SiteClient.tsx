'use client';

import { useState } from 'react';
import { Wrench, Zap, Clock3, Droplets, Flame, Waves, Search, Settings, Car, Gauge, ShieldCheck, Star, Phone, MapPin, CheckCircle2, CalendarDays, MessageCircle, X, Send, ArrowRight, Menu } from 'lucide-react';

export type Service = { name: string; description: string; icon: string };
export type SiteConfig = {
  name: string; shortName: string; industry: 'plumbing' | 'auto'; location: string; phone: string;
  rating: string; reviews?: number; tagline: string; eyebrow: string; services: Service[];
  accent: string; accentDark: string; heroClass: string; emergency?: boolean; variant: number;
};

const icons: Record<string, React.ElementType> = { wrench: Wrench, zap: Zap, clock: Clock3, droplets: Droplets, flame: Flame, waves: Waves, search: Search, settings: Settings, car: Car, gauge: Gauge };
const tel = (phone: string) => `tel:${phone.replace(/\D/g, '')}`;

export function BusinessSite({ config }: { config: SiteConfig }) {
  const [menu, setMenu] = useState(false);
  const [chat, setChat] = useState(false);
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const auto = config.industry === 'auto';

  async function book(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setLoading(true);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch('/api/bookings', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      if (!res.ok) throw new Error('Unable to submit');
      setSent(true); e.currentTarget.reset();
    } finally { setLoading(false); }
  }

  return <main style={{ '--accent': config.accent, '--accent-dark': config.accentDark } as React.CSSProperties}>
    <div className="topbar"><span><ShieldCheck size={15}/> Licensed • Local • Trusted</span><a href={tel(config.phone)}><Phone size={15}/> {config.phone}</a></div>
    <nav className="nav wrap">
      <a className="brand" href="#top"><span className="brandmark">{auto ? <Car/> : <Droplets/>}</span><span>{config.shortName}<small>{auto ? 'AUTO CARE' : 'PLUMBING SERVICES'}</small></span></a>
      <button className="menubtn" onClick={() => setMenu(!menu)} aria-label="Toggle menu"><Menu/></button>
      <div className={`navlinks ${menu ? 'open' : ''}`}><a href="#services">Services</a><a href="#about">Why us</a><a href="#booking">Book online</a><a className="navcall" href={tel(config.phone)}><Phone size={17}/> Call now</a></div>
    </nav>

    <section id="top" className={`hero ${config.heroClass}`}>
      <div className="heroGlow one"/><div className="heroGlow two"/>
      <div className="wrap heroGrid">
        <div className="heroCopy">
          <div className="eyebrow"><span/> {config.eyebrow}</div>
          <h1>{config.name}</h1><p className="tagline">{config.tagline}</p>
          <div className="rating"><span className="stars">★★★★★</span><strong>{config.rating}</strong> {config.reviews ? `from ${config.reviews} local reviews` : 'rated by local customers'}</div>
          <div className="heroActions"><a className="primary" href={tel(config.phone)}><Phone/> {config.phone}</a><a className="secondary" href="#booking">Book service <ArrowRight/></a></div>
          <div className="trust"><span><CheckCircle2/> Upfront service</span><span><CheckCircle2/> Local experts</span><span><CheckCircle2/> Fast response</span></div>
        </div>
        <div className="heroVisual" aria-hidden="true">
          <div className="visualBadge"><span>{auto ? 'WE COME' : 'READY'}</span><strong>{auto ? 'TO YOU' : 'WHEN YOU NEED US'}</strong></div>
          <div className="toolArt">{auto ? <><Car className="bigIcon"/><Gauge className="smallIcon"/></> : <><Wrench className="bigIcon"/><Droplets className="smallIcon"/></>}</div>
          <div className="locationCard"><MapPin/><span><small>PROUDLY SERVING</small>{config.location}</span></div>
        </div>
      </div>
    </section>

    <section id="services" className="section wrap"><div className="sectionHead"><div><p className="kicker">WHAT WE DO</p><h2>Expert service, done right.</h2></div><p>Dependable solutions for your home or vehicle, delivered by a local team that puts your needs first.</p></div>
      <div className="services">{config.services.map((s, i) => { const Icon = icons[s.icon] || Wrench; return <article className="service" key={s.name}><span className="serviceNo">0{i + 1}</span><div className="iconbox"><Icon/></div><h3>{s.name}</h3><p>{s.description}</p><a href="#booking">Schedule service <ArrowRight/></a></article>})}</div>
    </section>

    <section id="about" className="why"><div className="wrap whyGrid"><div className="whyVisual"><div className="score"><strong>{config.rating}</strong><div><span>★★★★★</span><p>{config.reviews ? `${config.reviews} customer reviews` : 'Outstanding local rating'}</p></div></div><div className="rings"/></div>
      <div className="whyCopy"><p className="kicker">WHY CHOOSE US</p><h2>Local service you can feel good about.</h2><p>We believe great service starts with clear communication and ends with work that lasts. Our team is ready to help without the runaround.</p>
        <div className="whyList"><div><ShieldCheck/><span><strong>Trusted locally</strong><small>Highly rated by Atlanta-area customers</small></span></div><div><Clock3/><span><strong>Responsive scheduling</strong><small>Convenient appointments that respect your time</small></span></div><div><Wrench/><span><strong>Skilled service</strong><small>Practical solutions and careful workmanship</small></span></div></div>
      </div></div></section>

    <section id="booking" className="booking"><div className="wrap bookingGrid"><div className="bookingCopy"><p className="kicker">BOOK AN APPOINTMENT</p><h2>Tell us how we can help.</h2><p>Request a time online and our team will call to confirm your appointment.</p><a href={tel(config.phone)}><Phone/><span><small>NEED HELP NOW? CALL US</small><strong>{config.phone}</strong></span></a></div>
      <form onSubmit={book} className="bookingForm">{sent ? <div className="success"><CheckCircle2/><h3>Request received!</h3><p>Thanks — our team will call you shortly to confirm.</p><button type="button" onClick={() => setSent(false)}>Book another service</button></div> : <><div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" required placeholder="Full name"/></div><div className="field"><label htmlFor="phone">Phone number</label><input id="phone" name="phone" type="tel" required placeholder="(404) 555-0123"/></div><div className="field full"><label htmlFor="service">Service needed</label><select id="service" name="service" required defaultValue=""><option value="" disabled>Select a service</option>{config.services.map(s => <option key={s.name}>{s.name}</option>)}</select></div><div className="field full"><label htmlFor="time">Preferred time</label><select id="time" name="preferredTime" required defaultValue=""><option value="" disabled>Choose a time</option><option>Morning (8am–12pm)</option><option>Afternoon (12pm–4pm)</option><option>Evening (4pm–7pm)</option><option>As soon as possible</option></select></div><button className="submit" disabled={loading}>{loading ? 'Sending…' : 'Request appointment'} <CalendarDays/></button><p className="formNote">No payment required. We’ll confirm by phone.</p></>}</form>
    </div></section>

    <footer><div className="wrap footerGrid"><div className="footerBrand"><span className="brandmark">{auto ? <Car/> : <Droplets/>}</span><div><strong>{config.name}</strong><p>Professional {auto ? 'auto repair' : 'plumbing'} service in the Atlanta area.</p></div></div><div><small>CALL US</small><a href={tel(config.phone)}>{config.phone}</a></div><div><small>SERVICE AREA</small><p>{config.location}</p></div></div><div className="wrap copyright"><span>© {new Date().getFullYear()} {config.shortName}. All rights reserved.</span><a href="https://atlantisaisolutions.com" target="_blank" rel="noreferrer">Demo by Atlantis AI Solutions</a></div></footer>

    <div className={`chat ${chat ? 'open' : ''}`}>{chat && <div className="chatPanel"><div className="chatHead"><span className="chatAvatar">AI</span><div><strong>Virtual Assistant</strong><small><i/> Online</small></div><button onClick={() => setChat(false)} aria-label="Close"><X/></button></div><div className="chatBody"><div className="botmsg">Hi! 👋 I can help with service questions and scheduling.</div><div className="soon"><MessageCircle/><strong>AI Assistant coming soon</strong><span>For immediate help, call {config.phone}</span></div></div><a href={tel(config.phone)} className="chatCall"><Phone/> Call now</a></div>}<button className="chatButton" onClick={() => setChat(!chat)} aria-label="Open AI assistant">{chat ? <X/> : <><MessageCircle/><span>Ask us</span></>}</button></div>
    <a className="mobileCall" href={tel(config.phone)}><Phone/> Call {config.phone}</a>
  </main>;
}
