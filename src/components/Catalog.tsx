import { useMemo } from 'react'
import { SearchX } from 'lucide-react'
import ProductGrid from './ProductGrid'
import { CATEGORIES, PRODUCTS } from '../data'
import type { CartItem, Product, SortKey } from '../types'
import { off } from '../utils'
interface Props {
  query: string
  category: string
  sort: SortKey
  onCategory: (id: string) => void
  onSort: (s: SortKey) => void
  onReset: () => void
  cart: CartItem[]
  wish: Set<string>
  onAdd: (p: Product) => void
  onChange: (id: string, d: number) => void
  onWish: (id: string) => void
}
export default function Catalog(p: Props) {
  const q = p.query.trim().toLowerCase()
  const shown = useMemo(() => {
    const list = PRODUCTS.filter(
      (x) =>
        (p.category === 'all' || x.category === p.category) &&
        (!q ||
          `${x.name} ${CATEGORIES.find((c) => c.id === x.category)?.name}`
            .toLowerCase()
            .includes(q)),
    )
    const by: Record<SortKey, (a: Product, b: Product) => number> = {
      popular: (a, b) => b.rating - a.rating,
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
      discount: (a, b) => off(b.price, b.mrp) - off(a.price, a.mrp),
    }
    return list.sort(by[p.sort])
  }, [q, p.category, p.sort])
  const title = q
    ? `Results for "${p.query.trim()}"`
    : p.category !== 'all'
      ? CATEGORIES.find((c) => c.id === p.category)?.name
      : 'All products'
  return (
    <section className="container section" id="shop" aria-labelledby="shop-h">
      <div className="sec-head">
        <h2 id="shop-h">
          {title} <small>({shown.length})</small>
        </h2>
        <div className="tools">
          {(q || p.category !== 'all') && (
            <button className="link" onClick={p.onReset}>
              Clear filters
            </button>
          )}
          <label>
            Sort by{' '}
            <select value={p.sort} onChange={(e) => p.onSort(e.target.value as SortKey)}>
              <option value="popular">Top rated</option>
              <option value="discount">Biggest discount</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>
      <div className="pills" role="group" aria-label="Filter by category">
        {[{ id: 'all', name: 'All' }, ...CATEGORIES].map((c) => (
          <button
            key={c.id}
            className={p.category === c.id ? 'on' : ''}
            aria-pressed={p.category === c.id}
            onClick={() => p.onCategory(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>
      <ProductGrid
        products={shown}
        cart={p.cart}
        wish={p.wish}
        onAdd={p.onAdd}
        onChange={p.onChange}
        onWish={p.onWish}
        empty={
          <>
            <SearchX size={48} />
            <h3>No products found</h3>
            <p>Check the spelling or try a different word, like "milk" or "atta".</p>
            <button className="btn btn-primary" onClick={p.onReset}>
              Show all products
            </button>
          </>
        }
      />
    </section>
  )
}
