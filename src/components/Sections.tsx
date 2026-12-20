import { FormEvent, useState } from 'react'
import { ShieldCheck, Sprout, Tag, Truck, MousePointerClick, Mail, Star } from 'lucide-react'
export function BenefitsSection() {
  const items = [
    [Sprout, 'Fresh quality', 'Produce is checked every morning before it ships.'],
    [Tag, 'Honest pricing', 'MRP and our price shown side by side. No hidden fees.'],
    [MousePointerClick, 'Easy ordering', 'Search, add and reorder in a few taps.'],
    [Truck, 'On time delivery', 'Most orders arrive within 30 minutes.'],
    [ShieldCheck, 'Easy returns', 'Not happy with an item? We will replace it.'],
  ] as const
  return (
    <section className="container section" aria-labelledby="why-h">
      <h2 id="why-h">Why shop at MR Mart</h2>
      <div className="benefits">
        {items.map(([I, t, d]) => (
          <div key={t}>
            <I size={22} />
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
const REVIEWS = [
  {
    n: 'Sneha Kulkarni',
    c: 'Vashi',
    r: 5,
    t: 'Vegetables were fresh and the milk came cold. Delivery took about 35 minutes.',
  },
  {
    n: 'Rahul Deshmukh',
    c: 'Dadar',
    r: 4,
    t: 'Prices match the shop near my house. The app is simple, my parents use it too.',
  },
  {
    n: 'Farida Shaikh',
    c: 'Bandra',
    r: 4,
    t: 'One item was missing once, support sorted it the same evening. Good service.',
  },
]
export function Testimonials() {
  return (
    <section className="container section" aria-labelledby="rev-h">
      <h2 id="rev-h">What customers say</h2>
      <div className="reviews">
        {REVIEWS.map((r) => (
          <figure key={r.n}>
            <div className="stars" aria-label={`${r.r} out of 5`}>
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={14} fill={i < r.r ? 'currentColor' : 'none'} />
              ))}
            </div>
            <blockquote>{r.t}</blockquote>
            <figcaption>
              <b>{r.n}</b>, {r.c}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
export function Newsletter() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setMsg({ ok: true, t: 'You are subscribed. Look out for our weekly offers.' })
      setEmail('')
    } else setMsg({ ok: false, t: 'Enter a valid email address, like name@example.com.' })
  }
  return (
    <section className="container section">
      <div className="news">
        <div>
          <h2>Get weekly offers in your inbox</h2>
          <p>New deals every Friday. No spam, unsubscribe anytime.</p>
        </div>
        <form onSubmit={submit} noValidate>
          <div className="news-row">
            <Mail size={18} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              aria-label="Email address"
              aria-invalid={msg?.ok === false}
            />
            <button className="btn btn-primary">Subscribe</button>
          </div>
          {msg && (
            <p role="status" className={msg.ok ? 'ok' : 'err'}>
              {msg.t}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
export function Footer() {
  const col = (t: string, l: [string, string][]) => (
    <div>
      <h4>{t}</h4>
      {l.map(([x, h]) => (
        <a key={x} href={h}>
          {x}
        </a>
      ))}
    </div>
  )
  return (
    <footer className="footer">
      <div className="container foot-grid">
        <div>
          <a href="#/" className="logo light">
            <img
              className="logo-img sm"
              src="/logo.png"
              alt="MR Mart"
              width={40}
              height={40}
              loading="lazy"
            />
          </a>
          <p>Fresh groceries and daily essentials, delivered to your door.</p>
        </div>
        {col('Shop', [
          ['All products', '#/shop'],
          ['Fresh arrivals', '#/'],
          ['Store locator', '#/stores'],
        ])}
        {col('Help', [
          ['Track order', '#/'],
          ['Returns', '#/'],
          ['Contact support', '#/'],
        ])}
        <div>
          <h4>Contact</h4>
          <span>support@mrmart.example</span>
          <span>+91 00000 00000</span>
          <span>Pune, Maharashtra</span>
          <div className="social">
            {['Instagram', 'Facebook', 'X', 'YouTube'].map((s) => (
              <a key={s} href="#/">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container foot-bar">
        <span>© 2026 MR Mart. All rights reserved.</span>
        <span>
          <a href="#/">Privacy policy</a> <a href="#/">Terms and conditions</a>
        </span>
      </div>
    </footer>
  )
}
