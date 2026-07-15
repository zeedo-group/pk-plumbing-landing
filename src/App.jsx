import { useState, useEffect, useRef } from 'react'
import './index.css'

const PHONE = '+353876113935'
const EMAIL = 'pkplumbingheating@gmail.com'

const services = [
  {
    icon: '🔥',
    title: 'Oil Boiler Repair & Replacement',
    desc: 'Expert diagnosis and repair of all oil boiler systems, with fast replacement when needed. Gas-safe certified engineers.',
    cta: `tel:${PHONE}`,
  },
  {
    icon: '🚰',
    title: 'Drain Unblocking & Pipe Repair',
    desc: 'Rapid response drain clearing and pipe repair using modern jetting equipment. No mess, no fuss.',
    cta: `tel:${PHONE}`,
  },
  {
    icon: '♨️',
    title: 'Radiator Replacement & Heating Optimisation',
    desc: 'Upgrade your heating system with new radiators and full system balancing for maximum efficiency.',
    cta: `tel:${PHONE}`,
  },
  {
    icon: '🛁',
    title: 'Bathroom Installation',
    desc: 'Full bathroom installations from design to finish — showers, baths, WCs, and all plumbing connections.',
    cta: `tel:${PHONE}`,
  },
  {
    icon: '🔧',
    title: 'Emergency Call-Out',
    desc: '24/7 emergency plumbing response across Limerick and surrounding areas. Fast, reliable, and professional.',
    cta: `tel:${PHONE}`,
  },
  {
    icon: '📋',
    title: 'Annual Service & Maintenance',
    desc: 'Keep your boiler and heating system in top condition with our scheduled annual service plans.',
    cta: `tel:${PHONE}`,
  },
]

const reviews = [
  {
    text: '"PK Plumbing responded within the hour when our boiler broke down in winter. Absolute lifesavers — very professional and reasonably priced."',
    name: 'Sinéad M.',
    loc: 'Limerick City',
    init: 'S',
  },
  {
    text: '"Had a burst pipe on a Saturday morning. Patrick was there within 45 mins. Sorted it quickly and cleaned up after himself. Highly recommend!"',
    name: 'Tom R.',
    loc: 'Castletroy',
    init: 'T',
  },
  {
    text: '"Replaced our entire heating system — new boiler, new radiators, all balanced and working perfectly. Great workmanship and fair price."',
    name: 'Aoife K.',
    loc: 'Dooradoyle',
    init: 'A',
  },
]

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <span className="navbar-brand">PK Plumbing &amp; Heating</span>
      <ul className="navbar-links">
        <li><a href="#services">Services</a></li>
        <li><a href="#why">Why Us</a></li>
        <li><a href="#reviews">Reviews</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a href={`tel:${PHONE}`} className="btn-nav">📞 Call Now</a>
    </nav>
  )
}

function Hero() {
  const titleRef = useRef(null)
  const subRef = useRef(null)
  const actionsRef = useRef(null)

  useEffect(() => {
    const els = [titleRef.current, subRef.current, actionsRef.current]
    els.forEach((el, i) => {
      if (!el) return
      setTimeout(() => {
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, i * 200)
    })
  }, [])

  return (
    <section className="hero" id="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <span className="hero-eyebrow">Limerick's Trusted Plumber</span>
        <h1 className="hero-title" ref={titleRef}>
          Fast Fixes.<br /><em>First Time.</em>
        </h1>
        <p className="hero-sub" ref={subRef}>
          PK Plumbing &amp; Heating — expert boiler repair, drain unblocking, and full heating installations across Limerick.
        </p>
        <div className="hero-actions" ref={actionsRef}>
          <a href={`tel:${PHONE}`} className="btn-primary">📞 Book a Free Quote</a>
          <a href="#services" className="btn-secondary">Our Services ↓</a>
        </div>
      </div>
      <div className="hero-scroll">
        <span className="hero-scroll-dot" />
        SCROLL
      </div>
    </section>
  )
}

function TrustStrip() {
  const items = [
    { icon: '⚡', label: 'Same-Day Response' },
    { icon: '🛡️', label: 'Fully Insured' },
    { icon: '⭐', label: '5-Star Rated' },
    { icon: '📍', label: 'Limerick Based' },
    { icon: '🔧', label: '15+ Years Experience' },
  ]
  return (
    <div className="trust-strip">
      {items.map((item) => (
        <div key={item.label} className="trust-item">
          <span className="trust-icon">{item.icon}</span>
          {item.label}
        </div>
      ))}
    </div>
  )
}

function Services() {
  const cardsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.transition = 'opacity 0.7s ease, transform 0.7s ease'
            entry.target.style.opacity = '1'
            entry.target.style.transform = 'translateY(0)'
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    cardsRef.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="services">
      <p className="section-label">What We Do</p>
      <h2 className="section-title">Professional Plumbing<br />Services in Limerick</h2>
      <p className="section-sub">
        From emergency call-outs to full boiler replacements — we cover every plumbing need, done right the first time.
      </p>
      <div className="services-grid">
        {services.map((s, i) => (
          <div
            key={s.title}
            className="service-card"
            ref={(el) => (cardsRef.current[i] = el)}
            style={{ transitionDelay: `${i * 80}ms` }}
          >
            <span className="service-icon">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <a href={s.cta} className="card-cta">Get a Quote →</a>
          </div>
        ))}
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="section" id="why" style={{ background: 'var(--surface)' }}>
      <div className="why-grid">
        <div className="why-image">
          <img
            src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=900&q=80"
            alt="PK Plumbing engineer at work"
          />
          <div className="why-badge">
            <span className="why-badge-dot" />
            <span>Available 24/7 for Emergencies</span>
          </div>
        </div>
        <div>
          <p className="section-label">Why Choose Us</p>
          <h2 className="section-title">Reliable. Local.<br />Done Right.</h2>
          <p className="section-sub">
            We've been serving Limerick homeowners and businesses for over 15 years. 
            When something goes wrong, you need someone you can trust to show up fast and fix it properly.
          </p>
          <ul className="why-list">
            <li>Same-day emergency response across Limerick</li>
            <li>Fully insured — RGI registered for gas work</li>
            <li>Upfront pricing, no hidden charges</li>
            <li>All work guaranteed for 12 months</li>
            <li>Clean, tidy workmanship every time</li>
            <li>Over 500 happy customers in Limerick</li>
          </ul>
          <div className="why-stats">
            <div className="stat-box">
              <div className="stat-number">500+</div>
              <div className="stat-label">Satisfied Customers</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">15+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Emergency Cover</div>
            </div>
            <div className="stat-box">
              <div className="stat-number">100%</div>
              <div className="stat-label">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Reviews() {
  const cardsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.transition = 'opacity 0.7s ease, transform 0.7s ease'
            entry.target.style.opacity = '1'
            entry.target.style.transform = 'translateY(0)'
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )
    cardsRef.current.forEach((el) => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section testimonials-bg" id="reviews">
      <p className="section-label">Customer Reviews</p>
      <h2 className="section-title">What Limerick Says<br />About Us</h2>
      <p className="section-sub">Don't just take our word for it — here's what our customers think.</p>
      <div className="testimonials-grid">
        {reviews.map((r, i) => (
          <div
            key={r.name}
            className="review-card"
            ref={(el) => (cardsRef.current[i] = el)}
            style={{ transitionDelay: `${i * 120}ms` }}
          >
            <div className="stars">★★★★★</div>
            <p className="review-text">{r.text}</p>
            <div className="reviewer">
              <div className="reviewer-avatar">{r.init}</div>
              <div>
                <div className="reviewer-name">{r.name}</div>
                <div className="reviewer-loc">{r.loc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function CtaBand() {
  return (
    <div className="cta-band" id="contact">
      <h2>Need a Plumber Today?</h2>
      <p>We cover Limerick City, Castletroy, Dooradoyle, and all surrounding areas. Call us now for a free quote.</p>
      <a href={`tel:${PHONE}`} className="btn-white">
        📞 {PHONE}
      </a>
    </div>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">PK Plumbing &amp; Heating</div>
          <p className="footer-tagline">
            Your trusted local plumber in Limerick. Fast response, fair prices, quality workmanship — every time.
          </p>
        </div>
        <div className="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a href="#services">Boiler Repair</a></li>
            <li><a href="#services">Drain Unblocking</a></li>
            <li><a href="#services">Radiator Fitting</a></li>
            <li><a href="#services">Emergency Call-Out</a></li>
            <li><a href="#services">Annual Service</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href={`tel:${PHONE}`}>{PHONE}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li><a href="#hero">Limerick, Ireland</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 PK Plumbing &amp; Heating. All rights reserved.</p>
        <div className="status-badge">
          <span className="status-dot" />
          Available for Call-Outs
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustStrip />
      <Services />
      <WhyUs />
      <Reviews />
      <CtaBand />
      <Footer />
    </>
  )
}
