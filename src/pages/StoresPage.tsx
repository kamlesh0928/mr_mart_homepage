import { LocateFixed, MapPin } from 'lucide-react'
import { STORES } from '../data'
import type { StoreCtx } from '../useStore'
export default function StoresPage({ ctx }: { ctx: StoreCtx }) {
  const list = [...STORES].sort((a, b) => (ctx.distance(a) ?? 0) - (ctx.distance(b) ?? 0))
  return (
    <section className="container section" aria-labelledby="st-h">
      <div className="page-head">
        <h2 id="st-h">Our stores</h2>
        <p>Pick the store you shop from. Prices and stock follow your selected store.</p>
        <button className="btn btn-ghost" onClick={ctx.detect} disabled={ctx.status === 'loading'}>
          <LocateFixed size={18} />{' '}
          {ctx.status === 'loading' ? 'Locating...' : 'Find my nearest store'}
        </button>
        {ctx.status === 'denied' && (
          <p className="err" role="alert">
            Location access was blocked. Allow it in your browser settings and try again.
          </p>
        )}
      </div>
      <div className="stores" style={{ marginTop: 16 }}>
        {list.map((s) => {
          const d = ctx.distance(s)
          return (
            <article key={s.id} className={`store ${s.id === ctx.store.id ? 'on' : ''}`}>
              <h3>
                {s.name}
                {d !== null && <span className="tag-d">{d.toFixed(1)} km</span>}
              </h3>
              <span>
                <MapPin size={14} /> {s.area}
              </span>
              <small>Open daily, {s.hours}</small>
              <small>{s.phone}</small>
              <div className="row">
                <button
                  className="btn btn-primary"
                  onClick={() => ctx.choose(s.id)}
                  disabled={s.id === ctx.store.id}
                >
                  {s.id === ctx.store.id ? 'Selected' : 'Select store'}
                </button>
                <a
                  className="btn btn-ghost"
                  href={`https://www.google.com/maps/search/?api=1&query=${s.lat},${s.lng}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Directions
                </a>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
