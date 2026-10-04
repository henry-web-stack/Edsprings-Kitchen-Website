import { type ReactNode, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { ArrowDownRight, ArrowRight, MapPin } from 'lucide-react';
import {
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

function Home() {
  useEffect(() => {
    document.title = 'Edspring’s Kitchen — Ekeki, Yenagoa';
    const description = 'Find Edspring’s Kitchen in Ekeki, Yenagoa, Bayelsa, Nigeria.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, []);

  const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Edspring%27s+Kitchen%2C+Ekeki%2C+Yenagoa%2C+Bayelsa%2C+Nigeria';

  return (
    <div className="site-shell" data-testid="page-edsprings-kitchen">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Edspring’s Kitchen home" data-testid="link-home">
          <span className="brand-mark" aria-hidden="true">EK</span>
          <span>Edspring’s Kitchen</span>
        </a>
        <span className="topbar-note">A neighborhood place<br />in Ekeki, Yenagoa</span>
      </header>

      <main>
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow">Ekeki · Yenagoa · Bayelsa</div>
            <h1 id="hero-title">A good place<br />to <em>find.</em></h1>
            <p className="hero-intro">
              Edspring’s Kitchen is right here in Ekeki. Come find your way to a
              neighborhood spot in the heart of Yenagoa.
            </p>
            <div className="action-row">
              <a className="map-button" href={mapUrl} target="_blank" rel="noreferrer" data-testid="link-open-map">
                Find us on the map <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
              </a>
              <a className="quiet-link" href="#visit" data-testid="link-location-details">The location <ArrowDownRight size={13} aria-hidden="true" /></a>
            </div>
          </div>

          <div className="hero-art" role="img" aria-label="A playful, abstract illustration of a shared table, drawn in warm citrus and river-green colors.">
            <svg className="plate-scene" viewBox="0 0 520 460" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <g transform="rotate(-8 260 230)">
                <ellipse cx="262" cy="241" rx="196" ry="157" fill="#F4E8C9" stroke="#214F40" strokeWidth="2"/>
                <ellipse cx="262" cy="241" rx="169" ry="132" fill="#E5A16E" stroke="#214F40" strokeWidth="2"/>
                <ellipse cx="262" cy="241" rx="146" ry="109" fill="#F6EBCF" stroke="#214F40" strokeWidth="1.5"/>
                <path d="M132 236C149 184 206 157 262 162C323 167 379 201 392 245C405 287 354 322 292 325C221 329 169 298 145 270" stroke="#214F40" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 8"/>
                <path d="M170 249C187 218 225 197 265 198C303 199 340 222 347 248C354 273 316 288 277 286C237 284 209 268 194 248" stroke="#D66E45" strokeWidth="14" strokeLinecap="round"/>
                <path d="M190 228C208 203 245 190 279 195C304 199 326 212 337 230" stroke="#91A35A" strokeWidth="13" strokeLinecap="round"/>
                <path d="M198 268C225 288 267 298 302 287C320 281 335 270 341 257" stroke="#D89540" strokeWidth="14" strokeLinecap="round"/>
                <circle cx="239" cy="233" r="9" fill="#214F40"/><circle cx="289" cy="250" r="7" fill="#214F40"/>
                <circle cx="320" cy="235" r="5" fill="#D66E45"/><circle cx="218" cy="260" r="5" fill="#D66E45"/>
                <path d="M251 211C247 198 251 187 261 180C272 192 272 203 264 215" fill="#91A35A" stroke="#214F40" strokeWidth="1.5"/>
                <path d="M271 215C279 202 292 198 305 202C301 216 291 223 274 221" fill="#91A35A" stroke="#214F40" strokeWidth="1.5"/>
              </g>
              <path d="M409 97C427 78 451 76 469 89C461 109 438 120 417 113" fill="#91A35A" stroke="#214F40" strokeWidth="2"/>
              <path d="M416 112C430 98 442 91 459 88" stroke="#214F40" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M83 353C96 335 119 331 135 343C127 363 108 375 87 369" fill="#D66E45" stroke="#214F40" strokeWidth="2"/>
              <path d="M88 368C102 353 117 346 131 344" stroke="#214F40" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="419" cy="338" r="4" fill="#214F40"/><circle cx="101" cy="131" r="3" fill="#D66E45"/>
              <path d="M100 128L100 113M94 120L106 120" stroke="#214F40" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span className="orbit-note one">A little spot<br />in Ekeki</span>
            <span className="orbit-note two">Local place.<br />Open map.</span>
            <span className="art-caption">A small illustration, made for the table</span>
          </div>
        </section>

        <div className="ticker" aria-label="Edspring’s Kitchen in Ekeki, Yenagoa">
          <div className="ticker-track" aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <span key={index} className="ticker-set">
                <span>EDSPRING’S KITCHEN</span><span className="spark">✳</span>
                <span>EKEKI, YENAGOA</span><span className="spark">✳</span>
                <span>BAYELSA, NIGERIA</span><span className="spark">✳</span>
              </span>
            ))}
          </div>
        </div>

        <section className="story" aria-labelledby="story-heading">
          <div className="story-marker">
            <span className="section-index">01 / A PLACE TO FIND</span>
            <span className="vertical-word">Right here in Yenagoa</span>
          </div>
          <div className="story-copy">
            <h2 id="story-heading">Somewhere close.<br /><em>Somewhere yours.</em></h2>
            <p>
              No big pitch. Just a kitchen with a name, a place in Ekeki, and a
              spot on your map. If you’re nearby, you’re already close to finding us.
            </p>
            <div className="story-aside">Edspring’s Kitchen · Ekeki</div>
          </div>
        </section>

        <section className="visit-section" id="visit" aria-labelledby="visit-heading">
          <div className="visit-inner">
            <div className="visit-copy">
              <div className="eyebrow">02 / Find your way</div>
              <h2 id="visit-heading">A pin in<br />the neighborhood.</h2>
              <p>We’re in Ekeki, Yenagoa. Open the map to search for Edspring’s Kitchen and plan your route.</p>
            </div>
            <div className="address-card">
              <div className="address-label">Our location</div>
              <address data-testid="text-location">
                Edspring’s Kitchen<br />
                Ekeki, Yenagoa<br />
                Bayelsa, Nigeria
              </address>
              <a className="address-link" href={mapUrl} target="_blank" rel="noreferrer" data-testid="link-location-map">
                <MapPin size={15} aria-hidden="true" /> Search on Google Maps <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="info-strip" aria-label="More about Edspring’s Kitchen">
          <article className="info-block">
            <div className="mono">A little more to know</div>
            <h3>Menu details</h3>
            <p>We don’t have a verified menu to share online just yet.</p>
          </article>
          <article className="info-block">
            <div className="mono">Before you set out</div>
            <h3>Hours &amp; contact</h3>
            <p>Hours and contact details haven’t been confirmed online. Check locally before making a special trip.</p>
          </article>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home" data-testid="link-footer-home">
          <span className="brand-mark" aria-hidden="true">EK</span>
          <span>Edspring’s Kitchen</span>
        </a>
        <small>Ekeki, Yenagoa · Bayelsa, Nigeria</small>
        <small>A neighborhood place to find.</small>
      </footer>
    </div>
  );
}

function Router() {
  return (
    // Keep a shared shell (sidebar, navbar) outside the boundary so it
    // survives a page crash.
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
