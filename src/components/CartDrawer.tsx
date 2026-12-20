import { useEffect, useState } from 'react'
import { Minus, Plus, ShoppingBasket, Trash2, X, CheckCircle2 } from 'lucide-react'
import type { CartItem } from '../types'
import { inr } from '../utils'
import { COUPON, FREE_DELIVERY_AT } from '../data'
interface Props {
  open: boolean
  onClose: () => void
  items: CartItem[]
  coupon: boolean
  onCoupon: (v: boolean) => void
  subtotal: number
  discount: number
  delivery: number
  total: number
  onChange: (id: string, d: number) => void
  onRemove: (id: string) => void
  onCheckout: () => void
}
export default function CartDrawer(p: Props) {
  const [placed, setPlaced] = useState(false)
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && p.onClose()
    document.addEventListener('keydown', k)
    document.body.style.overflow = p.open ? 'hidden' : ''
    return () => document.removeEventListener('keydown', k)
  }, [p.open, p.onClose])
  const checkout = () => {
    p.onCheckout()
    setPlaced(true)
  }
  const close = () => {
    setPlaced(false)
    p.onClose()
  }
  return (
    <>
      <div className={`scrim ${p.open ? 'show' : ''}`} onClick={close} />
      <aside
        className={`drawer ${p.open ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        aria-hidden={!p.open}
      >
        <div className="drawer-head">
          <h2>Your cart</h2>
          <button className="icon-btn" onClick={close} aria-label="Close cart">
            <X />
          </button>
        </div>
        {placed ? (
          <div className="empty">
            <CheckCircle2 size={48} color="#d63f00" />
            <h3>Order placed</h3>
            <p>This is a demo, so nothing was charged.</p>
            <button className="btn btn-primary" onClick={close}>
              Continue shopping
            </button>
          </div>
        ) : p.items.length === 0 ? (
          <div className="empty">
            <ShoppingBasket size={48} />
            <h3>Your cart is empty</h3>
            <p>Add a few items and they will show up here.</p>
            <button className="btn btn-primary" onClick={close}>
              Browse products
            </button>
          </div>
        ) : (
          <>
            <ul className="lines">
              {p.items.map(({ product: x, qty }) => (
                <li key={x.id}>
                  <span className="line-emoji" style={{ background: x.tint }}>
                    {x.emoji}
                  </span>
                  <div>
                    <b>{x.name}</b>
                    <small>{x.qty}</small>
                    <div className="stepper sm">
                      <button
                        onClick={() => p.onChange(x.id, -1)}
                        aria-label={`Decrease ${x.name}`}
                      >
                        <Minus size={14} />
                      </button>
                      <span>{qty}</span>
                      <button onClick={() => p.onChange(x.id, 1)} aria-label={`Increase ${x.name}`}>
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="line-end">
                    <b>{inr(x.price * qty)}</b>
                    <button
                      className="icon-btn"
                      onClick={() => p.onRemove(x.id)}
                      aria-label={`Remove ${x.name}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="summary">
              <label className="coupon">
                <input
                  type="checkbox"
                  checked={p.coupon}
                  onChange={(e) => p.onCoupon(e.target.checked)}
                />{' '}
                Apply {COUPON.code} (20% off, up to ₹{COUPON.max})
              </label>
              <div>
                <span>Subtotal</span>
                <span>{inr(p.subtotal)}</span>
              </div>
              {p.discount > 0 && (
                <div className="green">
                  <span>Coupon discount</span>
                  <span>-{inr(p.discount)}</span>
                </div>
              )}
              <div>
                <span>Delivery</span>
                <span>{p.delivery ? inr(p.delivery) : 'Free'}</span>
              </div>
              {p.delivery > 0 && (
                <small>Add {inr(FREE_DELIVERY_AT - p.subtotal)} more for free delivery</small>
              )}
              <div className="total">
                <span>Total</span>
                <span>{inr(p.total)}</span>
              </div>
              <button className="btn btn-primary wide" onClick={checkout}>
                Place order
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
