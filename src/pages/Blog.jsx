import { Link } from 'react-router-dom'
import { blogPosts } from './blogPosts'
import './StaticPage.css'

export default function Blog() {
  return (
    <main className="page-content">
      <header className="static-hero">
        <div className="container">
          <span className="badge badge-blue">Blog</span>
          <h1>Privacy & Metadata Insights</h1>
          <p>Learn about image privacy, EXIF data, and best practices for protecting your digital footprint.</p>
        </div>
      </header>
      <section className="container static-body">
        <div className="static-content" style={{maxWidth: 1100}}>
          <div className="blog-grid">
            {blogPosts.map(post => (
              <Link key={post.slug} to={`/blog/${post.slug}`} className="blog-card">
                <article>
                <div className="blog-card__thumb" aria-hidden="true">
                  <span style={{fontSize: 56}}>{post.emoji}</span>
                </div>
                <div className="blog-card__body">
                  <p className="blog-card__tag">{post.tag}</p>
                  <h2 className="blog-card__title">{post.title}</h2>
                  <p className="blog-card__excerpt">{post.excerpt}</p>
                  <p className="blog-card__meta">
                    <span>📅 {post.date}</span>
                    <span>⏱ {post.readTime}</span>
                  </p>
                </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

