import './StaticPage.css'

export default function Disclaimer() {
  const sections = [
    { id: 'general', title: '1. General Disclaimer', content: 'The information and tools provided on MetadataRemover.in are for general informational and utility purposes only. While we strive to keep the tool accurate and effective, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the service.' },
    { id: 'metadata', title: '2. Metadata Removal Disclaimer', content: 'Our tool uses the HTML5 Canvas API to re-encode images and strip EXIF metadata. While this method is effective for removing standard EXIF data, we cannot guarantee 100% removal of all possible metadata in every case, particularly for obscure or proprietary metadata formats, XMP or IPTC metadata embedded in non-standard ways, or metadata embedded by specialized software. Users who require guaranteed forensic-level metadata removal should use dedicated professional software in addition to our tool.' },
    { id: 'image-quality', title: '3. Image Quality', content: 'The image re-encoding process may result in minor quality changes. JPEG images are re-encoded at 95% quality. For applications requiring pixel-perfect lossless output, we recommend using the PNG format where possible, as PNG images are re-encoded losslessly.' },
    { id: 'legal', title: '4. Legal Use', content: 'This tool is intended for legitimate privacy protection purposes. Users are solely responsible for ensuring their use of the tool complies with all applicable laws and regulations in their jurisdiction. MetadataRemover.in is not responsible for any misuse of the service.' },
    { id: 'availability', title: '5. Service Availability', content: 'We do not guarantee that the service will be available at all times. The service may be interrupted for maintenance, updates, or due to factors beyond our control. We reserve the right to modify, suspend, or discontinue the service at any time without notice.' },
    { id: 'external', title: '6. External Links', content: 'Our website may contain links to external websites. These links are provided for convenience and informational purposes only. We have no control over the content of those sites and accept no responsibility for them.' },
    { id: 'professional', title: '7. No Professional Advice', content: 'Nothing on this website constitutes legal, technical, or professional advice. If you require advice about privacy, data protection, or digital forensics, please consult a qualified professional.' },
    { id: 'contact', title: '8. Contact', content: 'If you have concerns about this disclaimer, please contact us at: support@metadataremover.in' },
  ]

  return (
    <main className="page-content">
      <header className="static-hero">
        <div className="container">
          <span className="badge badge-blue">Legal</span>
          <h1>Disclaimer</h1>
          <p>Last Updated: January 1, 2025 · Please read this disclaimer before using our service.</p>
        </div>
      </header>
      <section className="container static-body">
        <article className="static-content">
          <nav className="legal-toc" aria-label="Disclaimer table of contents">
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
