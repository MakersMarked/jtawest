import { useState, useRef } from 'react'
import type { NewProperty, Badge } from '../types/property'

interface Props {
  onAdd: (fields: NewProperty) => Promise<void>
}

const EMPTY: NewProperty = {
  addr: '', city: '', ask: '', arv: '',
  repair: '', equity: '', meta: '', badge: 'none', notes: '', imageFile: null,
}

export default function AddPropertyForm({ onAdd }: Props) {
  const [form, setForm] = useState<NewProperty>(EMPTY)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  function set(field: keyof NewProperty, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null
    setForm(prev => ({ ...prev, imageFile: file }))
    if (file) {
      const reader = new FileReader()
      reader.onload = ev => setPreview(ev.target?.result as string)
      reader.readAsDataURL(file)
    } else {
      setPreview(null)
    }
  }

  function clearImage() {
    setForm(prev => ({ ...prev, imageFile: null }))
    setPreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  async function handleSubmit() {
    if (!form.addr || !form.city || !form.ask) {
      setError('Address, city, and ask price are required.')
      return
    }
    setError('')
    setLoading(true)
    try {
      await onAdd(form)
      setForm(EMPTY)
      setPreview(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add property.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="add-form">

      {/* Image upload */}
      <div className="form-row full">
        <div className="field-wrap">
          <div className="field-label">Property photo (optional)</div>
          {preview ? (
            <div className="img-preview-wrap">
              <img src={preview} alt="Preview" className="img-preview" />
              <button type="button" className="img-clear-btn" onClick={clearImage}>
                <i className="ti ti-x" aria-hidden="true" /> Remove
              </button>
            </div>
          ) : (
            <label className="img-upload-label">
              <i className="ti ti-upload" aria-hidden="true" />
              <span>Click to upload a photo</span>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />
            </label>
          )}
        </div>
      </div>

      <div className="form-row">
        <div className="field-wrap">
          <div className="field-label">Street address</div>
          <input value={form.addr} onChange={e => set('addr', e.target.value)} placeholder="e.g. 1842 Palomar St" />
        </div>
        <div className="field-wrap">
          <div className="field-label">City, State ZIP</div>
          <input value={form.city} onChange={e => set('city', e.target.value)} placeholder="e.g. Chula Vista, CA 91911" />
        </div>
      </div>

      <div className="form-row">
        <div className="field-wrap">
          <div className="field-label">Ask price</div>
          <input value={form.ask} onChange={e => set('ask', e.target.value)} placeholder="$285,000" />
        </div>
        <div className="field-wrap">
          <div className="field-label">ARV</div>
          <input value={form.arv} onChange={e => set('arv', e.target.value)} placeholder="$415,000" />
        </div>
      </div>

      <div className="form-row">
        <div className="field-wrap">
          <div className="field-label">Est. repairs</div>
          <input value={form.repair} onChange={e => set('repair', e.target.value)} placeholder="$45,000" />
        </div>
        <div className="field-wrap">
          <div className="field-label">Equity spread</div>
          <input value={form.equity} onChange={e => set('equity', e.target.value)} placeholder="$85,000" />
        </div>
      </div>

      <div className="form-row">
        <div className="field-wrap">
          <div className="field-label">Beds / Baths / Type</div>
          <input value={form.meta} onChange={e => set('meta', e.target.value)} placeholder="3 bd / 2 ba · SFR" />
        </div>
        <div className="field-wrap">
          <div className="field-label">Badge</div>
          <select value={form.badge} onChange={e => set('badge', e.target.value as Badge)}>
            <option value="none">None</option>
            <option value="hot">Hot Deal</option>
            <option value="new">New</option>
          </select>
        </div>
      </div>

      <div className="form-row full">
        <div className="field-wrap">
          <div className="field-label">Agent notes (optional)</div>
          <textarea
            value={form.notes}
            onChange={e => set('notes', e.target.value)}
            placeholder="e.g. Motivated seller, cash only, fire damage on west wall..."
          />
        </div>
      </div>

      {error && <div className="err-msg">{error}</div>}

      <button className="add-btn" onClick={handleSubmit} disabled={loading}>
        <i className="ti ti-plus" aria-hidden="true" />
        {loading ? 'Uploading...' : 'Add to listings'}
      </button>
    </div>
  )
}
