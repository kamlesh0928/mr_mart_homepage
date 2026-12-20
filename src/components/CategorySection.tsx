import { CATEGORIES } from '../data'
import SmartImage from './SmartImage'
interface Props {
  active: string
  onSelect: (id: string) => void
}
export default function CategorySection({ active, onSelect }: Props) {
  return (
    <section className="container section" aria-labelledby="cat-h">
      <h2 id="cat-h">Shop by category</h2>
      <div className="cats">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            className={`cat ${active === c.id ? 'on' : ''}`}
            onClick={() => {
              onSelect(active === c.id ? 'all' : c.id)
              document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })
            }}
            aria-pressed={active === c.id}
          >
            <SmartImage
              id={c.img}
              alt=""
              w={160}
              h={160}
              emoji={c.emoji}
              tint={c.tint}
              sizes="100px"
            />
            <span>{c.name}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
