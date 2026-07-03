import { useEffect, useState } from 'react'
import {
  ArrowRight,
  CarFront,
  ChevronRight,
  ExternalLink,
  GlassWater,
  MapPin,
  Menu,
  Quote,
  Sparkles,
  Star,
  UtensilsCrossed,
  X,
} from 'lucide-react'

const address = 'Relax Restaurant & Bar, Raithu Nagar, Kothapeta, Rajamahendravaram, Andhra Pradesh 533101'
const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

const navigation = [
  ['Home', 'home'],
  ['Why Relax', 'why-relax'],
  ['Menu', 'menu'],
  ['Ambience', 'ambience'],
  ['Reviews', 'reviews'],
  ['About', 'about'],
  ['Visit Us', 'visit'],
]

const gallery = [
  {
    src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=85',
    alt: 'Warm, softly lit restaurant seating used as temporary atmosphere imagery',
    label: 'Warm corners',
  },
  {
    src: 'https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=1200&q=85',
    alt: 'A table arranged for a shared meal, used as temporary atmosphere imagery',
    label: 'Shared tables',
  },
  {
    src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=85',
    alt: 'Restaurant dining presentation used as temporary atmosphere imagery',
    label: 'Easy evenings',
  },
  {
    src: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=85',
    alt: 'Relaxed restaurant interior used as temporary atmosphere imagery',
    label: 'A relaxed setting',
  },
]

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Relax Restaurant and Bar home">
      <span className="brand-mark" aria-hidden="true">R</span>
      <span>
        <strong>RELAX</strong>
        <small>RESTAURANT &amp; BAR</small>
      </span>
    </a>
  )
}

function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Brand />
        <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Main navigation">
          {navigation.map(([label, id]) => (
            <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="button button-small header-cta" href={directionsUrl} target="_blank" rel="noreferrer">
          Get Directions <ArrowRight size={16} aria-hidden="true" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay" />
      <div className="hero-content container">
        <p className="eyebrow light">Restaurant &amp; Bar · Rajamahendravaram</p>
        <h1>Good Food.<br />Easy Evenings.</h1>
        <p className="hero-copy">
          A relaxed restaurant and bar in Rajamahendravaram, with food, drinks, and a peaceful setting for time well spent.
        </p>
        <div className="hero-actions">
          <a className="button" href={directionsUrl} target="_blank" rel="noreferrer">
            Get Directions <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a className="button button-ghost" href="#menu">View Menu</a>
        </div>
        <div className="hero-meta" aria-label="Business highlights">
          <span><Star size={16} fill="currentColor" aria-hidden="true" /> 3.4 rating · 7 reviews</span>
          <span>₹200–₹400 per person</span>
          <span>Dine-in · Takeaway</span>
        </div>
      </div>
      <a className="scroll-cue" href="#why-relax" aria-label="Scroll to discover more">
        <span>Discover</span><ChevronRight size={16} aria-hidden="true" />
      </a>
    </section>
  )
}

function WhyRelax() {
  const features = [
    [Sparkles, 'Peaceful ambience', 'A comfortable setting for conversations, casual outings, and unhurried evenings.'],
    [UtensilsCrossed, 'Food & drinks', 'Enjoy food and drinks in an easygoing restaurant-and-bar environment.'],
    [CarFront, 'Easy to visit', 'Lift access and hassle-free street parking make every visit more convenient.'],
  ]

  return (
    <section className="section cream" id="why-relax">
      <div className="container">
        <div className="section-heading centered">
          <p className="eyebrow">Come as you are</p>
          <h2>Why Choose Relax?</h2>
          <p>A warm local spot for simple plans, good company, and evenings that never need to feel rushed.</p>
        </div>
        <div className="feature-layout">
          <figure className="feature-image image-card">
            <img
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=85"
              alt="Warm restaurant interior shown as temporary atmosphere imagery"
            />
            <figcaption>Atmosphere imagery · replace with a real venue photo before launch</figcaption>
          </figure>
          <div className="feature-list">
            {features.map(([Icon, title, copy], index) => (
              <article className="feature-item" key={title}>
                <span className="feature-number">0{index + 1}</span>
                <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function MenuSection() {
  return (
    <section className="section dark" id="menu">
      <div className="container menu-layout">
        <div className="section-heading menu-copy">
          <p className="eyebrow light">Before you visit</p>
          <h2>Explore the Menu</h2>
          <p>Browse the latest food and drink selection before planning your evening.</p>
          <p className="fine-print">Menu items, prices, and availability may change. Please check the latest menu during your visit.</p>
        </div>
        <div className="menu-placeholders" aria-label="Menu image placeholders">
          {[1, 2].map((item) => (
            <div className="menu-sheet" key={item}>
              <div className="menu-sheet-mark"><UtensilsCrossed aria-hidden="true" /></div>
              <p>MENU IMAGE {String(item).padStart(2, '0')}</p>
              <strong>Owner menu photo coming soon</strong>
              <span>Replace this panel with the latest menu image.</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Ambience() {
  return (
    <section className="section ambience" id="ambience">
      <div className="container">
        <div className="split-heading">
          <div>
            <p className="eyebrow">Food · Drinks · Easy Evenings</p>
            <h2>The Relax Experience</h2>
          </div>
          <p>Made for catching up with friends, enjoying a casual occasion, or simply unwinding at your own pace.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((image, index) => (
            <figure className={`gallery-card gallery-${index + 1}`} key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" />
              <figcaption>{image.label}</figcaption>
            </figure>
          ))}
        </div>
        <p className="image-disclaimer">Temporary atmosphere imagery is shown for design preview. Replace it with authentic Relax Restaurant &amp; Bar photography before publishing.</p>
      </div>
    </section>
  )
}

function Reviews() {
  return (
    <section className="section reviews cream" id="reviews">
      <div className="container reviews-shell">
        <div className="rating-block">
          <p className="eyebrow">Guest feedback</p>
          <span className="rating">3.4</span>
          <div className="stars" aria-label="3.4 out of 5 stars">
            {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={20} fill={star <= 3 ? 'currentColor' : 'none'} />)}
          </div>
          <p>Based on 7 public reviews</p>
        </div>
        <div className="quotes">
          <article>
            <Quote size={34} aria-hidden="true" />
            <blockquote>“Nice ambience, good service.”</blockquote>
            <p>Public customer review</p>
          </article>
          <article>
            <Quote size={34} aria-hidden="true" />
            <blockquote>“Best place to hang out peacefully.”</blockquote>
            <p>Public customer review</p>
          </article>
        </div>
      </div>
    </section>
  )
}

function About() {
  const facts = [
    ['₹200–₹400', 'Average spend per person'],
    ['Dine-in', 'Settle in and enjoy your visit'],
    ['Takeaway', 'Food to enjoy elsewhere'],
    ['Easy access', 'Lift facility and street parking'],
  ]

  return (
    <section className="section about" id="about">
      <div className="container about-layout">
        <div className="about-copy">
          <p className="eyebrow">About Relax</p>
          <h2>A Comfortable Place to Slow Down</h2>
          <p>Relax Restaurant &amp; Bar is a local destination in Rajamahendravaram for food, drinks, conversations, and casual evenings.</p>
          <p>Its peaceful ambience, accessible average pricing, lift facility, and convenient street parking make it an easy place to meet and unwind.</p>
          <a className="text-link" href="#visit">Plan your visit <ArrowRight size={17} aria-hidden="true" /></a>
        </div>
        <div className="fact-grid">
          {facts.map(([title, detail]) => (
            <article key={title}>
              <strong>{title}</strong>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Visit() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent('Raithu Nagar, Kothapeta, Rajamahendravaram, Andhra Pradesh 533101')}&output=embed`

  return (
    <section className="section visit cream" id="visit">
      <div className="container">
        <div className="section-heading centered">
          <p className="eyebrow">Plan your visit</p>
          <h2>Find Us in Kothapeta</h2>
        </div>
        <div className="visit-layout">
          <div className="visit-card">
            <MapPin className="visit-icon" size={30} aria-hidden="true" />
            <h3>Relax Restaurant &amp; Bar</h3>
            <address>Raithu Nagar, Kothapeta<br />Rajamahendravaram<br />Andhra Pradesh 533101</address>
            <div className="visit-details">
              <span><GlassWater size={18} aria-hidden="true" /> Dine-in &amp; takeaway</span>
              <span><CarFront size={18} aria-hidden="true" /> Street parking</span>
            </div>
            <a className="button" href={directionsUrl} target="_blank" rel="noreferrer">
              Get Directions <ExternalLink size={17} aria-hidden="true" />
            </a>
          </div>
          <div className="map-frame">
            <iframe
              src={mapSrc}
              title="Map showing Raithu Nagar, Kothapeta, Rajamahendravaram"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ClosingCta() {
  return (
    <section className="closing-cta">
      <div className="container">
        <p className="eyebrow light">Your evening, your pace</p>
        <h2>Make It a Relaxed Evening.</h2>
        <p>Visit Relax Restaurant &amp; Bar in Kothapeta for food, drinks, and time well spent.</p>
        <div className="hero-actions centered-actions">
          <a className="button" href={directionsUrl} target="_blank" rel="noreferrer">Get Directions <ArrowRight size={18} /></a>
          <a className="button button-ghost" href="#menu">View Menu</a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Brand />
          <p>Food, drinks, and relaxed evenings in Rajamahendravaram.</p>
        </div>
        <div>
          <h3>Explore</h3>
          {navigation.slice(1).map(([label, id]) => <a href={`#${id}`} key={id}>{label}</a>)}
        </div>
        <div>
          <h3>Visit</h3>
          <address>Raithu Nagar, Kothapeta<br />Rajamahendravaram, AP 533101</address>
          <a className="footer-direction" href={directionsUrl} target="_blank" rel="noreferrer">Get Directions <ArrowRight size={15} /></a>
        </div>
        <div>
          <h3>A small reminder</h3>
          <p>Alcohol is served only to guests of legal drinking age. Please drink responsibly.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Relax Restaurant &amp; Bar</span>
        <span>Rajamahendravaram, Andhra Pradesh</span>
      </div>
    </footer>
  )
}

function App() {
  const [showMobileDirections, setShowMobileDirections] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setShowMobileDirections(window.scrollY > 520)
    updateVisibility()
    window.addEventListener('scroll', updateVisibility, { passive: true })
    return () => window.removeEventListener('scroll', updateVisibility)
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <WhyRelax />
        <MenuSection />
        <Ambience />
        <Reviews />
        <About />
        <Visit />
        <ClosingCta />
      </main>
      <Footer />
      <a
        className={showMobileDirections ? 'mobile-directions is-visible' : 'mobile-directions'}
        href={directionsUrl}
        target="_blank"
        rel="noreferrer"
        aria-hidden={!showMobileDirections}
        tabIndex={showMobileDirections ? 0 : -1}
      >
        <MapPin size={18} aria-hidden="true" /> Get Directions
      </a>
    </>
  )
}

export default App
