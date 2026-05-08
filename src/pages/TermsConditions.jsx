import './StaticPage.css'

export default function TermsConditions() {
  const sections = [
    { id: 'acceptance', title: '1. Acceptance of Terms', content: 'By accessing and using MetadataRemover.in ("the Service"), you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our service.' },
    { id: 'description', title: '2. Description of Service', content: 'MetadataRemover.in provides a free, browser-based tool that allows users to remove EXIF metadata from image files (JPG, JPEG, PNG, WEBP). All image processing occurs locally in the user\'s browser using the HTML5 Canvas API. No files are transmitted to our servers.' },
    { id: 'use', title: '3. Acceptable Use', content: 'You agree to use this service only for lawful purposes. You may not use this service to process images you do not own or have rights to, to circumvent digital rights management or forensic watermarking for illegal purposes, for any purpose that violates applicable laws or regulations, or in any way that could damage, disable, or impair the service.' },
    { id: 'intellectual', title: '4. Intellectual Property', content: 'The MetadataRemover.in website, including its design, code, text, graphics, and branding, is the intellectual property of MetadataRemover.in. You may not copy, reproduce, or distribute any part of this website without prior written permission. You retain full ownership of any images you process using our tool.' },
    { id: 'disclaimer', title: '5. Disclaimer of Warranties', content: 'The Service is provided "as is" without warranties of any kind, either express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not warrant that the service will be uninterrupted, error-free, or that all metadata will be removed in every case.' },
    { id: 'liability', title: '6. Limitation of Liability', content: 'To the maximum extent permitted by law, MetadataRemover.in shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the service, including but not limited to loss of data, loss of privacy, or any damages arising from incomplete metadata removal.' },
    { id: 'privacy', title: '7. Privacy', content: 'Your use of this service is also governed by our Privacy Policy, which is incorporated into these Terms by reference. The fundamental principle: your image files are never transmitted to any server.' },
    { id: 'changes', title: '8. Changes to Terms', content: 'We reserve the right to modify these Terms at any time. Changes are effective immediately upon posting. Your continued use of the service after changes are posted constitutes your acceptance of the revised Terms.' },
    { id: 'governing', title: '9. Governing Law', content: 'These Terms shall be governed by and construed in accordance with the laws of India. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of courts in India.' },
    { id: 'contact', title: '10. Contact', content: 'For questions about these Terms, please contact: support@metadataremover.in' },
  ]

  return (
    <main className="page-content">
      <header className="static-hero">
        <div className="container">
          <span className="badge badge-blue">Legal</span>
          <h1>Terms & Conditions</h1>
          <p>Last Updated: January 1, 2025 · Please read these terms carefully before using our service.</p>
        </div>
      </header>
      <section className="container static-body">
        <article className="static-content">
          <nav className="legal-toc" aria-label="Terms table of contents">
            <h4>Table of Contents</h4>
            <ol>{sections.map(s => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ol>
          </nav>
          {sections.map(s => (
            <section key={s.id} id={s.id} className="legal-section">
              <h2>{s.title}</h2>
              <p>{s.content}</p>
            </section>
          ))}
        </article>
      </section>
    </main>
  )
}
