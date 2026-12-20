import { useCallback, useState } from 'react'
import Header from './components/Header'
import HeroSection from './components/HeroSection'
import CategorySection from './components/CategorySection'
import Promotions from './components/PromotionalBanner'
import ProductGrid from './components/ProductGrid'
import Catalog from './components/Catalog'
import CartDrawer from './components/CartDrawer'
import LocationPrompt from './components/LocationPrompt'
import StoresPage from './pages/StoresPage'
import { BenefitsSection, Testimonials, Newsletter, Footer } from './components/Sections'
import { PRODUCTS } from './data'
import { useCart } from './hooks'
import { go, useRoute } from './router'
import { useStore } from './useStore'
import type { Product, SortKey } from './types'

export default function App() {
  const route = useRoute()
  const cart = useCart()
  const store = useStore()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState<SortKey>('popular')
  const [wish, setWish] = useState<Set<string>>(new Set())
  const [cartOpen, setCartOpen] = useState(false)
  const closeCart = useCallback(() => setCartOpen(false), [])
  const toggleWish = useCallback(
    (id: string) =>
      setWish((s) => {
        const n = new Set(s)
        if (n.has(id)) n.delete(id)
        else n.add(id)
        return n
      }),
    [],
  )
  const search = (v: string) => {
    setQuery(v)
    if (v.trim()) go('shop')
  }
  const pick = (id: string) => {
    setCategory(id)
    setQuery('')
    go('shop')
  }
  const reset = () => {
    setQuery('')
    setCategory('all')
    setSort('popular')
  }
  const applyCoupon = () => {
    cart.setCoupon(true)
    setCartOpen(true)
  }
  const grid = (list: Product[]) => (
    <ProductGrid
      products={list}
      cart={cart.items}
      wish={wish}
      onAdd={cart.add}
      onChange={cart.change}
      onWish={toggleWish}
    />
  )
  const by = (tag: Product['tag']) => PRODUCTS.filter((p) => p.tag === tag)

  return (
    <>
      <Header
        query={query}
        onQuery={search}
        cartCount={cart.count}
        wishCount={wish.size}
        onCart={() => setCartOpen(true)}
        onCategory={pick}
        store={store}
      />
      <main>
        {route === 'home' && (
          <>
            <HeroSection onApply={applyCoupon} storeName={store.store.name} />
            <CategorySection active={category} onSelect={pick} />
            <Promotions
              onCoupon={applyCoupon}
              onDeals={() => {
                reset()
                setSort('discount')
                go('shop')
              }}
              onCategory={pick}
            />
            <section className="container section" aria-labelledby="best-h">
              <div className="sec-head">
                <h2 id="best-h">Best sellers</h2>
                <a className="link" href="#/shop" onClick={reset}>
                  View all products
                </a>
              </div>
              {grid(by('best'))}
            </section>
            <section className="container section" aria-labelledby="new-h">
              <h2 id="new-h">Fresh arrivals</h2>
              {grid(by('new'))}
            </section>
            <section className="container section" aria-labelledby="day-h">
              <h2 id="day-h">Daily essentials</h2>
              {grid(by('daily'))}
            </section>
            <BenefitsSection />
            <Testimonials />
            <Newsletter />
          </>
        )}
        {route === 'shop' && (
          <Catalog
            query={query}
            category={category}
            sort={sort}
            onCategory={setCategory}
            onSort={setSort}
            onReset={reset}
            cart={cart.items}
            wish={wish}
            onAdd={cart.add}
            onChange={cart.change}
            onWish={toggleWish}
          />
        )}
        {route === 'stores' && <StoresPage ctx={store} />}
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        onClose={closeCart}
        items={cart.items}
        coupon={cart.coupon}
        onCoupon={cart.setCoupon}
        subtotal={cart.subtotal}
        discount={cart.discount}
        delivery={cart.delivery}
        total={cart.total}
        onChange={cart.change}
        onRemove={cart.remove}
        onCheckout={cart.clear}
      />
      <LocationPrompt ctx={store} />
    </>
  )
}
