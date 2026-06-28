import type { Property } from '../types/property'

interface Props {
  properties: Property[]
  onDelete: (id: string) => Promise<void>
}

function fmt(v: string): string {
  if (!v) return ''
  const n = parseInt(v.replace(/[^0-9]/g, ''))
  if (isNaN(n)) return v
  return '$' + n.toLocaleString()
}

export default function ManageList({ properties, onDelete }: Props) {
  if (properties.length === 0) {
    return <div className="no-props">No listings yet — add one above.</div>
  }

  async function handleDelete(p: Property) {
    if (!confirm(`Remove "${p.addr}" from listings?`)) return
    await onDelete(p._id)
  }

  return (
    <div className="manage-list">
      {properties.map(p => (
        <div className="manage-item" key={p._id}>
          {p.badge === 'hot' && <span className="manage-badge badge-hot">Hot</span>}
          {p.badge === 'new' && <span className="manage-badge badge-new">New</span>}
          <div className="manage-info">
            <div className="manage-addr">{p.addr}</div>
            <div className="manage-price">{p.city} · Ask: {fmt(p.ask)}</div>
          </div>
          <button
            className="del-btn"
            onClick={() => handleDelete(p)}
            aria-label="Remove listing"
          >
            <i className="ti ti-trash" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  )
}
