import './StaticPage.css'

export default function About() {
  return (
    <main className="page-content">
      <header className="static-hero">
        <div className="container">
          <span className="badge badge-blue">About Us</span>
          <h1>We Believe in Privacy by Default</h1>
          <p>MetadataRemover.in was built to make image privacy simple, free, and accessible to everyone.</p>
        </div>
      </header>

      <section className="container static-body">
        <article className="static-content">

          <section className="about-mission">
            <span className="about-mission__icon" aria-hidden="true">🛡️</span>
            <div>
              <h2>Our Mission</h2>
              <p>Every day, millions of photos are shared online — each carrying invisible metadata that can reveal your exact location, device, and personal details. We built MetadataRemover.in to give people a fast, free, and private way to clean their images before sharing them.</p>
            </div>
          </section>

          <div className="about-values">
            {[
              { icon: '🔒', title: 'Privacy First', desc: 'We designed this tool so your files never need to leave your device. All processing happens in your browser — that is a promise, not a policy.' },
              { icon: '🆓', title: 'Free Forever', desc: 'We believe privacy tools should be accessible to everyone, not locked behind paywalls or subscriptions.' },
              { icon: '🌍', title: 'Open Technology', desc: 'We rely on standard browser APIs (Canvas API) rather than proprietary server-side processing, so you can trust what happens under the hood.' },
              { icon: '⚡', title: 'Speed & Simplicity', desc: 'Our tool is designed to be instant and intuitive. Upload, clean, download — no tech expertise required.' },
            ].map(v => (
              <article key={v.title} className="value-card">
                <span className="value-icon" aria-hidden="true">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </article>
            ))}
          </div>

          <h2>How the Tool Works</h2>
          <p>When you upload an image, your browser uses the <strong>HTML5 Canvas API</strong> to load the image into a drawing surface and then export it as a fresh image file. This export process naturally strips all EXIF metadata — including GPS coordinates, camera information, timestamps, and software tags — because the Canvas element only retains pixel data.</p>
          <p>For JPEG images, we detect and display your existing EXIF metadata before cleaning so you can see exactly what was embedded. After cleaning, the output is a fresh JPEG (at 95% quality) or PNG that contains zero metadata.</p>

          <h2>What is EXIF Metadata?</h2>
          <p>EXIF (Exchangeable Image File Format) is a standard that specifies how metadata is stored in image files. Cameras and smartphones automatically embed this information when you take a photo. It can include:</p>
          <ul>
            <li>GPS latitude and longitude (your exact location)</li>
            <li>Camera make and model</li>
            <li>Date and time the photo was taken</li>
            <li>Lens focal length and aperture</li>
            <li>ISO sensitivity and shutter speed</li>
            <li>Software used to edit the image</li>
            <li>Artist name and copyright information</li>
          </ul>
          <p>When you share a photo on social media, via email, or on a website, this data can often be read by anyone who downloads the image — unless you remove it first.</p>

          <h2>Contact Us</h2>
          <p>Have questions, feedback, or a feature request? We'd love to hear from you. Visit our <a href="/contact">Contact page</a> to get in touch.</p>
        </article>
      </section>
    </main>
  )
}
