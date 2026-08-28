import { type ReactNode, useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Leaf, Menu, PackageCheck, ShoppingBasket, Sprout, Truck, X } from 'lucide-react';

const PLAY_URL = 'https://play.google.com/store/apps/details?id=com.fruitsempire.app&pcampaignid=web_share';
const LOGO_URL = '/assets/nv-logo.jpeg';
const PLAY_MARK_URL = '/assets/play-mark.png';
const PRODUCE_IMAGE_URL = '/assets/fresh-produce-reference.jpg';
const QR_URL = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&margin=12&data=${encodeURIComponent(PLAY_URL)}`;

function DownloadButton({ children = 'Get the app' }: { children?: ReactNode }) {
  return (
    <a className="nv-download" href={PLAY_URL} target="_blank" rel="noreferrer" data-testid="link-download-app">
      <img className="nv-play" src={PLAY_MARK_URL} alt="" aria-hidden="true" />
      <span>{children}</span>
      <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
    </a>
  );
}

function SectionLabel({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return <span className={`nv-eyebrow ${dark ? 'nv-story-label' : ''}`}>{children}</span>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.13 });
    targets.forEach((target) => observer.observe(target));
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="nv-page">
      <header className={`nv-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="nv-container nv-nav-inner">
          <a className="nv-brand" href="#top" data-testid="link-brand-home" onClick={closeMenu}>
            <img src={LOGO_URL} alt="Namma Vivasayi — Farm to Kitchen" />
          </a>
          <nav className="nv-nav-links" aria-label="Primary navigation">
            <a href="#our-story" data-testid="link-nav-story">Our story</a>
            <a href="#how-it-works" data-testid="link-nav-how">How it works</a>
            <a href="#why-namma" data-testid="link-nav-features">Why Namma</a>
          </nav>
          <a className="nv-nav-download" href={PLAY_URL} target="_blank" rel="noreferrer" data-testid="link-nav-download">
            Download app <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <button className="nv-menu-btn" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)} data-testid="button-mobile-menu">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="nv-container nv-mobile-menu" aria-label="Mobile navigation">
            <a href="#our-story" onClick={closeMenu} data-testid="link-mobile-story">Our story</a>
            <a href="#how-it-works" onClick={closeMenu} data-testid="link-mobile-how">How it works</a>
            <a href="#why-namma" onClick={closeMenu} data-testid="link-mobile-features">Why Namma</a>
            <DownloadButton>Download the app</DownloadButton>
          </nav>
        )}
      </header>

      <main id="top">
        <section className="nv-hero">
          <div className="nv-container nv-hero-grid">
            <div className="nv-reveal" data-reveal>
              <SectionLabel>From the soil, with care</SectionLabel>
              <h1>Farm-Fresh Vegetables, <em>Now Just a Tap Away!</em></h1>
              <p className="nv-hero-copy">Skip the middleman. Download the Namma Vivasayi app to get 100% natural, farm-direct vegetables delivered straight to your doorstep.</p>
              <div className="nv-hero-actions">
                <DownloadButton>Download on Google Play</DownloadButton>
                <a className="nv-text-link" href="#how-it-works" data-testid="link-hero-how">See how it works <ArrowDown size={15} aria-hidden="true" /></a>
              </div>
              <div className="nv-hero-note">
                <span className="nv-note-rule" aria-hidden="true" />
                <span>Harvested close. Delivered with honesty.</span>
              </div>
            </div>
            <div className="nv-visual nv-reveal" data-reveal>
              <div className="nv-visual-backdrop" aria-hidden="true" />
              <div className="nv-visual-image">
                <img src={PRODUCE_IMAGE_URL} alt="A colourful harvest of fresh vegetables and leafy greens" />
              </div>
              <div className="nv-harvest-chip">
                <span>Next harvest</span>
                <strong>Tomorrow</strong>
                <small>Picked before sunrise</small>
              </div>
              <div className="nv-farmer-chip">
                <span className="nv-farmer-mark"><Sprout size={16} aria-hidden="true" /></span>
                <span><b>Farmer-direct</b> in every order</span>
              </div>
              <div className="nv-scroll-cue">Scroll to explore</div>
            </div>
          </div>
        </section>

        <div className="nv-marquee" aria-label="Namma Vivasayi values">
          <div className="nv-marquee-track">
            {['Natural by choice', 'Local by heart', 'Fresh for your table', 'Fair for our farmers', 'Natural by choice', 'Local by heart', 'Fresh for your table', 'Fair for our farmers'].map((item, index) => (
              <span className="nv-marquee-item" key={`${item}-${index}`}><i aria-hidden="true" />{item}</span>
            ))}
          </div>
        </div>

        <section className="nv-section nv-story" id="our-story">
          <div className="nv-container nv-story-grid">
            <div className="nv-reveal" data-reveal>
              <SectionLabel dark>A better beginning</SectionLabel>
              <h2>Good food has a short story.</h2>
              <p className="nv-story-copy">It begins with a farmer who knows the land, a harvest that follows the season, and a kitchen that deserves the truth. Namma Vivasayi keeps that story intact — from farm to kitchen, without the long way around.</p>
              <p className="nv-story-copy">When you order with us, you are choosing food that feels good to cook and doing a little good for the people who grow it.</p>
            </div>
            <div className="nv-story-visual nv-reveal" data-reveal>
              <div className="nv-story-photo"><img src={PRODUCE_IMAGE_URL} alt="Fresh produce waiting to make its way from farm to kitchen" /></div>
              <div className="nv-story-stamp"><Leaf size={22} aria-hidden="true" /> Grown close to home</div>
            </div>
          </div>
        </section>

        <section className="nv-section nv-how" id="how-it-works">
          <div className="nv-container">
            <div className="nv-how-head nv-reveal" data-reveal>
              <div>
                <SectionLabel>Simple, like it should be</SectionLabel>
                <h2>From our farms<br />to your front door.</h2>
              </div>
              <p>Everything you need for a week of better meals, in a few calm taps. No crowded aisles, no mystery produce.</p>
            </div>
            <div className="nv-step-grid">
              <article className="nv-step nv-reveal" data-reveal>
                <span className="nv-step-number">01 / Choose</span>
                <div className="nv-step-icon"><ShoppingBasket size={20} aria-hidden="true" /></div>
                <h3>Pick what feels good</h3>
                <p>Browse the day’s natural harvest and fill your basket at your own pace.</p>
              </article>
              <article className="nv-step nv-reveal" data-reveal>
                <span className="nv-step-number">02 / We gather</span>
                <div className="nv-step-icon"><PackageCheck size={20} aria-hidden="true" /></div>
                <h3>We pack it with care</h3>
                <p>Your order is gathered from local farmers and packed fresh, not stored away.</p>
              </article>
              <article className="nv-step nv-reveal" data-reveal>
                <span className="nv-step-number">03 / Enjoy</span>
                <div className="nv-step-icon"><Truck size={20} aria-hidden="true" /></div>
                <h3>It reaches your kitchen</h3>
                <p>Quick, reliable delivery means your greens still feel like they belong outdoors.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="nv-feature" id="why-namma">
          <div className="nv-container nv-feature-grid">
            <div className="nv-feature-intro nv-reveal" data-reveal>
              <SectionLabel>Why Namma Vivasayi</SectionLabel>
              <h2>The little things make a big difference.</h2>
              <p>A more thoughtful way to shop for the food your family eats every day.</p>
            </div>
            <div className="nv-feature-list nv-reveal" data-reveal>
              {[
                ['01', 'Direct from Farmers', 'A fairer path from their field to your family.'],
                ['02', 'Exclusive App Deals', 'Good value on the harvest that is ready now.'],
                ['03', 'Easy Ordering', 'A few taps, a fuller kitchen, much less running around.'],
                ['04', 'Quick Delivery', 'Freshness has a clock. We make sure it is on your side.'],
              ].map(([number, title, description]) => (
                <article className="nv-feature-row" key={number}>
                  <span className="nv-feature-index">{number}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="nv-section nv-qr">
          <div className="nv-container nv-qr-grid">
            <div className="nv-reveal" data-reveal>
              <SectionLabel>Start with one good order</SectionLabel>
              <h2>Viewing on Desktop? No Problem!</h2>
              <p className="nv-qr-copy">Scan the QR code with your mobile phone camera to download the Namma Vivasayi app instantly.</p>
              <div style={{ marginTop: '27px' }}><DownloadButton>Open Google Play</DownloadButton></div>
            </div>
            <div className="nv-qr-card nv-reveal" data-reveal>
              <img className="nv-qr-pattern" src={QR_URL} alt="Scan to download Namma Vivasayi from Google Play" />
              <div>
                <span className="nv-qr-label">Point. Tap. Fresh.</span>
                <h3>Your next basket<br />starts here.</h3>
                <p>Available on Google Play<br />for Android devices.</p>
                <a className="nv-download" href={PLAY_URL} target="_blank" rel="noreferrer" data-testid="link-qr-download">
                  <span>Get Namma Vivasayi</span><ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="nv-quote">
          <div className="nv-container nv-reveal" data-reveal>
            <blockquote>“The shortest distance between a good farmer and a good meal.”</blockquote>
            <cite>Namma Vivasayi / Farm to kitchen</cite>
          </div>
        </section>

        <section className="nv-section nv-final" id="download">
          <div className="nv-container nv-reveal" data-reveal>
            <SectionLabel>Bring home the good stuff</SectionLabel>
            <h2>Ready to Eat Fresh and Healthy?</h2>
            <p>Join thousands of happy customers and support our farmers.</p>
            <DownloadButton>Download the app today</DownloadButton>
          </div>
        </section>
      </main>

      <footer className="nv-footer">
        <div className="nv-container nv-footer-row">
          <a className="nv-brand" href="#top" data-testid="link-footer-brand">
            <img src={LOGO_URL} alt="Namma Vivasayi" />
          </a>
          <nav className="nv-footer-nav" aria-label="Footer navigation">
            <a href="#our-story" data-testid="link-footer-story">Our story</a>
            <a href="#how-it-works" data-testid="link-footer-how">How it works</a>
            <a href={PLAY_URL} target="_blank" rel="noreferrer" data-testid="link-footer-download">Download</a>
          </nav>
          <small>© {new Date().getFullYear()} Namma Vivasayi</small>
        </div>
      </footer>
    </div>
  );
}

export default App;