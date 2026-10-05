import { ArrowDown, ArrowRight, ArrowUpRight, MapPin, Phone, ShoppingBag, Truck } from 'lucide-react';
import './VibrantHome.css';

const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Edspring%27s+Kitchen%2C+Former+Austrok+Showroom%2C+Ekeki+Junction%2C+Yenagoa%2C+Bayelsa%2C+Nigeria';

export function VibrantHome() {
  return (
    <div className="vibrant-home">
      <header className="vh-header">
        <a className="vh-brand" href="/" aria-label="Edspring’s Kitchen home">
          <span className="vh-brand-mark">EK</span>
          <span>Edspring’s <i>Kitchen</i></span>
        </a>
        <nav className="vh-nav" aria-label="Main navigation">
          <a href="/shop">Shop</a>
          <a href="/contact">Contact</a>
          <a className="vh-nav-cta" href="/shop">Explore the shop <ArrowUpRight size={15} /></a>
        </nav>
        <span className="vh-header-loc"><MapPin size={14} /> Yenagoa, Bayelsa</span>
      </header>

      <main>
        <section className="vh-hero">
          <div className="vh-copy">
            <div className="vh-kicker"><span /> A neighborhood kitchen in Yenagoa</div>
            <h1>Good food.<br /><em>Better</em> together.</h1>
            <p className="vh-lede">Your next good meal is closer than you think. Find Edspring’s Kitchen at Ekeki Junction, or bring the kitchen to you.</p>
            <div className="vh-actions">
              <a className="vh-button" href="/shop"><ShoppingBag size={17} /> Visit the shop <ArrowRight size={16} /></a>
              <a className="vh-text-link" href={mapUrl} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={15} /></a>
            </div>
            <div className="vh-proof">
              <span className="vh-proof-dot"><Truck size={17} /></span>
              <span><b>Delivery is available</b><small>Call to ask about your order</small></span>
            </div>
          </div>
          <div className="vh-promo-wrap">
            <div className="vh-promo-frame">
              <img src="/__mockup/images/edspring-home-promo.jpg" alt="Edspring’s Kitchen promotional artwork featuring a plate of fried rice and chicken, plus the restaurant’s contact and location details." />
            </div>
            <div className="vh-stamp" aria-hidden="true"><span>GOOD FOOD</span><b>GOOD<br />MOOD</b><span>EDSPRING’S KITCHEN</span></div>
            <span className="vh-image-note">A little something from our kitchen</span>
          </div>
          <a href="#welcome" className="vh-scroll"><ArrowDown size={14} /> Scroll to discover</a>
        </section>

        <div className="vh-ribbon" aria-label="Edspring’s Kitchen · Ekeki Junction · Yenagoa">
          <div className="vh-ribbon-track" aria-hidden="true">
            {Array.from({ length: 4 }, (_, i) => <span key={i}>EDSPRING’S KITCHEN <b>✳</b> EKEKI JUNCTION <b>✳</b> YENAGOA, BAYELSA <b>✳</b></span>)}
          </div>
        </div>

        <section className="vh-welcome" id="welcome">
          <div className="vh-welcome-aside"><span>01 — GOOD THINGS ARE CLOSE</span><span className="vh-side-rule" /></div>
          <div className="vh-welcome-copy">
            <p className="vh-overline">A place to find us</p>
            <h2>Right around<br />the <em>corner.</em></h2>
            <p>At Edspring’s Kitchen, a warm welcome is never far away. Stop by our neighborhood spot in Yenagoa, or give us a call to ask about delivery.</p>
            <a className="vh-inline-link" href="/contact">Get in touch <ArrowRight size={16} /></a>
          </div>
          <div className="vh-location-card">
            <div className="vh-card-icon"><MapPin size={20} /></div>
            <div className="vh-card-label">Come find us</div>
            <address>Former Austrok Showroom,<br />Ekeki Junction, Yenagoa</address>
            <a href={mapUrl} target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={15} /></a>
            <div className="vh-card-decoration" aria-hidden="true">E</div>
          </div>
        </section>

        <section className="vh-callout">
          <div className="vh-callout-inner">
            <div className="vh-callout-copy">
              <span className="vh-overline">Here when you need us</span>
              <h2>Let’s make<br /><em>something good.</em></h2>
              <p>Questions about delivery or want to get in touch? We’re just a phone call away.</p>
            </div>
            <div className="vh-contact-panel">
              <div className="vh-contact-row">
                <span className="vh-contact-icon"><Phone size={18} /></span>
                <div><small>Call Edspring’s Kitchen</small><a href="tel:07076987025">0707 698 7025</a></div>
                <ArrowUpRight className="vh-contact-arrow" size={19} />
              </div>
              <div className="vh-contact-row">
                <span className="vh-contact-icon"><Truck size={18} /></span>
                <div><small>Getting your food to you</small><strong>Delivery is available</strong></div>
              </div>
              <a className="vh-contact-button" href="/contact">Contact us <ArrowRight size={16} /></a>
            </div>
          </div>
          <span className="vh-callout-orbit vh-orbit-a" aria-hidden="true" />
          <span className="vh-callout-orbit vh-orbit-b" aria-hidden="true" />
        </section>

        <section className="vh-last-word">
          <span className="vh-overline">Good food, good mood</span>
          <h2>See you <em>soon.</em></h2>
          <div className="vh-last-links">
            <a href="/shop">Browse the shop <ArrowRight size={16} /></a>
            <a href="https://www.instagram.com/edspringkitchen/" target="_blank" rel="noreferrer">Follow along on Instagram <ArrowUpRight size={15} /></a>
          </div>
        </section>
      </main>

      <footer className="vh-footer">
        <a className="vh-brand" href="/" aria-label="Edspring’s Kitchen home"><span className="vh-brand-mark">EK</span><span>Edspring’s <i>Kitchen</i></span></a>
        <span>Former Austrok Showroom, Ekeki Junction, Yenagoa</span>
        <div><a href="/shop">Shop</a><a href="/contact">Contact</a><a href="https://www.instagram.com/edspringkitchen/" target="_blank" rel="noreferrer">Instagram</a></div>
      </footer>
    </div>
  );
}