import SmartImage from './SmartImage'
import { Truck, BadgePercent } from 'lucide-react'
export default function HeroSection({
  onApply,
  storeName,
}: {
  onApply: () => void
  storeName: string
}) {
  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
        <span className="chip">
          <Truck size={14} /> Delivering from {storeName}
        </span>
        <h1>Everyday low prices, fresh to your door.</h1>
        <p>
          Fresh produce, daily staples and household basics at honest prices. MRP and our price,
          always side by side.
        </p>
        <div className="hero-cta">
          <a className="btn btn-primary" href="#/shop">
            Start shopping
          </a>
          <button className="btn btn-ghost" onClick={onApply}>
            <BadgePercent size={18} /> Get 20% off
          </button>
        </div>
        <small>
          Use code <b>FRESH20</b> on your first order. Up to ₹150 off.
        </small>
      </div>
      <div className="hero-img">
        <SmartImage
          id="photo-1542838132-92c53300491e"
          alt="Crates of fresh vegetables and fruit"
          w={640}
          h={520}
          emoji="🥕"
          tint="#e6f4d7"
          eager
          sizes="(max-width:900px) 100vw, 600px"
        />
      </div>
    </section>
  )
}
