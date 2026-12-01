# FreshCart

An e-commerce front end built with React and the Route Academy FreshCart API
(`https://ecommerce.routemisr.com/api/v1`).

## Features

- Auth: login, register, forgot password (email → code → new password), change password
- Home page with hero, categories strip and featured products
- Listing and details: products (paginated), brands, categories (with subcategories)
- Cart: display, add, update quantity, remove, clear
- Wishlist: display, add, remove
- Checkout with cash on delivery or online payment
- Orders page
- Protected routes, toast notifications, responsive layout

## Stack

Vite, React, React Router, TanStack Query, Axios, Tailwind CSS v4, react-hot-toast, react-icons

## Run

```bash
npm install
npm run dev
```

Build for production with `npm run build`.

## Structure

```
src/
  api/        axios client and every endpoint
  context/    AuthContext (token + decoded user)
  hooks/      cart and wishlist hooks (React Query)
  components/ Navbar, Footer, ProductCard, shared UI
  pages/      one file per route
```

## Deploying to Vercel

Add a `vercel.json` with a rewrite to `index.html` (already included) so client-side routes work on refresh.
