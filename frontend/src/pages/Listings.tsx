import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { fetchProperties } from '../api/properties'
import PropertyCard from '../components/PropertyCard'
import type { Property } from '../types/property'

export default function Listings() {
  const [properties, setProperties] = useState<Property[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProperties()
      .then(setProperties)
      .catch(() => setError('Failed to load listings. Please try again later.'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <>
      <nav className="nav">
        <a className="logo" href="/">JTA <span>WEST</span></a>
        <div className="nav-right">
          <div className="nav-tag">Investor Portal</div>
          <Link to="/admin" className="nav-btn">
            <i className="ti ti-lock" aria-hidden="true" style={{ fontSize: 14 }} />
            Admin
          </Link>
        </div>
      </nav>

      <div className="hero">
        <div className="hero-eye">Distressed Properties · Southern California</div>
        <div className="hero-title">Off-Market<br />Investment Deals</div>
        <p className="hero-sub">
          Handpicked distressed properties with strong upside.
          Updated daily — built for investors who move fast.
        </p>
      </div>

      <div className="listings-wrap">
        <div className="grid-header">
          <div className="grid-title">Current Listings</div>
          <div className="grid-count">
            {loading ? 'Loading...' : `${properties.length} ${properties.length === 1 ? 'property' : 'properties'}`}
          </div>
        </div>

        {error && <div className="empty-state">{error}</div>}

        {!loading && !error && properties.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon"><i className="ti ti-home" aria-hidden="true" /></div>
            No active listings right now.<br />Check back soon — new properties are added daily.
          </div>
        )}

        {!loading && properties.length > 0 && (
          <div className="listings-grid">
            {properties.map(p => (
              <PropertyCard key={p._id} property={p} />
            ))}
          </div>
        )}
      </div>

      <div className="contact-strip">
        <div className="ct-text">
          <p>See something you like?</p>
          <p>Reach out directly — deals move fast and some are off-market only.</p>
        </div>
        <a className="ct-btn" href="mailto:jordan@jtawest.com">
          <i className="ti ti-mail" aria-hidden="true" /> Contact JTA West
        </a>
      </div>
    </>
  )
}
