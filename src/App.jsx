import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import {
  Activity,
  ArrowRight,
  CalendarDays,
  HeartPulse,
  Menu,
  PhoneCall,
  ScanLine,
  ShieldCheck,
  Stethoscope,
  UsersRound,
  X
} from 'lucide-react'
import './App.css'

const departments = [
  {
    title: 'Cardiology',
    description: 'Specialist care for your heart and cardiovascular health.',
    icon: HeartPulse
  },
  {
    title: 'General Medicine',
    description: 'Comprehensive consultations and everyday medical care.',
    icon: Stethoscope
  },
  {
    title: 'Diagnostics',
    description: 'Advanced screening and accurate medical assessments.',
    icon: ScanLine
  },
  {
    title: 'Preventive Care',
    description: 'Personalised wellness programmes and health checks.',
    icon: ShieldCheck
  }
]

function Brand() {
  return (
    <a href="#home" className="brand" aria-label="Aurelia home">
      <span className="brand-symbol">
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path
            d="M18 5h12v13h13v12H30v13H18V30H5V18h13z"
            fill="currentColor"
          />
          <path
            d="M9 25h9l4-8 5 15 4-7h8"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="brand-name">
        Aurelia
        <small>MEDICAL CENTRE</small>
      </span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [department, setDepartment] = useState('')
  const heroRef = useRef(null)

  useEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return
      }

      gsap.from('.hero-content > *', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out'
      })
    }, heroRef)

    return () => context.revert()
  }, [])

  useEffect(() => {
    if (!bookingOpen) return

    const handleEscape = (event) => {
      if (event.key === 'Escape') setBookingOpen(false)
    }

    window.addEventListener('keydown', handleEscape)

    return () => window.removeEventListener('keydown', handleEscape)
  }, [bookingOpen])

  function openBooking(selectedDepartment = '') {
    setDepartment(selectedDepartment)
    setSubmitted(false)
    setMenuOpen(false)
    setBookingOpen(true)
  }

  function handleBooking(event) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Brand />

          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>

          <nav className={menuOpen ? 'navigation open' : 'navigation'}>
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#departments" onClick={() => setMenuOpen(false)}>
              Departments
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <button
              className="button button-primary"
              onClick={() => openBooking()}
            >
              <CalendarDays size={18} />
              Book appointment
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero" ref={heroRef}>
          <div className="hero-background" />
          <div className="container hero-inner">
            <div className="hero-content">
              <span className="eyebrow light">
                <Activity size={17} />
                Healthcare with compassion
              </span>

              <h1>Exceptional care. <span>Every heartbeat.</span></h1>

              <p>
                Modern medicine, experienced specialists and
                compassionate care for you and your family.
              </p>

              <div className="hero-actions">
                <button
                  className="button button-primary"
                  onClick={() => openBooking()}
                >
                  Book appointment
                  <ArrowRight size={19} />
                </button>

                <a className="button button-outline" href="#departments">
                  Explore departments
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="services">
          <div className="container service-grid">
            <div className="service-item">
              <span className="service-icon"><UsersRound /></span>
              <div>
                <h3>Specialist care</h3>
                <p>Patient-focused expertise</p>
              </div>
            </div>

            <div className="service-item">
              <span className="service-icon"><CalendarDays /></span>
              <div>
                <h3>Easy appointments</h3>
                <p>Plan your next visit</p>
              </div>
            </div>

            <div className="service-item">
              <span className="service-icon"><Activity /></span>
              <div>
                <h3>Modern diagnostics</h3>
                <p>Care guided by technology</p>
              </div>
            </div>
          </div>
        </section>

        <section id="departments" className="section">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Our expertise</span>
              <h2>Medical departments</h2>
              <p>Explore the areas of care available at Aurelia.</p>
            </div>

            <div className="department-grid">
              {departments.map(({ title, description, icon: Icon }) => (
                <article className="department-card" key={title}>
                  <span className="department-icon"><Icon size={27} /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <button
                    className="text-button"
                    onClick={() => openBooking(title)}
                  >
                    Book consultation
                    <ArrowRight size={17} />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="about section">
          <div className="container about-grid">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85"
              alt="Medical professional caring for a patient"
              loading="lazy"
            />
            <div>
              <span className="eyebrow">About Aurelia</span>
              <h2>Care centred around you.</h2>
              <p>
                At Aurelia Medical Centre, we believe excellent
                healthcare starts with listening. Our approach
                brings medical expertise and human compassion together.
              </p>
              <button
                className="button button-primary"
                onClick={() => openBooking()}
              >
                Request an appointment
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <Brand />
          <p>© {new Date().getFullYear()} Aurelia Medical Centre.</p>
        </div>
      </footer>

      {bookingOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setBookingOpen(false)}
        >
          <div
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              aria-label="Close appointment form"
              onClick={() => setBookingOpen(false)}
            >
              <X size={22} />
            </button>

            {submitted ? (
              <div className="booking-success">
                <ShieldCheck size={44} />
                <h2 id="booking-title">Request prepared</h2>
                <p>
                  Your appointment form is complete. Online
                  submission is not connected yet.
                </p>
                <button
                  className="button button-primary"
                  onClick={() => setBookingOpen(false)}
                >
                  Close
                </button>
              </div>
            ) : (
              <>
                <span className="eyebrow">Patient appointments</span>
                <h2 id="booking-title">Book a consultation</h2>
                <form onSubmit={handleBooking}>
                  <label>
                    Full name
                    <input required placeholder="Enter your name" />
                  </label>

                  <label>
                    Phone number
                    <input required type="tel" placeholder="Enter your phone" />
                  </label>

                  <label>
                    Department
                    <select
                      required
                      value={department}
                      onChange={(event) => setDepartment(event.target.value)}
                    >
                      <option value="">Select a department</option>
                      {departments.map((item) => (
                        <option key={item.title} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    Preferred date
                    <input required type="date" />
                  </label>

                  <button className="button button-primary" type="submit">
                    Prepare request
                    <ArrowRight size={18} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default App
