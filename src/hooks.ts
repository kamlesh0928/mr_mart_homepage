import { useCallback, useMemo, useState } from 'react'
import type { CartItem, Product } from './types'
import { COUPON, DELIVERY_FEE, FREE_DELIVERY_AT } from './data'
export function useCart() {
  const [items, setItems] = useState<CartItem[]>([])
  const [coupon, setCoupon] = useState(false)
  const add = useCallback(
    (product: Product) =>
      setItems((s) =>
        s.some((i) => i.product.id === product.id)
          ? s.map((i) => (i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i))
          : [...s, { product, qty: 1 }],
      ),
    [],
  )
  const change = useCallback(
    (id: string, d: number) =>
      setItems((s) =>
        s.map((i) => (i.product.id === id ? { ...i, qty: i.qty + d } : i)).filter((i) => i.qty > 0),
      ),
    [],
  )
  const remove = useCallback(
    (id: string) => setItems((s) => s.filter((i) => i.product.id !== id)),
    [],
  )
  const clear = useCallback(() => {
    setItems([])
    setCoupon(false)
  }, [])
  const totals = useMemo(() => {
    const count = items.reduce((a, i) => a + i.qty, 0)
    const subtotal = items.reduce((a, i) => a + i.qty * i.product.price, 0)
    const discount =
      coupon && subtotal ? Math.min(Math.round((subtotal * COUPON.percent) / 100), COUPON.max) : 0
    const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_AT ? 0 : DELIVERY_FEE
    return { count, subtotal, discount, delivery, total: subtotal - discount + delivery }
  }, [items, coupon])
  return { items, coupon, setCoupon, add, change, remove, clear, ...totals }
}
