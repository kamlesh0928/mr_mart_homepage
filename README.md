# MR Mart Homepage

A frontend-only grocery homepage built with React, TypeScript, Vite and lucide-react. All data lives in local state. There is no backend or payment.

## Run locally

Requires Node.js 18 or newer.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build into dist/
npm run format   # Prettier
npm run preview  # serve the production build
```

## Features

Store locator with browser geolocation (nearest store is picked after you allow location), hash-routed Home, All products and Stores pages, search, category filters, sorting, add to cart, quantity steppers, remove, live cart count and subtotal, coupon code FRESH20, delivery fee rule, empty and no-results states, wishlist, newsletter email validation, responsive mobile menu.

## Structure

- `src/data.ts` product and category data, `src/types.ts` interfaces, `src/hooks.ts` cart logic
- `src/components/` UI components (Header, SearchBar, HeroSection, CategorySection, PromotionalBanner, ProductCard, ProductGrid, CartDrawer, Sections)

## Images

Photos load from Unsplash as responsive WebP (200, 400 and 800 px) with fixed width and height, lazy loading, and a high priority hero. If an image fails or has no photo, a colored emoji tile is shown, so nothing appears broken. To use your own photos, change the Unsplash IDs in `src/data.ts` or put files in `public/` and edit `srcFor` in `src/utils.ts`.
