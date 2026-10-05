import { ArrowRight, ArrowUpRight, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  INSTAGRAM_URL,
  MAP_URL,
  PageMeta,
  PHONE_DISPLAY,
  PHONE_E164,
  SiteFooter,
  SiteHeader,
} from '@/components/site-shell';

function Contact() {
  return (
    <div className="site-shell" data-testid="page-contact">
      <PageMeta
        title="Contact & location — Edspring’s Kitchen, Yenagoa"
        description="Call or WhatsApp Edspring’s Kitchen, find the Ekeki Junction location on Google Maps, or visit the Instagram account."
      />
      <SiteHeader />
      <main>
        <section className="subpage-hero contact-hero">
          <div className="subpage-copy">
            <div className="eyebrow">Ekeki Junction · Yenagoa</div>
            <h1>Come find<br /><em>your way.</em></h1>
            <p>We’re at the Former Austrok Showroom, Ekeki Junction. Tap to call, message the kitchen, or open the map for directions.</p>
          </div>
          <div className="contact-stamp" aria-hidden="true">
            <span className="stamp-ring">YENAGOA · BAYELSA · NIGERIA ·</span>
            <MapPin size={46} strokeWidth={1.2} />
            <span className="stamp-caption">Right here<br />in Ekeki</span>
          </div>
        </section>

        <section className="contact-grid" aria-label="Contact and visit Edspring’s Kitchen">
          <article className="contact-card contact-address">
            <div className="contact-card-top"><span className="contact-icon"><MapPin size={18} aria-hidden="true" /></span><span className="mono">Find the kitchen</span></div>
            <h2>At the junction.</h2>
            <address>
              Former Austrok Showroom<br />
              Ekeki Junction, Yenagoa<br />
              Bayelsa, Nigeria
            </address>
            <a className="contact-action" href={MAP_URL} target="_blank" rel="noreferrer" data-testid="link-contact-map">
              Open Google Maps <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </article>

          <article className="contact-card">
            <div className="contact-card-top"><span className="contact-icon"><Phone size={17} aria-hidden="true" /></span><span className="mono">Call the kitchen</span></div>
            <h2>One tap away.</h2>
            <p className="contact-detail">{PHONE_DISPLAY}</p>
            <a className="contact-action" href={`tel:${PHONE_E164}`} data-testid="link-contact-call">
              <Phone size={15} aria-hidden="true" /> Tap to call
            </a>
          </article>

          <article className="contact-card contact-whatsapp">
            <div className="contact-card-top"><span className="contact-icon"><MessageCircle size={18} aria-hidden="true" /></span><span className="mono">Message us</span></div>
            <h2>Ask before you go.</h2>
            <p>Check current prices, item availability and delivery details directly with Edspring’s Kitchen.</p>
            <a className="contact-action" href="https://wa.me/2347076987025" target="_blank" rel="noreferrer" data-testid="link-contact-whatsapp">
              Open WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </article>

          <article className="contact-card contact-social">
            <div className="contact-card-top"><span className="contact-icon"><Instagram size={18} aria-hidden="true" /></span><span className="mono">From the kitchen</span></div>
            <h2>Find the posts.</h2>
            <p>See Edspring’s Kitchen on Instagram.</p>
            <a className="contact-action" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" data-testid="link-contact-instagram">
              Visit Instagram <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </article>
        </section>

        <section className="contact-footnote">
          <span className="section-index">BEFORE YOU VISIT</span>
          <p>Delivery is available. No opening hours were provided, so please check with the kitchen before setting out.</p>
          <a href="/shop" className="quiet-link" data-testid="link-contact-shop">Browse the shop <ArrowRight size={13} aria-hidden="true" /></a>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

export default Contact;