import { useState } from 'react'
import MetadataTool from '../components/MetadataTool'
import './Home.css'

const features = [
  { icon: '🔒', title: 'Fully Private', desc: 'Files never leave your device. All processing happens in your browser using the Canvas API.' },
  { icon: '⚡', title: 'Instant Processing', desc: 'Remove EXIF data in seconds. No waiting for uploads or server processing.' },
  { icon: '🖼️', title: 'High Quality Output', desc: 'Images are re-encoded at 95% quality. Virtually no visual difference from originals.' },
  { icon: '📱', title: 'Works Everywhere', desc: 'Fully responsive. Works on desktop, tablet, and mobile browsers.' },
  { icon: '🆓', title: 'Free Forever', desc: 'No subscriptions, no sign-ups, no limits. Use it as much as you need.' },
  { icon: '🌐', title: 'No Installation', desc: 'Works directly in your browser. No app, plugin, or software needed.' },
]

const steps = [
  { num: '01', title: 'Upload Your Image', desc: 'Drag and drop or click to select a JPG, PNG, or WEBP image from your device.' },
  { num: '02', title: 'View Metadata', desc: 'We detect and display all EXIF data embedded in your image — GPS, camera info, timestamps, and more.' },
  { num: '03', title: 'Remove Metadata', desc: 'Click "Remove Metadata" and our browser-based tool strips all EXIF data using the Canvas API.' },
  { num: '04', title: 'Download Clean Image', desc: 'Download your cleaned image. Same quality, zero metadata. Completely safe to share.' },
]

const whys = [
  { icon: '📍', title: 'GPS Location Data', desc: 'Photos taken on smartphones embed exact GPS coordinates — revealing where you live, work, or travel.' },
  { icon: '🕐', title: 'Timestamps', desc: 'EXIF timestamps reveal when and where photos were taken, which can compromise your privacy.' },
  { icon: '📷', title: 'Device Fingerprinting', desc: 'Camera make, model, and serial number can be used to track images back to your specific device.' },
  { icon: '👤', title: 'Personal Information', desc: 'Some cameras embed artist name, copyright, and other personal details automatically.' },
]

const faqs = [
  { q: 'Is my image uploaded to any server?', a: 'No. MetadataRemover.in processes everything locally in your browser using JavaScript and the Canvas API. Your files are never transmitted to any server.' },
  { q: 'What image formats are supported?', a: 'We support JPG, JPEG, PNG, and WEBP formats. Most photos from smartphones and cameras use JPG, which is where EXIF data is most commonly embedded.' },
  { q: 'Does removing metadata affect image quality?', a: 'Barely. We re-encode JPEG images at 95% quality, which is visually indistinguishable from the original. PNG files are losslessly re-encoded.' },
  { q: 'What metadata is removed?', a: 'All EXIF metadata is stripped — including GPS location, camera make/model, timestamps, orientation, ISO, shutter speed, software info, artist, copyright, and more.' },
  { q: 'Can I remove metadata from multiple images?', a: 'Currently you can process one image at a time. After downloading, click "Process Another Image" to continue. Batch processing is on our roadmap.' },
  { q: 'Is this tool completely free?', a: 'Yes, MetadataRemover.in is 100% free with no registration, no subscription, and no hidden costs.' },
]

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <article className={`faq-item ${open ? 'faq-item--open' : ''}`}>
      <button className="faq-question" onClick={() => setOpen(!open)}>
        <span>{q}</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="faq-chevron">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {open && <p className="faq-answer">{a}</p>}
    </article>
  )
}

export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__orb hero__orb--1" />
          <div className="hero__orb hero__orb--2" />
          <div className="hero__orb hero__orb--3" />
        </div>

                   <MetadataTool />

        <div className="container hero__content">
          <div className="hero__badge">
            <span className="badge badge-blue">🔒 100% Browser-Based — No Upload Required</span>
          </div>
          <h1 className="hero__title">
            Remove Metadata from<br />
            <span className="hero__title-gradient">Images Online</span>
          </h1>
          <p className="hero__subtitle">
            Free browser-based metadata remover. Clean EXIF data from images without uploading files.<br />
            No server. No signup. No compromise on your privacy.
          </p>
          <div className="hero__cta">
            <button className="btn btn-primary btn-lg" onClick={() => document.getElementById('tool')?.scrollIntoView({ behavior: 'smooth' })}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Remove Metadata Free
            </button>
            <a href="#how-it-works" className="btn btn-secondary btn-lg" onClick={e => { e.preventDefault(); document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }) }}>
              How It Works
            </a>
          </div>
          <div className="hero__trust">
            <span>✓ No Upload Required</span>
            <span>✓ No Registration</span>
            <span>✓ No Watermarks</span>
            <span>✓ 100% Free</span>
          </div>
        </div>
      </section>


      <section id="how-it-works" className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-purple">Simple Process</span>
            <h2 style={{marginTop: '12px'}}>How It Works</h2>
            <p>Strip metadata from your images in four simple steps — all within your browser.</p>
          </div>
          <div className="steps-grid">
            {steps.map((s) => (
              <article key={s.num} className="step-card">
                <span className="step-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section why-section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-blue">Privacy First</span>
            <h2 style={{marginTop: '12px'}}>Why Remove Metadata?</h2>
            <p>Every photo you take contains hidden data that can reveal more than you think.</p>
          </div>
          <div className="why-grid">
            {whys.map((w) => (
              <article key={w.title} className="why-card">
                <span className="why-icon" aria-hidden="true">{w.icon}</span>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="section features-section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-teal">Powerful & Simple</span>
            <h2 style={{marginTop: '12px'}}>Everything You Need</h2>
            <p>A complete metadata removal solution that works right in your browser.</p>
          </div>
          <div className="features-grid">
            {features.map((f) => (
              <article key={f.title} className="feature-card">
                <span className="feature-icon" aria-hidden="true">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section privacy-section">
        <div className="container">
          <article className="privacy-banner">
            <span className="privacy-banner__icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <div className="privacy-banner__content">
              <h2>Your Privacy is Our Priority</h2>
              <p>MetadataRemover.in is built with a privacy-first architecture. We use the browser's native Canvas API to re-encode images locally, stripping all embedded metadata without ever transmitting your files. No analytics on your files, no logs, no data retention.</p>
              <div className="privacy-banner__points">
                <span>✓ Zero server uploads</span>
                <span>✓ No file logging</span>
                <span>✓ Open technology (Canvas API)</span>
                <span>✓ Works offline after load</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="faq" className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-blue">Got Questions?</span>
            <h2 style={{marginTop: '12px'}}>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <FAQItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
