# CLAUDE.md

## Project
SHOPIFY is a **frontend-only e-commerce demo / portfolio project**. It is not connected to the real Shopify platform and will stay a demo.
- Auth, payment and admin CRUD are simulated on purpose. Don't add a real backend, database or payment provider unless asked.
- All data comes from seed files in `data/` (products, categories, coupons, orders, users).
- Demo logins: `customer@shopify.demo` / `admin@shopify.demo`, with any password of 6+ characters.

## Stack
Next.js 15 (App Router) · React 19 · Redux Toolkit + RTK Query · Tailwind CSS 3 · React Hook Form + Zod 4 · Framer Motion · Recharts · lucide-react · sonner (toasts) · Vitest · Playwright

## Commands
```bash
npm run dev        # http://localhost:3000
npm run lint       # run this after making changes
npm test           # Vitest (tests/)
npm run test:e2e   # Playwright (e2e/)
npm run build
```
After a change, run **only `npm run lint`**. Don't run tests or the build unless asked; the user checks the result in the browser.

## Structure
- `app/(store)/`: storefront, account (`account/`) and admin (`admin/`) routes
- `app/(auth)/`: login, register and forgot-password
- `app/api/chat/route.js`: chatbot endpoint; forwards messages and product data to an n8n webhook (`N8N_CHAT_WEBHOOK_URL` in `.env.local`)
- `components/`: shared UI (`StoreLayout`, `ProductCard`, `ProductCatalog`, `AdminShell`, `AccountShell`, `Chatbot`, …)
- `features/<name>/<name>Slice.js`: Redux slices (cart, wishlist, auth, orders, notifications, ui)
- `services/api.js`: RTK Query `productsApi` using `fakeBaseQuery` over `data/products.js`
- `lib/store.js`: `makeStore()`; register new slices and APIs here
- `components/StoreProvider.jsx`: creates the store and saves `cart`, `wishlist`, `notifications` and `auth` to LocalStorage under `shopify:<key>`
- `hooks/redux.js`: `useAppDispatch` / `useAppSelector`; use these instead of importing from `react-redux`
- Import alias: `@/` → project root

## Conventions
- **JavaScript/JSX only. Never add TypeScript** (`.ts` or `.tsx` files, or `tsconfig.json`).
- Pages in `app/` are `.js`; components are `.jsx`.
- **Prefer Server Components.** Add `"use client"` only when a component needs state, effects, Redux or browser APIs.
- **Reuse and extend existing components** in `components/` before creating new ones.
- Style with Tailwind using the theme tokens in `tailwind.config.js`: `brand` (`DEFAULT`/`dark`/`soft`), `ink`, `muted`, `line`, `canvas`, `shadow-soft`. Avoid hard-coded hex colors.
- Forms use React Hook Form with a Zod schema (`@hookform/resolvers/zod`).
- Show user feedback with `sonner` toasts.
- Icons come from `lucide-react`.

## Workflow
- **Ask before big changes.** For changes across several files or to the architecture, propose a plan and wait for approval.
- **Keep `IMPLEMENTATION_STATUS.md` up to date.** When a feature is finished or a known limitation is fixed, move it from "Known demo limitations" to "Implemented".
- **Don't commit or push** unless the user asks.
- Never commit `.env.local`.
