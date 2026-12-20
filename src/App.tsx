import { useState, type ReactNode } from 'react'
import {
  ArrowDownRight,
  ArrowRight,
  Mail,
  Menu,
  Phone,
  Sparkles,
  X,
} from 'lucide-react'
import { siCoreldraw, siGooglegemini, siWhatsapp } from 'simple-icons'
import './App.css'

const contacts = [
  {
    label: 'Phone:',
    value: '09166479239',
    href: 'tel:+2349166479239',
    icon: <Phone aria-hidden="true" />,
  },
  {
    label: 'WhatsApp',
    value: '+2349013813773',
    href: 'https://wa.me/2349013813773',
    icon: <BrandMark icon={siWhatsapp} />,
  },
  {
    label: 'Email',
    value: 'abubakarcdeeq142@gmail.com',
    href: 'mailto:abubakarcdeeq142@gmail.com',
    icon: <Mail aria-hidden="true" />,
  },
]

function BrandMark({ icon }: { icon: { path: string } }) {
  return (
    <svg
      aria-hidden="true"
      className="brand-mark"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d={icon.path} />
    </svg>
  )
}

function Wordmark() {
  return (
    <span className="wordmark" aria-label="CDEEQ">
      CDEEQ<span className="wordmark-dot">.</span>
    </span>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <section className="hero-section" id="home">
        <header className="site-header page-width">
          <a className="brand-link" href="#home" aria-label="CDEEQ home" onClick={closeMenu}>
            <Wordmark />
          </a>

          <button
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            type="button"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>

          <nav
            aria-label="Main navigation"
            className={`primary-nav${menuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
          >
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#tools" onClick={closeMenu}>Expertise</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <a className="nav-cta" href="#contact" onClick={closeMenu}>
              Let&apos;s talk <ArrowRight aria-hidden="true" size={15} />
            </a>
          </nav>
        </header>

        <div className="hero-content page-width">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="status-dot" />
              Available for Creative Projects
            </p>
            <p className="brand-tagline">Turning Ideas Into Visual Experiences.</p>
            <h1>
              Creative Designs.
              <br />
              <span>Powerful Impressions.</span>
            </h1>
            <p className="hero-description">
              CDEEQ creates compelling visual designs that help businesses and
              individuals communicate their ideas with clarity, character and
              confidence.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">
                Let&apos;s Work Together <ArrowRight aria-hidden="true" size={17} />
              </a>
              <a className="button button-text" href="#tools">
                Explore My Creative Tools <ArrowDownRight aria-hidden="true" size={17} />
              </a>
            </div>
            <div className="hero-footnote">
              <span className="footnote-line" />
              Thoughtful design, made to mean something.
            </div>
          </div>

          <div className="hero-visual" aria-label="An original graphic design composition" role="img">
            <div className="visual-topline">
              <span>CONCEPT WORK / CDEEQ</span>
              <span>CDEEQ / 2026</span>
            </div>
            <div className="visual-grid" aria-hidden="true" />
            <div className="orbit-shape" aria-hidden="true">
              <span />
            </div>
            <div className="poster">
              <div className="poster-topline">
                <span>IDEAS INTO FORM</span>
                <Sparkles aria-hidden="true" size={17} />
              </div>
              <div className="poster-title">
                <span>MAKE</span>
                <span>IT</span>
                <span className="poster-title-outline">MATTER<span>.</span></span>
              </div>
              <div className="poster-bottom">
                <span>GOOD DESIGN<br />GETS NOTICED.</span>
                <span className="poster-number">CDEEQ<br />STUDIO</span>
              </div>
              <div className="poster-sun" aria-hidden="true" />
            </div>
            <div className="visual-sticker">
              <span>IDEAS<br />WELCOME</span>
              <ArrowDownRight aria-hidden="true" size={19} />
            </div>
            <div className="visual-caption">
              <span className="caption-dot" />
              CREATIVE THINKING, VISUAL IMPACT
            </div>
          </div>
        </div>

        <div className="hero-bottom page-width" aria-hidden="true">
          <span>INDEPENDENT CREATIVE STUDIO</span>
          <span>DESIGN WITH INTENTION</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="tools-section section-pad" id="tools">
        <div className="page-width">
          <div className="section-heading tools-heading">
            <div>
              <p className="eyebrow section-kicker"><span>02</span> THE CREATIVE TOOLKIT</p>
              <h2>Tools Behind<br />The <span>Creativity.</span></h2>
            </div>
            <p className="heading-note">
              A considered mix of tools for bold ideas, clear messages and
              polished visual stories.
            </p>
          </div>

          <div className="tool-grid">
            <ToolCard
              index="01"
              name="Canva"
              kind="Visual design"
              description="Bringing ideas together in vibrant, versatile visual content."
              mark={<img alt="Canva logo" src="/logos/canva.svg" />}
              markClass="canva-mark"
            />
            <ToolCard
              index="02"
              name="Microsoft PowerPoint"
              kind="Presentation design"
              description="Turning complex ideas into engaging, well-crafted presentations."
              mark={<img alt="Microsoft PowerPoint logo" src="/logos/powerpoint.svg" />}
              markClass="powerpoint-mark"
            />
            <ToolCard
              index="03"
              name="CorelDRAW"
              kind="Vector illustration"
              description="Creating crisp vector graphics, layouts and brand visuals."
              mark={<BrandMark icon={siCoreldraw} />}
              markClass="corel-mark"
            />
            <ToolCard
              index="04"
              name="Google Gemini Nano Banana"
              kind="Creative exploration"
              description="Exploring ideas and creative directions with Gemini Nano Banana."
              mark={<BrandMark icon={siGooglegemini} />}
              markClass="gemini-mark"
            />
          </div>

          <div className="tool-summary">
            <p className="tool-statement">
              Combining creative thinking with powerful design tools to bring ideas to life.
            </p>
            <div className="capabilities">
              <span>Graphic design</span>
              <span>Visual communication</span>
              <span>Branding concepts</span>
              <span>Promotional graphics</span>
              <span>Presentation design</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div className="page-width">
          <div className="contact-intro">
            <p className="eyebrow section-kicker"><span>03</span> START A CONVERSATION</p>
            <h2>Have A Project<br />In <span>Mind?</span></h2>
            <p className="contact-description">
              Let&apos;s discuss your next creative project. I&apos;m ready to turn your
              ideas into meaningful visuals.
            </p>
          </div>

          <div className="contact-grid">
            {contacts.map((contact) => (
              <a
                className="contact-card"
                href={contact.href}
                key={contact.label}
                rel={contact.href.startsWith('https://') ? 'noreferrer' : undefined}
                target={contact.href.startsWith('https://') ? '_blank' : undefined}
              >
                <span className="contact-icon">{contact.icon}</span>
                <span className="contact-card-copy">
                  <span className="contact-label">{contact.label}</span>
                  <span className="contact-value">{contact.value}</span>
                </span>
                <ArrowRight aria-hidden="true" className="contact-arrow" size={19} />
              </a>
            ))}
          </div>

          <div className="contact-bottomline">
            <span>GOOD IDEAS START WITH A HELLO.</span>
            <a href="mailto:abubakarcdeeq142@gmail.com">
              Send an email <ArrowRight aria-hidden="true" size={15} />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main page-width">
          <div className="footer-brand">
            <a className="brand-link" href="#home" aria-label="CDEEQ home">
              <Wordmark />
            </a>
            <p>Creativity Meets Visual Excellence.</p>
          </div>
          <div className="footer-connect">
            <span className="footer-label">GET IN TOUCH</span>
            <div className="footer-socials">
              <a aria-label="Call CDEEQ" href="tel:+2349166479239"><Phone /></a>
              <a aria-label="Message CDEEQ on WhatsApp" href="https://wa.me/2349013813773" rel="noreferrer" target="_blank">
                <BrandMark icon={siWhatsapp} />
              </a>
              <a aria-label="Email CDEEQ" href="mailto:abubakarcdeeq142@gmail.com"><Mail /></a>
            </div>
          </div>
        </div>
        <div className="footer-legal page-width">
          <span>© 2026 CDEEQ. All Rights Reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  )
}

function ToolCard({
  index,
  name,
  kind,
  description,
  mark,
  markClass,
}: {
  index: string
  name: string
  kind: string
  description: string
  mark: ReactNode
  markClass: string
}) {
  return (
    <article className="tool-card">
      <div className="tool-card-top">
        <span className="tool-index">{index} / 04</span>
        <ArrowDownRight aria-hidden="true" className="tool-card-arrow" size={18} />
      </div>
      <div className={`tool-mark ${markClass}`}>{mark}</div>
      <div className="tool-card-info">
        <span className="tool-kind">{kind}</span>
        <h3>{name}</h3>
        <p>{description}</p>
      </div>
    </article>
  )
}

export default App
