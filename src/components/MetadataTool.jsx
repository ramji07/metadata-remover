import { useState, useRef, useCallback } from 'react'
import { extractExifData, removeMetadata, formatBytes, getFileTypeLabel, getImageDimensions, SUPPORTED_TYPES } from '../utils/exifRemover'
import './MetadataTool.css'

export default function MetadataTool() {
  const [file, setFile] = useState(null)
  const [originalUrl, setOriginalUrl] = useState(null)
  const [cleanedUrl, setCleanedUrl] = useState(null)
  const [cleanedBlob, setCleanedBlob] = useState(null)
  const [metadata, setMetadata] = useState({})
  const [fileDetails, setFileDetails] = useState({})
  const [loading, setLoading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [error, setError] = useState(null)
  const [done, setDone] = useState(false)
  const fileInputRef = useRef(null)

  const processFile = useCallback(async (f) => {
    if (!SUPPORTED_TYPES.includes(f.type)) {
      setError('Unsupported format. Please upload JPG, PNG, or WEBP.')
      return
    }
    setError(null)
    setDone(false)
    setFile(f)

    // Original preview
    const url = URL.createObjectURL(f)
    setOriginalUrl(url)
    setCleanedUrl(null)
    setCleanedBlob(null)

    setFileDetails({
      'File Name': f.name,
      'File Type': getFileTypeLabel(f.type),
      'File Size': formatBytes(f.size),
      Dimensions: await getImageDimensions(f),
      'Last Modified': f.lastModified ? new Date(f.lastModified).toLocaleString() : 'Unknown',
    })

    // Extract embedded EXIF metadata from JPEG files.
    let meta = {}
    if (f.type === 'image/jpeg' || f.type === 'image/jpg') {
      try {
        const buf = await f.arrayBuffer()
        meta = extractExifData(buf)
      } catch {
        // Keep processing files whose EXIF block is missing or malformed.
      }
    }
    setMetadata(meta)
  }, [])

  const handleFileSelect = (e) => {
    const f = e.target.files[0]
    if (f) processFile(f)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    const f = e.dataTransfer.files[0]
    if (f) processFile(f)
  }

  const handleRemove = async () => {
    if (!file) return
    setLoading(true)
    setError(null)
    try {
      const blob = await removeMetadata(file)
      const url = URL.createObjectURL(blob)
      setCleanedUrl(url)
      setCleanedBlob(blob)
      setDone(true)
    } catch {
      setError('Failed to process image. Please try another file.')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    if (!cleanedBlob) return
    const ext = file.type === 'image/png' ? 'png' : file.type === 'image/webp' ? 'webp' : 'jpg'
    const a = document.createElement('a')
    a.href = cleanedUrl
    a.download = `cleaned_${file.name.replace(/\.[^.]+$/, '')}.${ext}`
    a.click()
  }

  const handleReset = () => {
    if (originalUrl) URL.revokeObjectURL(originalUrl)
    if (cleanedUrl) URL.revokeObjectURL(cleanedUrl)
    setFile(null)
    setOriginalUrl(null)
    setCleanedUrl(null)
    setCleanedBlob(null)
    setMetadata({})
    setFileDetails({})
    setDone(false)
    setError(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const metadataKeys = Object.keys(metadata)
  const hasMetadata = metadataKeys.length > 0
  const fileDetailKeys = Object.keys(fileDetails)

  return (
    <section id="tool" className="tool-section">
      <div className="container">
        <section className="tool-wrapper" aria-label="Image metadata remover">
          {/* Privacy badge */}
          <p className="tool-privacy-notice">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Your files are processed locally in your browser. Nothing is uploaded to any server.
          </p>

          {/* Upload area */}
          {!file && (
            <section
              className={`upload-zone ${dragOver ? 'upload-zone--over' : ''}`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/jpg,image/png,image/webp"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              <span className="upload-zone__icon" aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5"/>
                  <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
              <h3>Drop your image here</h3>
              <p>or <span>click to browse</span></p>
              <p className="upload-zone__formats">
                <span>JPG</span><span>JPEG</span><span>PNG</span><span>WEBP</span>
              </p>
              <p className="upload-zone__hint">Max recommended: 20MB per image</p>
            </section>
          )}

          {error && (
            <p className="tool-error" role="alert">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              {error}
            </p>
          )}

          {/* File loaded state */}
          {file && (
            <>
              {/* File info bar */}
              <section className="file-info-bar" aria-label="Selected file">
                <div className="file-info-bar__details">
                  <span className="file-info-bar__icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.5"/>
                      <circle cx="8.5" cy="8.5" r="1.5" stroke="currentColor" strokeWidth="1.5"/>
                      <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </span>
                  <div>
                    <p className="file-info-bar__name">{file.name}</p>
                    <p className="file-info-bar__meta">{formatBytes(file.size)} &bull; {file.type.split('/')[1].toUpperCase()}</p>
                  </div>
                </div>
                <button className="btn btn-secondary btn-sm" onClick={handleReset}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                  Clear
                </button>
              </section>

              {/* Before/After previews */}
              <div className="previews-grid">
                <article className="preview-card preview-card--before">
                  <header className="preview-card__header">
                    <span className="preview-label preview-label--before">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                      Before (Original)
                    </span>
                    <span className="preview-size">{formatBytes(file.size)}</span>
                  </header>
                  <div className="preview-card__img">
                    <img src={originalUrl} alt="Original" />
                  </div>
                </article>

                <article className={`preview-card preview-card--after ${!cleanedUrl ? 'preview-card--empty' : ''}`}>
                  <header className="preview-card__header">
                    <span className="preview-label preview-label--after">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      After (Cleaned)
                    </span>
                    {cleanedBlob && <span className="preview-size">{formatBytes(cleanedBlob.size)}</span>}
                  </header>
                  <div className="preview-card__img">
                    {cleanedUrl ? (
                      <img src={cleanedUrl} alt="Cleaned" />
                    ) : (
                      <div className="preview-card__placeholder">
                        {loading ? (
                          <span className="spinner" />
                        ) : (
                          <>
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            <p>Cleaned image will appear here</p>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </div>

              {/* Metadata tables */}
              <section className="metadata-section">
                <h3 className="metadata-section__title">Metadata Analysis</h3>
                {fileDetailKeys.length > 0 && (
                  <section className="metadata-file-details">
                    <header className="metadata-table-header">
                      <span className="meta-status meta-status--pending">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M8 12h8M12 8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                        File Details
                      </span>
                    </header>
                    <table className="metadata-table">
                      <tbody>
                        {fileDetailKeys.map(k => (
                          <tr key={k}>
                            <td className="meta-key">{k}</td>
                            <td className="meta-val">{fileDetails[k]}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </section>
                )}
                <div className="metadata-tables">
                  <section className="metadata-table-wrap">
                    <header className="metadata-table-header">
                      <span className={`meta-status ${hasMetadata ? 'meta-status--found' : 'meta-status--pending'}`}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                        {hasMetadata ? 'Before - EXIF Data Found' : 'Before - No EXIF Found'}
                      </span>
                      <span className="meta-count">{hasMetadata ? `${metadataKeys.length} fields` : 'No EXIF detected'}</span>
                    </header>
                    {hasMetadata ? (
                      <table className="metadata-table">
                        <thead><tr><th>Field</th><th>Value</th></tr></thead>
                        <tbody>
                          {metadataKeys.map(k => (
                            <tr key={k}>
                              <td className="meta-key">{k}</td>
                              <td className="meta-val">{metadata[k]}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <section className="metadata-empty">
                        <p>No readable EXIF metadata detected in this file.</p>
                        <p className="meta-note">Screenshots, edited images, and files from WhatsApp or social apps often have EXIF removed already. PNG and WEBP metadata is stripped during cleaning even when it is not readable here.</p>
                      </section>
                    )}
                  </section>

                  <section className="metadata-table-wrap">
                    <header className="metadata-table-header">
                      <span className={`meta-status ${done ? 'meta-status--clean' : 'meta-status--pending'}`}>
                        {done ? (
                          <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            After — All Metadata Removed
                          </>
                        ) : (
                          <>
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/><path d="M12 12h4M12 8v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                            After — Awaiting Removal
                          </>
                        )}
                      </span>
                    </header>
                    {done ? (
                      <table className="metadata-table metadata-table--clean">
                        <thead><tr><th>Field</th><th>Status</th></tr></thead>
                        <tbody>
                          {(hasMetadata ? metadataKeys : ['EXIF Data', 'GPS Data', 'Camera Info', 'Timestamps', 'Software Info', 'Copyright Info']).map(k => (
                            <tr key={k}>
                              <td className="meta-key">{k}</td>
                              <td className="meta-val meta-val--removed">
                                <span className="removed-badge">
                                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                  Removed
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <section className="metadata-empty">
                        <p>Click "Remove Metadata" to clean and display results here.</p>
                      </section>
                    )}
                  </section>
                </div>
              </section>

              {/* Action buttons */}
              <section className="tool-actions" aria-label="Image processing actions">
                {!done ? (
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handleRemove}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner spinner--sm" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        Remove Metadata
                      </>
                    )}
                  </button>
                ) : (
                  <>
                    <button className="btn btn-primary btn-lg" onClick={handleDownload}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      Download Cleaned Image
                    </button>
                    <button className="btn btn-secondary btn-lg" onClick={handleReset}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M1 4v6h6M23 20v-6h-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      Process Another Image
                    </button>
                  </>
                )}
              </section>

              {done && (
                <output className="tool-success">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  Metadata successfully removed! Your cleaned image is ready to download.
                </output>
              )}
            </>
          )}
        </section>
      </div>
    </section>
  )
}
