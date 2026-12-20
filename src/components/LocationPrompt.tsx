import { LocateFixed, Store as StoreIcon } from 'lucide-react'
import { STORES } from '../data'
import type { StoreCtx } from '../useStore'
const MSG = {
  denied: 'Location access was blocked. Pick your nearest store below instead.',
  unsupported: 'Your browser does not support location. Pick a store below.',
}
export default function LocationPrompt({ ctx }: { ctx: StoreCtx }) {
  if (!ctx.promptOpen) return null
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="loc-h">
      <div className="dialog">
        <StoreIcon size={32} color="#d63f00" />
        <h2 id="loc-h" style={{ margin: 0 }}>
          Find your nearest store
        </h2>
        <p>
          Allow location access and we will pick the closest MR Mart store for delivery and pickup.
        </p>
        <button
          className="btn btn-primary"
          onClick={ctx.detect}
          disabled={ctx.status === 'loading'}
        >
          <LocateFixed size={18} />{' '}
          {ctx.status === 'loading' ? 'Finding stores...' : 'Allow location'}
        </button>
        {(ctx.status === 'denied' || ctx.status === 'unsupported') && (
          <p className="err" role="alert">
            {MSG[ctx.status]}
          </p>
        )}
        <p>Or choose a store yourself:</p>
        <div className="store-pick">
          {STORES.map((s) => (
            <button
              key={s.id}
              className={s.id === ctx.store.id ? 'on' : ''}
              onClick={() => ctx.choose(s.id)}
            >
              {s.name}
              <small>{s.area}</small>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
