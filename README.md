# ZÉLIA — Luxury Jewelry Landing Page

A single-page fine jewelry storefront, built from the Dribbble concept
[“Luxury Jewelry E-commerce Website Design”](https://dribbble.com/shots/27933103-Luxury-Jewelry-E-commerce-Website-Design)
by Topnotch Studio.

## Stack

- Vite 8 + React 19
- Tailwind CSS v4 (`@tailwindcss/vite`)
- No UI kit, no animation library

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview
```

## Design tokens

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#050403` | page background |
| `ink-2` | `#0a0807` | banded sections |
| `ink-3` | `#12100d` | image wells |
| `gold` | `#b8955b` | hairline accents, markers |
| `gold-2` | `#d8b878` | hover, italic accents |
| `cream` | `#e6e3dc` | primary text |
| `muted` | `#9a9083` | secondary text |
| `line` | `#26221c` | dividers |

Type: **Playfair Display** (display), **Cormorant Garamond** italic (accents),
**Be Vietnam Pro** (interface). All three ship a Google Fonts `vietnamese`
subset, so diacritics never fall back to a system font. (Bodoni Moda and Jost
were the first choices but have no Vietnamese subset.)

## Structure

```
index.html
public/
  favicon.svg
  images/            # 19 local photos, resized to 1400px
src/
  App.jsx            # page composition, skip link, bag toast
  index.css          # theme tokens, base + component classes
  lib/
    cart.jsx         # bag state, quantities, localStorage, drawer open/close
    data.js          # catalog, page copy, tax/shipping, money()
  admin/
    adminStore.js    # demo localStorage: products, orders, subscribers, session
    AdminApp.jsx     # /admin shell: login gate + section switch
    AdminLogin.jsx   # demo password form (123456)
    AdminLayout.jsx  # sidebar, topbar, sign out
    AdminDashboard.jsx
    AdminProducts.jsx # add/edit/delete/hide products, restore defaults
    AdminCategories.jsx # category CRUD; rename follows through to products
    AdminOrders.jsx  # demo orders created from the bag
  components/
    Header.jsx       # fixed header, mobile drawer, bag trigger
    CartDrawer.jsx   # slide-in bag: quantities, VAT, shipping, total, checkout
    Categories.jsx   # category grid, selects a filter and scrolls to the collection
    Hero.jsx
    Statement.jsx
    Collection.jsx   # oval feature carousel + product grid
    BestSellers.jsx
    Craft.jsx
    Stories.jsx      # review carousel
    Newsletter.jsx   # validated subscribe form
    Footer.jsx
    ProductCard.jsx
    Reveal.jsx       # IntersectionObserver fade/rise
    Icon.jsx         # one 24px icon set, 1.4 stroke
```

## Notes

- Images are local Pexels photos (free license), picked for dark backgrounds
  and warm gold tones. Replace the files in `public/images/` with brand
  photography using the same filenames.
- Copy is Vietnamese (`lang="vi"`), written for the original concept's tone.
- Prices are numbers in `data.js` and rendered through `money()`, so the cart
  can total them and the Vietnamese thousands dot stays consistent.
- Checkout shows an estimated Belgium VAT (`TAX_RATE`, default 21%) and flat
  shipping (`SHIPPING_FEE`, waived at `FREE_SHIPPING`). The total is
  `subtotal + VAT + shipping`.
- The bag persists in `localStorage` (`zelia.cart.v1`) and opens as a right-hand
  dialog with a focus trap, `Escape` to close, and focus returned to the
  trigger. Completing checkout creates a demo order and opens a confirmation
  in the drawer.
- Admin panel lives at `/admin` (password `123456`, session kept in
  `sessionStorage`). It reads and writes `localStorage`: products
  (`zelia.admin.products.v1`, merged into the landing page), orders
  (`zelia.admin.orders.v1`) and newsletter subscribers
  (`zelia.admin.subscribers.v1`). Everything is client-side demo data — no real
  auth, no server, no payment. On a static host, configure an SPA rewrite so
  `/admin` serves `index.html`.
- Categories are stored separately (`zelia.admin.categories.v1`) and seeded from
  `baseCategories`. The landing grid and collection chips filter products by
  category name; renaming a category updates matching products, and deletion is
  blocked while any product still uses it.
- Motion respects `prefers-reduced-motion`.
- Bag / newsletter / carousels / admin are client-side only; wire them to a
  real commerce backend before launch.
