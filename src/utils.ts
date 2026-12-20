export const inr = (n: number) => '₹' + n.toLocaleString('en-IN')
export const off = (price: number, mrp: number) => Math.round(((mrp - price) / mrp) * 100)
const U = 'https://images.unsplash.com/'
export const srcFor = (id: string, w: number) =>
  `${U}${id}?auto=format&fm=webp&fit=crop&q=70&w=${w}&h=${w}`
export const srcSet = (id: string) =>
  [200, 400, 800].map((w) => `${srcFor(id, w)} ${w}w`).join(', ')
