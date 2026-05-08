import './StaticPage.css'

export default function PrivacyPolicy() {
  const sections = [
    { id: 'overview', title: '1. Overview', content: `MetadataRemover.in ("we", "our", or "us") is a free, browser-based tool for removing EXIF metadata from images. This Privacy Policy describes how we handle information when you use our website at metadataremover.in. Our fundamental principle: your image files are never transmitted to any server. All image processing occurs entirely within your web browser.` },
    { id: 'no-upload', title: '2. No File Uploads or Storage', content: `When you use our metadata removal tool, your image files are processed entirely on your device using browser-based JavaScript (specifically the HTML5 Canvas API). We do not receive, store, process, or have access to any image files you upload to the tool. Your files remain on your device at all times and are never transmitted over the internet to our servers or any third-party servers.` },
    { id: 'data-collected', title: '3. Information We May Collect', content: `We may collect standard, anonymized website analytics including: pages visited, time spent on pages, browser type and version, device type (desktop/mobile/tablet), country of origin (not precise location), and referring website. This data is used solely to understand how visitors use our website and to improve the product. We do not collect names, emails, or personal information unless you voluntarily submit the contact form.` },
    { id: 'contact-form', title: '4. Contact Form Data', content: `If you choose to contact us via our contact form, we collect your name, email address, and message content. This information is used solely to respond to your enquiry. We do not share this data with third parties, use it for marketing, or retain it beyond what is necessary to respond.` },
    { id: 'cookies', title: '5. Cookies', content: `We use minimal cookies required for website functionality. We do not use third-party advertising cookies or tracking cookies. Any analytics we use are anonymized and aggregated. You can disable cookies in your browser settings; this will not affect your ability to use the metadata removal tool.` },
    { id: 'third-party', title: '6. Third-Party Services', content: `We may use services such as Google Fonts (loaded from Google's CDN) and standard web hosting. These services have their own privacy policies. We do not use advertising networks, retargeting pixels, or social media tracking scripts on our website.` },
    { id: 'security', title: '7. Security', content: `Since your image files never leave your device, the risk of unauthorized access to your images is minimal. Our website is served over HTTPS to ensure encrypted transmission of any data exchanged between your browser and our web server.` },
    { id: 'childrens', title: '8. Children\'s Privacy', content: `Our service is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has submitted personal information, please contact us immediately.` },
    { id: 'changes', title: '9. Changes to This Policy', content: `We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated "Last Updated" date. Continued use of our service after changes constitutes acceptance.` },
    { id: 'contact', title: '10. Contact', content: `If you have questions about this Privacy Policy, please contact us at: support@metadataremover.in` },
  ]

  return (
    <main className="page-content">
      <header className="static-hero">
        <div className="container">
          <span className="badge badge-blue">Legal</span>
          <h1>Privacy Policy</h1>
          <p>Last Updated: January 1, 2025 · Your privacy is our default, not an afterthought.</p>
        </div>
      </header>

      <section className="container static-body">
        <article className="static-content">
          <nav className="legal-toc" aria-label="Privacy policy table of contents">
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
