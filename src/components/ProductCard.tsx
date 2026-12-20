import { Heart, Minus, Plus, Star } from 'lucide-react'
import type { Product } from '../types'
import { inr, off } from '../utils'
import SmartImage from './SmartImage'
interface Props {
  product: Product
  qty: number
  wished: boolean
  onAdd: (p: Product) => void
  onChange: (id: string, d: number) => void
  onWish: (id: string) => void
}
export default function ProductCard({ product: p, qty, wished, onAdd, onChange, onWish }: Props) {
  const d = off(p.price, p.mrp)
  return (
    <article className="card">
      <div className="card-img">
        <SmartImage
          id={p.img}
          alt={`${p.name}, ${p.qty}`}
          w={400}
          h={400}
          emoji={p.emoji}
          tint={p.tint}
        />
        {d > 0 && <span className="badge">{d}% off</span>}
        <button
          className={`wish ${wished ? 'on' : ''}`}
          onClick={() => onWish(p.id)}
          aria-pressed={wished}
          aria-label={`${wished ? 'Remove' : 'Add'} ${p.name} wishlist`}
        >
          <Heart size={16} fill={wished ? 'currentColor' : 'none'} />
        </button>
      </div>
      <h3>{p.name}</h3>
      <div className="meta">
        <span>{p.qty}</span>
        <span className="rate">
          <Star size={12} fill="currentColor" /> {p.rating}
        </span>
      </div>
      <div className="buy">
        <div className="price">
          <b>{inr(p.price)}</b>
          {d > 0 && <s>{inr(p.mrp)}</s>}
        </div>
        {qty === 0 ? (
          <button className="btn-add" onClick={() => onAdd(p)} aria-label={`Add ${p.name} to cart`}>
            Add
          </button>
        ) : (
          <div className="stepper" role="group" aria-label={`${p.name} quantity`}>
            <button onClick={() => onChange(p.id, -1)} aria-label="Decrease">
              <Minus size={14} />
            </button>
            <span>{qty}</span>
            <button onClick={() => onChange(p.id, 1)} aria-label="Increase">
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </article>
  )
}
