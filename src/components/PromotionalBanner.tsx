interface Promo {
  title: string
  text: string
  cta: string
  tone: string
  onClick: () => void
}
export function PromotionalBanner({ title, text, cta, tone, onClick }: Promo) {
  return (
    <div className={`promo ${tone}`}>
      <h3>{title}</h3>
      <p>{text}</p>
      <button className="btn btn-light" onClick={onClick}>
        {cta}
      </button>
    </div>
  )
}
interface Props {
  onCoupon: () => void
  onDeals: () => void
  onCategory: (id: string) => void
}
export default function Promotions({ onCoupon, onDeals, onCategory }: Props) {
  return (
    <section className="container section promos" aria-label="Offers">
      <PromotionalBanner
        tone="p1"
        title="Flat 20% off your first order"
        text="Code FRESH20, up to ₹150 off."
        cta="Apply offer"
        onClick={onCoupon}
      />
      <PromotionalBanner
        tone="p2"
        title="Weekly grocery deals"
        text="Biggest savings this week, sorted for you."
        cta="See deals"
        onClick={onDeals}
      />
      <PromotionalBanner
        tone="p3"
        title="Winter fruit fair"
        text="Oranges, apples and strawberries in season."
        cta="Shop fruit"
        onClick={() => onCategory('fruits-veg')}
      />
      <PromotionalBanner
        tone="p4"
        title="Dairy and breakfast picks"
        text="Milk, butter, paneer and eggs, delivered cold."
        cta="Shop dairy"
        onClick={() => onCategory('dairy')}
      />
    </section>
  )
}
