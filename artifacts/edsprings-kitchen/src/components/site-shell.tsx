import { ArrowUpRight, Instagram, MapPin } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useLocation } from 'wouter';

export const PHONE_DISPLAY = '0707 698 7025';
export const PHONE_E164 = '+2347076987025';
export const WHATSAPP_URL = 'https://wa.me/2347076987025';
export const MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=Edspring%27s+Kitchen%2C+Former+Austrok+Showroom%2C+Ekeki+Junction%2C+Yenagoa%2C+Bayelsa%2C+Nigeria';
export const INSTAGRAM_URL = 'https://www.instagram.com/edspringkitchen/';

export function whatsappOrder(item: string) {
  const message = `Hello Edspring’s Kitchen, I’d like to ask about ${item}. Please confirm availability and the current price.`;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export function SiteHeader() {
  const [location] = useLocation();

  return (
    <header className="topbar">
      <Link href="/" className="brand" aria-label="Edspring’s Kitchen home" data-testid="link-home">
        <span className="brand-mark" aria-hidden="true">EK</span>
        <span>Edspring’s Kitchen</span>
      </Link>
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/shop" className={`nav-link ${location === '/shop' ? 'active' : ''}`} aria-current={location === '/shop' ? 'page' : undefined} data-testid="link-shop">
          Shop
        </Link>
        <Link href="/contact" className={`nav-link ${location === '/contact' ? 'active' : ''}`} aria-current={location === '/contact' ? 'page' : undefined} data-testid="link-contact">
          Contact
        </Link>
      </nav>
      <span className="topbar-note">Ekeki Junction<br />Yenagoa, Bayelsa</span>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <Link className="brand" href="/" data-testid="link-footer-home">
        <span className="brand-mark" aria-hidden="true">EK</span>
        <span>Edspring’s Kitchen</span>
      </Link>
      <small>Former Austrok Showroom, Ekeki Junction · Yenagoa</small>
      <div className="footer-links">
        <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Edspring’s Kitchen on Instagram" data-testid="link-footer-instagram">
          <Instagram size={15} aria-hidden="true" /> Instagram <ArrowUpRight size={12} aria-hidden="true" />
        </a>
        <a href={MAP_URL} target="_blank" rel="noreferrer" aria-label="Find Edspring’s Kitchen on Google Maps" data-testid="link-footer-map">
          <MapPin size={14} aria-hidden="true" /> Map
        </a>
      </div>
    </footer>
  );
}

export function PageMeta({ title, description }: { title: string; description: string }) {
  useEffect(() => {
    document.title = title;
    let descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.name = 'description';
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.content = description;
  }, [title, description]);
  return null;
}