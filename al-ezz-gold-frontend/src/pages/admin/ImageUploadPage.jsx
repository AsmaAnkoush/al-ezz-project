import { useState, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function ImageUploadPage() {
  const { token } = useAuth()
  const navigate  = useNavigate()

  const [file,     setFile]     = useState(null)
  const [preview,  setPreview]  = useState(null)
  const [result,   setResult]   = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')
  const [dragging, setDragging] = useState(false)
  const [copied,   setCopied]   = useState(false)
  const inputRef = useRef()

  const handleFile = useCallback((f) => {
    if (!f) return
    if (!f.type.startsWith('image/')) {
      setError('Please select an image file (JPG or PNG)')
      return
    }
    if (f.size > 10 * 1024 * 1024) {
      setError('File must be under 10 MB')
      return
    }
    setFile(f)
    setResult(null)
    setError('')
    const reader = new FileReader()
    reader.onload = e => setPreview(e.target.result)
    reader.readAsDataURL(f)
  }, [])

  const onDrop = useCallback((e) => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }, [handleFile])

  async function handleUpload() {
    if (!file) return
    setLoading(true)
    setError('')
    try {
      const form = new FormData()
      form.append('file', file)
      const res = await fetch('/api/admin/images/upload', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Upload failed')
      setResult(data.url)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setFile(null)
    setPreview(null)
    setResult(null)
    setError('')
    setCopied(false)
  }

  function copyUrl() {
    navigator.clipboard.writeText(window.location.origin + result)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-background p-6">
      {/* Header */}
      <header className="flex items-center gap-3 mb-8 pb-4 border-b border-gold/20">
        <button
          onClick={() => navigate('/admin/dashboard')}
          className="text-text-muted hover:text-gold transition-colors text-sm"
        >
          ← Dashboard
        </button>
        <span className="text-gold/30">/</span>
        <span className="gold-text text-sm font-medium">Image Upload</span>
      </header>

      <div className="max-w-xl mx-auto">
        <h1 className="text-text text-xl font-semibold mb-1">Upload Image</h1>
        <p className="text-text-muted text-sm mb-6">
          Watermark{' '}
          <span className="gold-text font-semibold" style={{ fontFamily: 'Cairo, sans-serif' }}>
            مجوهرات العز
          </span>{' '}
          will be stamped automatically.
        </p>

        {!result ? (
          <>
            {/* Drop zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              onClick={() => inputRef.current.click()}
              className={`
                relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer
                transition-all duration-200
                ${dragging
                  ? 'border-gold bg-gold/8 scale-[1.01]'
                  : 'border-gold/30 hover:border-gold/60 hover:bg-gold/3'}
              `}
            >
              <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={e => handleFile(e.target.files[0])}
              />

              {preview ? (
                <div>
                  <img
                    src={preview}
                    alt="Preview"
                    className="max-h-64 mx-auto rounded-xl object-contain mb-3 shadow-lg"
                  />
                  <p className="text-text text-sm font-medium">{file?.name}</p>
                  <p className="text-text-muted text-xs mt-1">
                    {(file?.size / 1024).toFixed(0)} KB · Click to change
                  </p>
                </div>
              ) : (
                <div className="py-4">
                  <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-gold/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                        d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                    </svg>
                  </div>
                  <p className="text-text font-medium">Drop your image here</p>
                  <p className="text-gold text-sm mt-1">or click to browse</p>
                  <p className="text-text-muted/50 text-xs mt-3">JPG · PNG · WebP · up to 10 MB</p>
                </div>
              )}
            </div>

            {error && (
              <div className="mt-3 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-2">
                <p className="text-red-400 text-sm text-center">{error}</p>
              </div>
            )}

            <div className="flex gap-3 mt-4">
              {preview && (
                <button onClick={reset} className="btn-gold-outline flex-1 py-2.5">
                  Clear
                </button>
              )}
              <button
                onClick={handleUpload}
                disabled={!file || loading}
                className="btn-gold flex-1 py-2.5 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Uploading…
                  </span>
                ) : 'Upload & Watermark'}
              </button>
            </div>
          </>
        ) : (
          /* ── Result ── */
          <div className="space-y-4">
            {/* Watermarked image */}
            <div className="card overflow-hidden">
              <div className="px-4 pt-4 pb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400" />
                <span className="text-text-muted text-xs">Watermark applied</span>
              </div>
              <img
                src={result}
                alt="Watermarked"
                className="w-full object-contain max-h-96 px-4 pb-4"
              />
            </div>

            {/* URL row */}
            <div className="card p-4 flex items-center gap-3">
              <code className="text-gold text-xs flex-1 truncate">{result}</code>
              <button
                onClick={copyUrl}
                className="btn-gold-outline text-xs px-3 py-1.5 shrink-0 min-w-[80px]"
              >
                {copied ? '✓ Copied' : 'Copy URL'}
              </button>
            </div>

            <button onClick={reset} className="btn-gold w-full py-2.5">
              Upload Another
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
