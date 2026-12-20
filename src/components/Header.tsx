import { useState } from 'react'
import { Clock, Heart, MapPin, Menu, ShoppingCart, User, X } from 'lucide-react'
import SearchBar from './SearchBar'
import { CATEGORIES } from '../data'
import type { StoreCtx } from '../useStore'
interface Props {
  query: string
  onQuery: (v: string) => void
  cartCount: number
  wishCount: number
  onCart: () => void
  onCategory: (id: string) => void
  store: StoreCtx
}
export default function Header({
  query,
  onQuery,
  cartCount,
  wishCount,
  onCart,
  onCategory,
  store,
}: Props) {
  const [open, setOpen] = useState(false)
  const d = store.distance(store.store)
  return (
    <header className="header">
      <div className="container header-top">
        <button
          className="icon-btn menu-btn"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
        <a href="#/" className="logo" aria-label="MR Mart home">
          <img className="logo-img" src="/logo.png" alt="MR Mart" width={44} height={44} />
        </a>
        <div className="loc">
          <MapPin size={18} aria-hidden />
          <button onClick={() => store.setPromptOpen(true)} aria-label="Change store">
            <span className="loc-time">
              <Clock size={12} aria-hidden /> Delivery in 30 min
              {d !== null && `, ${d.toFixed(1)} km`}
            </span>
            <span className="name">{store.store.name}</span>
          </button>
        </div>
        <div className="search-wrap">
          <SearchBar value={query} onChange={onQuery} />
        </div>
        <div className="actions">
          <button className="act hide-sm" aria-label="Log in">
            <User size={20} />
            <span>Log in</span>
          </button>
          <button className="act" aria-label={`Wishlist, ${wishCount} items`}>
            <Heart size={20} />
            {wishCount > 0 && <b className="dot">{wishCount}</b>}
          </button>
          <button
            className="cart-btn"
            onClick={onCart}
            aria-label={`Open cart, ${cartCount} items`}
          >
            <ShoppingCart size={20} />
            <span className="hide-sm">Cart</span>
            <b className="count">{cartCount}</b>
          </button>
        </div>
      </div>
      <nav className={`navbar ${open ? 'open' : ''}`} aria-label="Main">
        <div className="container nav-inner" onClick={() => setOpen(false)}>
          <a href="#/">Home</a>
          <a href="#/shop" onClick={() => onCategory('all')}>
            All products
          </a>
          <a href="#/stores">Stores</a>
          {CATEGORIES.map((c) => (
            <a key={c.id} href="#/shop" onClick={() => onCategory(c.id)}>
              {c.name}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}
