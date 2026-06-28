import type { Property } from '../types/property'

interface Props {
  property: Property
}

function fmt(v: string): string {
  if (!v) return ''
  const n = parseInt(v.replace(/[^0-9]/g, ''))
  if (isNaN(n)) return v
  return '$' + n.toLocaleString()
}

export default function PropertyCard({ property: p }: Props) {
  return (
    <div className="prop-card">
      <div className="prop-img-ph">
        {p.imageUrl
          ? <img src={p.imageUrl} alt={p.addr} />
          : <i className="ti ti-home" aria-hidden="true" />
        }
        {p.badge === 'hot' && <span className="badge badge-hot">Hot Deal</span>}
        {p.badge === 'new' && <span className="badge badge-new">New</span>}
      </div>

      <div className="prop-body">
        <div className="prop-addr">{p.addr}</div>
        <div className="prop-city">{p.city}</div>

        <div className="prop-nums">
          <div className="num-blk">
            <div className="num-lbl">Ask Price</div>
            <div className="num-val accent">{fmt(p.ask)}</div>
          </div>
          <div className="num-blk">
            <div className="num-lbl">ARV</div>
            <div className="num-val">{fmt(p.arv)}</div>
          </div>
          <div className="num-blk">
            <div className="num-lbl">Est. Repairs</div>
            <div className="num-val">{fmt(p.repair)}</div>
          </div>
          <div className="num-blk">
            <div className="num-lbl">Spread</div>
            <div className="num-val accent">{fmt(p.equity)}</div>
          </div>
        </div>

        {p.meta && <div className="prop-meta">{p.meta}</div>}
      </div>

      {p.notes && <div className="prop-notes">{p.notes}</div>}

      <div className="prop-footer">
        <div className="equity-lbl">
          Equity: <span className="equity-val">{fmt(p.equity)}</span>
        </div>
      </div>
    </div>
  )
}
