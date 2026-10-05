import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Instagram,
  MapPin,
  Phone,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { Link } from 'wouter';
import {
  INSTAGRAM_URL,
  MAP_URL,
  PageMeta,
  PHONE_DISPLAY,
  PHONE_E164,
  WHATSAPP_URL,
} from '@/components/site-shell';
import './home.css';

function HomeHeader() {
  return (
    <header className="vh-header">
      <Link className="vh-brand" href="/" aria-label="Edspring’s Kitchen home" data-testid="link-home">
        <span className="vh-brand-mark" aria-hidden="true">EK</span>
        <span>Edspring’s <i>Kitchen</i></span>
      </Link>
      <nav className="vh-nav" aria-label="Main navigation">
        <Link href="/shop" data-testid="link-home-shop">Shop</Link>
        <Link href="/contact" data-testid="link-home-contact">Contact</Link>
        <Link className="vh-nav-cta" href="/shop" data-testid="link-home-explore-shop">
          Explore the shop <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </nav>
      <span className="vh-header-loc" data-testid="text-home-location">
        <MapPin size={14} aria-hidden="true" /> Yenagoa, Bayelsa
      </span>
    </header>
  );
}

function Home() {
  return (
    <div className="vibrant-home" data-testid="page-edsprings-kitchen">
      <PageMeta
        title="Edspring’s Kitchen — Good food in Yenagoa"
        description="Visit Edspring’s Kitchen at Former Austrok Showroom, Ekeki Junction, Yenagoa. Browse the shop, call, or ask about delivery."
      />
      <HomeHeader />

      <main>
        <section className="vh-hero" aria-labelledby="hero-title">
          <div className="vh-copy">
            <div className="vh-kicker"><span aria-hidden="true" /> A neighborhood kitchen in Yenagoa</div>
            <h1 id="hero-title">Good food.<br /><em>Better</em> together.</h1>
            <p className="vh-lede">
              Your next good meal is closer than you think. Find Edspring’s Kitchen
              at Ekeki Junction, or bring the kitchen to you.
            </p>
            <div className="vh-actions">
              <Link className="vh-button" href="/shop" data-testid="link-home-visit-shop">
                <ShoppingBag size={17} aria-hidden="true" /> Visit the shop <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a className="vh-text-link" href={MAP_URL} target="_blank" rel="noreferrer" data-testid="link-home-directions">
                Get directions <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="vh-proof" data-testid="text-home-delivery">
              <span className="vh-proof-dot"><Truck size={17} aria-hidden="true" /></span>
              <span><b>Delivery is available</b><small>Call to ask about your order</small></span>
            </div>
          </div>

          <div className="vh-promo-wrap">
            <div className="vh-promo-frame">
              <img
                src="/restaurant/homepage-promo.jpg"
                alt="Edspring’s Kitchen promotional artwork showing fried rice with chicken, the restaurant’s phone number, and its Ekeki Junction location."
                width={1254}
                height={1254}
                fetchPriority="high"
                data-testid="img-home-promo"
              />
            </div>
            <div className="vh-stamp" aria-hidden="true">
              <span>GOOD FOOD</span><b>GOOD<br />MOOD</b><span>EDSPRING’S KITCHEN</span>
            </div>
            <span className="vh-image-note">A little something from our kitchen</span>
          </div>

          <a href="#welcome" className="vh-scroll" data-testid="link-home-scroll">
            <ArrowDown size={14} aria-hidden="true" /> Scroll to discover
          </a>
        </section>

        <div className="vh-ribbon" aria-label="Edspring’s Kitchen · Ekeki Junction · Yenagoa">
          <div className="vh-ribbon-track" aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <span key={index}>
                EDSPRING’S KITCHEN <b>✳</b> EKEKI JUNCTION <b>✳</b> YENAGOA, BAYELSA <b>✳</b>
              </span>
            ))}
          </div>
        </div>

        <section className="vh-welcome" id="welcome" aria-labelledby="welcome-title">
          <div className="vh-welcome-aside">
            <span>01 — GOOD THINGS ARE CLOSE</span>
            <span className="vh-side-rule" aria-hidden="true" />
          </div>
          <div className="vh-welcome-copy">
            <p className="vh-overline">A place to find us</p>
            <h2 id="welcome-title">Right around<br />the <em>corner.</em></h2>
            <p>
              At Edspring’s Kitchen, a warm welcome is never far away. Stop by our
              neighborhood spot in Yenagoa, or give us a call to ask about delivery.
            </p>
            <Link className="vh-inline-link" href="/contact" data-testid="link-home-get-in-touch">
              Get in touch <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="vh-location-card">
            <div className="vh-card-icon"><MapPin size={20} aria-hidden="true" /></div>
            <div className="vh-card-label">Come find us</div>
            <address data-testid="text-home-address">
              Former Austrok Showroom,<br />Ekeki Junction, Yenagoa
            </address>
            <a href={MAP_URL} target="_blank" rel="noreferrer" data-testid="link-home-map">
              Open in Google Maps <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <div className="vh-card-decoration" aria-hidden="true">E</div>
          </div>
        </section>

        <section className="vh-callout" aria-labelledby="contact-title">
          <div className="vh-callout-inner">
            <div className="vh-callout-copy">
              <span className="vh-overline">Here when you need us</span>
              <h2 id="contact-title">Let’s make<br /><em>something good.</em></h2>
              <p>Questions about delivery or want to get in touch? We’re just a phone call away.</p>
            </div>
            <div className="vh-contact-panel">
              <div className="vh-contact-row">
                <span className="vh-contact-icon"><Phone size={18} aria-hidden="true" /></span>
                <div>
                  <small>Call Edspring’s Kitchen</small>
                  <a href={`tel:${PHONE_E164}`} data-testid="link-home-call">{PHONE_DISPLAY}</a>
                </div>
                <ArrowUpRight className="vh-contact-arrow" size={19} aria-hidden="true" />
              </div>
              <div className="vh-contact-row">
                <span className="vh-contact-icon"><Truck size={18} aria-hidden="true" /></span>
                <div><small>Getting your food to you</small><strong>Delivery is available</strong></div>
              </div>
              <a className="vh-contact-button" href={WHATSAPP_URL} target="_blank" rel="noreferrer" data-testid="link-home-whatsapp">
                Message us on WhatsApp <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <span className="vh-callout-orbit vh-orbit-a" aria-hidden="true" />
          <span className="vh-callout-orbit vh-orbit-b" aria-hidden="true" />
        </section>

        <section className="vh-last-word" aria-labelledby="last-word-title">
          <span className="vh-overline">Good food, good mood</span>
          <h2 id="last-word-title">See you <em>soon.</em></h2>
          <div className="vh-last-links">
            <Link href="/shop" data-testid="link-home-browse-shop">Browse the shop <ArrowRight size={16} aria-hidden="true" /></Link>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" data-testid="link-home-instagram">
              Follow along on Instagram <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      <footer className="vh-footer">
        <Link className="vh-brand" href="/" aria-label="Edspring’s Kitchen home">
          <span className="vh-brand-mark" aria-hidden="true">EK</span>
          <span>Edspring’s <i>Kitchen</i></span>
        </Link>
        <span>Former Austrok Showroom, Ekeki Junction, Yenagoa</span>
        <div>
          <Link href="/shop" data-testid="link-home-footer-shop">Shop</Link>
          <Link href="/contact" data-testid="link-home-footer-contact">Contact</Link>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" data-testid="link-home-footer-instagram">
            <Instagram size={13} aria-hidden="true" /> Instagram
          </a>
        </div>
      </footer>
    </div>
  );
}

export default Home;