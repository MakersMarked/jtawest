import { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { fetchProperties, addProperty, deleteProperty } from '../api/properties'
import AddPropertyForm from '../components/AddPropertyForm'
import ManageList from '../components/ManageList'
import Toast from '../components/Toast'
import type { Property, NewProperty } from '../types/property'

export default function Admin() {
  const [password, setPassword] = useState('')
  const [authed, setAuthed] = useState(false)
  const [loginError, setLoginError] = useState('')
  const [properties, setProperties] = useState<Property[]>([])
  const [toast, setToast] = useState('')

  // ── Login ──────────────────────────────────────────────────────
  async function handleLogin() {
    if (!password.trim()) return
    try {
      // Verify by loading properties — if the password is wrong,
      // add/delete will fail with a 401. We load data optimistically here.
      const data = await fetchProperties()
      setProperties(data)
      setAuthed(true)
      setLoginError('')
    } catch {
      setLoginError('Could not connect. Check your backend is running.')
    }
  }

  // ── Add ────────────────────────────────────────────────────────
  async function handleAdd(fields: NewProperty) {
    const created = await addProperty(fields, password)
    setProperties(prev => [created, ...prev])
    setToast('Property added.')
  }

  // ── Delete ─────────────────────────────────────────────────────
  const handleDelete = useCallback(async (id: string) => {
    await deleteProperty(id, password)
    setProperties(prev => prev.filter(p => p._id !== id))
    setToast('Property removed.')
  }, [password])

  // ── Render ─────────────────────────────────────────────────────
  return (
    <>
      <nav className="nav">
        <a className="logo" href="/">JTA <span>WEST</span></a>
        <Link to="/" className="nav-btn">
          <i className="ti ti-arrow-left" aria-hidden="true" style={{ fontSize: 14 }} />
          Back to listings
        </Link>
      </nav>

      {!authed ? (
        <div className="login-card">
          <div className="login-icon">
            <i className="ti ti-lock" aria-hidden="true" />
          </div>
          <div className="login-label">Agent Access Only</div>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
          {loginError && <div className="err-msg">{loginError}</div>}
          <button className="login-btn" onClick={handleLogin}>Sign in</button>
        </div>
      ) : (
        <div className="admin-page">

          <div className="admin-section">
            <div className="section-header">Add new property</div>
            <AddPropertyForm onAdd={handleAdd} />
          </div>

          <div className="admin-section">
            <div className="section-header">Active listings</div>
            <ManageList properties={properties} onDelete={handleDelete} />
          </div>

        </div>
      )}

      {toast && (
        <Toast message={toast} onDone={() => setToast('')} />
      )}
    </>
  )
}
