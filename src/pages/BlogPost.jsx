import { useParams, Link } from 'react-router-dom'
import { blogPosts } from './blogPosts'
import './StaticPage.css'
import './BlogPost.css'

function renderMarkdown(text) {
  const lines = text.trim().split('\n')
  const elements = []
  let key = 0
  let i = 0

  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith('## ')) {
      elements.push(<h2 key={key++}>{line.slice(3)}</h2>)
    } else if (line.startsWith('### ')) {
      elements.push(<h3 key={key++}>{line.slice(4)}</h3>)
    } else if (line.startsWith('**') && line.endsWith('**')) {
      elements.push(<h4 key={key++} style={{marginBottom:'8px',marginTop:'16px'}}>{line.slice(2,-2)}</h4>)
    } else if (line.startsWith('- ')) {
      const items = []
      while (i < lines.length && lines[i].startsWith('- ')) {
        items.push(<li key={i}>{lines[i].slice(2)}</li>)
        i++
      }
      elements.push(<ul key={key++}>{items}</ul>)
      continue
    } else if (line.startsWith('```')) {
      const codeLines = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i])
        i++
      }
      elements.push(<pre key={key++} className="blog-code"><code>{codeLines.join('\n')}</code></pre>)
    } else if (line.trim() !== '') {
      // Inline bold
      const parts = line.split(/(\*\*[^*]+\*\*)/)
      const rendered = parts.map((p, idx) =>
        p.startsWith('**') && p.endsWith('**')
          ? <strong key={idx}>{p.slice(2,-2)}</strong>
          : p
      )
      elements.push(<p key={key++}>{rendered}</p>)
    }
    i++
  }
  return elements
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find(p => p.slug === slug)

  if (!post) {
    return (
      <main className="page-content">
        <div className="container" style={{paddingTop:'80px',textAlign:'center'}}>
          <h1>Post Not Found</h1>
          <Link to="/blog" className="btn btn-primary" style={{marginTop:'20px'}}>Back to Blog</Link>
        </div>
      </main>
    )
  }

  const otherPosts = blogPosts.filter(p => p.slug !== slug).slice(0, 3)

  return (
    <main className="page-content">
      <header className="blogpost-hero">
        <div className="container">
          <div className="blogpost-hero__inner">
            <Link to="/blog" className="blogpost-back">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 5l-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              Back to Blog
            </Link>
            <span className="badge badge-blue" style={{marginTop:'16px'}}>{post.tag}</span>
            <h1 className="blogpost-title">{post.title}</h1>
            <p className="blogpost-meta">
              <span>📅 {post.date}</span>
              <span>⏱ {post.readTime}</span>
            </p>
          </div>
        </div>
      </header>

      <section className="container blogpost-body">
        <div className="blogpost-layout">
          <article className="blogpost-content static-content">
            <p className="blogpost-lead">{post.excerpt}</p>
            {renderMarkdown(post.content)}

            <section className="blogpost-cta">
              <div className="blogpost-cta__inner">
                <span className="blogpost-cta__icon" aria-hidden="true">🛡️</span>
                <div>
                  <h3>Ready to Remove Your Image Metadata?</h3>
                  <p>Use our free, browser-based tool — no upload, no registration, instant results.</p>
                </div>
                <Link to="/#tool" className="btn btn-primary">Remove Metadata Free</Link>
              </div>
            </section>
          </article>

          <aside className="blogpost-sidebar">
            <section className="sidebar-card">
              <h4>Quick Tool</h4>
              <p>Remove EXIF metadata from any image — free, instant, private.</p>
              <Link to="/#tool" className="btn btn-primary" style={{width:'100%',marginTop:'12px'}}>
                Try It Now →
              </Link>
            </section>
            <section className="sidebar-card">
              <h4>More Articles</h4>
              <div className="sidebar-posts">
                {otherPosts.map(p => (
                  <Link key={p.slug} to={`/blog/${p.slug}`} className="sidebar-post">
                    <span className="sidebar-post__emoji" aria-hidden="true">{p.emoji}</span>
                    <div>
                      <p className="sidebar-post__tag">{p.tag}</p>
                      <p className="sidebar-post__title">{p.title}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </aside>
        </div>
      </section>
    </main>
  )
}
