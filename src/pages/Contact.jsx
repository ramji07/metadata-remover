import { useState } from 'react'
import './StaticPage.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => { setLoading(false); setSubmitted(true) }, 1200)
  }

  return (
    <main className="page-content">
      <header className="static-hero">
        <div className="container">
          <span className="badge badge-blue">Contact Us</span>
          <h1>Get in Touch</h1>
          <p>Have a question, feedback, or feature request? We'd love to hear from you.</p>
        </div>
      </header>

      <section className="container static-body">
        <div className="static-content" style={{maxWidth: 900}}>
          <div className="contact-grid">
            <aside className="contact-info" aria-label="Contact information">
              <article className="contact-info-card">
                <span className="contact-info-card__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2"/><polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2"/></svg>
                </span>
                <div>
                  <h4>Email</h4>
                  <p>support@metadataremover.in</p>
                </div>
              </article>
              <article className="contact-info-card">
                <span className="contact-info-card__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" stroke="currentColor" strokeWidth="2"/></svg>
                </span>
                <div>
                  <h4>Website</h4>
                  <p>www.metadataremover.in</p>
                </div>
              </article>
              <article className="contact-info-card">
                <span className="contact-info-card__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2"/></svg>
                </span>
                <div>
                  <h4>Privacy Promise</h4>
                  <p>We never share your contact details with third parties.</p>
                </div>
              </article>
              <article className="contact-info-card">
                <span className="contact-info-card__icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><polyline points="12,6 12,12 16,14" stroke="currentColor" strokeWidth="2"/></svg>
                </span>
                <div>
                  <h4>Response Time</h4>
                  <p>We aim to respond within 24–48 hours on business days.</p>
                </div>
              </article>
            </aside>

            <section className="contact-form">
              <h3>Send Us a Message</h3>
              {submitted ? (
                <p className="form-success">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  Thank you! Your message has been received. We'll get back to you shortly.
                </p>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input id="name" name="name" type="text" required placeholder="Your name" value={form.name} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input id="email" name="email" type="email" required placeholder="you@example.com" value={form.email} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <select id="subject" name="subject" required value={form.subject} onChange={handleChange}>
                      <option value="">Select a subject</option>
                      <option value="general">General Enquiry</option>
                      <option value="feedback">Feedback</option>
                      <option value="bug">Bug Report</option>
                      <option value="feature">Feature Request</option>
                      <option value="privacy">Privacy Concern</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea id="message" name="message" required placeholder="Describe your question or feedback..." value={form.message} onChange={handleChange} />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{width:'100%'}} disabled={loading}>
                    {loading ? (
                      <><span className="spinner spinner--sm" /> Sending...</>
                    ) : (
                      <><svg width="16" height="16" viewBox="0 0 24 24" fill="none"><line x1="22" y1="2" x2="11" y2="13" stroke="currentColor" strokeWidth="2"/><polygon points="22,2 15,22 11,13 2,9 22,2" stroke="currentColor" strokeWidth="2"/></svg> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </section>
          </div>
        </div>
      </section>
    </main>
  )
}
