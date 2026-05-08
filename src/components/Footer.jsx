import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <section className="footer__grid">
          <section className="footer__brand">
            <div className="footer__logo">
              <span className="footer__logo-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <span>MetadataRemover<span>.in</span></span>
            </div>
            <p>Free browser-based EXIF metadata remover. Your files never leave your device.</p>
            <p className="footer__privacy-badge">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              100% Private &amp; Secure
            </p>
          </section>
          <nav className="footer__col" aria-label="Tool links">
            <h4>Tool</h4>
            <ul>
              <li><Link to="/#tool">Remove Image Metadata</Link></li>
              <li><Link to="/#how-it-works">How It Works</Link></li>
              <li><Link to="/#features">Features</Link></li>
              <li><Link to="/#faq">FAQ</Link></li>
            </ul>
          </nav>
          <nav className="footer__col" aria-label="Company links">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>
          <nav className="footer__col" aria-label="Legal links">
            <h4>Legal</h4>
            <ul>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-conditions">Terms &amp; Conditions</Link></li>
              <li><Link to="/disclaimer">Disclaimer</Link></li>
            </ul>
          </nav>
        </section>
        <section className="footer__bottom">
          <p>&copy; {year} MetadataRemover.in — All rights reserved.</p>
          <p>Made with love for privacy. No servers, no tracking, no compromise.</p>
        </section>
      </div>
    </footer>
  )
}
