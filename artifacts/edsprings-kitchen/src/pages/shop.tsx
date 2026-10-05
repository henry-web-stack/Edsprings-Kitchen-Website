import { ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';
import { PageMeta, SiteFooter, SiteHeader, whatsappOrder } from '@/components/site-shell';

const menuSections = [
  {
    id: 'yoghurt',
    title: 'Greek yoghurt',
    intro: 'Two sizes shown in the supplied Instagram post.',
    image: '/restaurant/greek-yoghurt.jpeg',
    alt: 'Edspring’s Kitchen Greek yoghurt promotional artwork showing 500 ml and 1 L tubs.',
    items: [
      { name: 'Greek yoghurt · 500 ml', price: '₦5,500' },
      { name: 'Greek yoghurt · 1 L', price: '₦10,000' },
    ],
  },
  {
    id: 'shawarma',
    title: 'Shawarma',
    intro: 'Sizes and listed prices from the supplied Instagram post.',
    image: '/restaurant/shawarma-price-list.jpeg',
    alt: 'Edspring’s Kitchen shawarma price-list artwork featuring small, big and jumbo sizes.',
    items: [
      { name: 'Shawarma · Small', price: '₦3,500' },
      { name: 'Shawarma · Big', price: '₦5,000' },
      { name: 'Shawarma · Jumbo', price: '₦8,000' },
    ],
  },
  {
    id: 'pastries',
    title: 'Pastries',
    intro: 'Flyer-listed price; ask on WhatsApp to confirm it is current.',
    image: '/restaurant/pastry-promo.jpeg',
    alt: 'Edspring’s Kitchen pastry promotion flyer showing pastries listed at ₦1,200.',
    items: [{ name: 'Pastries', price: '₦1,200' }],
    offer: true,
  },
  {
    id: 'meals',
    title: 'Meals',
    intro: 'Prices were not shown in the supplied posts. Ask for the current price.',
    image: '/restaurant/opening-menu.jpeg',
    alt: 'Edspring’s Kitchen opening-menu post listing five meal options.',
    items: [
      { name: 'Jollof rice with turkey', price: 'Ask for current price' },
      { name: 'Suya rice', price: 'Ask for current price' },
      { name: 'Yam with egg sauce', price: 'Ask for current price' },
      { name: 'Fried rice with chicken', price: 'Ask for current price' },
      { name: 'Spaghetti with chicken', price: 'Ask for current price' },
    ],
  },
];

function Shop() {
  return (
    <div className="site-shell" data-testid="page-shop">
      <PageMeta
        title="Shop & menu notes — Edspring’s Kitchen, Yenagoa"
        description="Browse items and prices shown in Edspring’s Kitchen supplied Instagram posts. Confirm current prices and availability on WhatsApp."
      />
      <SiteHeader />
      <main>
        <section className="subpage-hero shop-hero">
          <div className="subpage-copy">
            <div className="eyebrow">Ed’s kitchen · the shop</div>
            <h1>A few things<br />from <em>our posts.</em></h1>
            <p>Browse what Edspring’s Kitchen has shared. Prices can change, so confirm the details with the kitchen on WhatsApp before ordering.</p>
            <a className="map-button" href={whatsappOrder('the item I’m interested in')} target="_blank" rel="noreferrer" data-testid="link-shop-whatsapp">
              Ask on WhatsApp <MessageCircle size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="shop-hero-image">
            <img src="/restaurant/food-ready.jpeg" alt="Edspring’s Kitchen food-ready promotional post, with a covered serving plate." />
            <span>Shared from Edspring’s Kitchen Instagram</span>
          </div>
        </section>

        <div className="shop-caveat" role="note">
          <span className="caveat-mark" aria-hidden="true">!</span>
          <p><strong>From the posts, not a live stock list.</strong> Listed prices come from the supplied Instagram screenshots and should be confirmed on WhatsApp. No opening hours were provided.</p>
        </div>

        <nav className="category-nav" aria-label="Shop sections">
          {menuSections.map((section) => (
            <a key={section.id} href={`#${section.id}`} data-testid={`link-category-${section.id}`}>{section.title}<ArrowRight size={13} aria-hidden="true" /></a>
          ))}
        </nav>

        <div className="catalog">
          {menuSections.map((section, sectionIndex) => (
            <section className="catalog-section" id={section.id} key={section.id} aria-labelledby={`${section.id}-heading`}>
              <div className="catalog-heading">
                <span className="section-index">0{sectionIndex + 1} / FROM THE POSTS</span>
                <h2 id={`${section.id}-heading`}>{section.title}</h2>
                <p>{section.intro}</p>
              </div>
              <div className="catalog-content">
                <figure className="catalog-image">
                  <img src={section.image} alt={section.alt} loading="lazy" />
                  <figcaption>Instagram post supplied by Edspring’s Kitchen</figcaption>
                </figure>
                <div className="product-list">
                  {section.items.map((item) => (
                    <article className="product-row" key={item.name} data-testid={`product-${item.name.toLowerCase().replaceAll(' ', '-')}`}>
                      <div>
                        <h3>{item.name}</h3>
                        <p className={item.price.startsWith('Ask') ? 'price unpriced' : 'price'}>{item.price}</p>
                      </div>
                      <a className="order-link" href={whatsappOrder(item.name)} target="_blank" rel="noreferrer" data-testid={`order-${item.name.toLowerCase().replaceAll(' ', '-')}`}>
                        Ask / order <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </article>
                  ))}
                  {section.offer && (
                    <aside className="offer-note">
                      <span className="mono">Posted offer · verify first</span>
                      <p>One supplied flyer mentions a ₦1,000 saving when buying five pastries. Its availability is unconfirmed; ask on WhatsApp before relying on the offer.</p>
                    </aside>
                  )}
                </div>
              </div>
            </section>
          ))}
        </div>

        <section className="delivery-note">
          <div className="eyebrow">One useful note</div>
          <h2>Delivery is available.</h2>
          <p>Confirm delivery details, item availability and current prices directly on WhatsApp.</p>
          <a className="light-cta" href={whatsappOrder('delivery details')} target="_blank" rel="noreferrer" data-testid="link-delivery-whatsapp">
            Ask about delivery <ArrowRight size={15} aria-hidden="true" />
          </a>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

export default Shop;