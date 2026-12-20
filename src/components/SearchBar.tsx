import { Search, X } from 'lucide-react'
interface Props {
  value: string
  onChange: (v: string) => void
}
export default function SearchBar({ value, onChange }: Props) {
  return (
    <form
      className="search"
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        window.location.hash = '#/shop'
      }}
    >
      <Search size={18} aria-hidden />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search for atta, milk, apples..."
        aria-label="Search products"
      />
      {value && (
        <button
          type="button"
          className="icon-btn"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </form>
  )
}
