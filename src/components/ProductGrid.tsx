import type { ReactNode } from 'react'
import type { CartItem, Product } from '../types'
import ProductCard from './ProductCard'
interface Props {
  products: Product[]
  cart: CartItem[]
  wish: Set<string>
  onAdd: (p: Product) => void
  onChange: (id: string, d: number) => void
  onWish: (id: string) => void
  empty?: ReactNode
}
export default function ProductGrid({
  products,
  cart,
  wish,
  onAdd,
  onChange,
  onWish,
  empty,
}: Props) {
  if (!products.length) return <div className="empty">{empty}</div>
  return (
    <div className="grid">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          qty={cart.find((i) => i.product.id === p.id)?.qty ?? 0}
          wished={wish.has(p.id)}
          onAdd={onAdd}
          onChange={onChange}
          onWish={onWish}
        />
      ))}
    </div>
  )
}
