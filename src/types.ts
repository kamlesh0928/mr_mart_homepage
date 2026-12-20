export type Tag = 'best' | 'new' | 'daily'
export interface Category {
  id: string
  name: string
  emoji: string
  tint: string
  img: string
}
export interface Product {
  id: string
  name: string
  qty: string
  price: number
  mrp: number
  rating: number
  category: string
  emoji: string
  tint: string
  tag: Tag
  img?: string
}
export interface CartItem {
  product: Product
  qty: number
}
export type SortKey = 'popular' | 'low' | 'high' | 'discount'
