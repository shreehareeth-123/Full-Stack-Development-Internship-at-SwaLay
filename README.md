# Next.js E-Commerce Assignment - Starter Code

Author: Shree Hareeth S K
GitHub: https://github.com/shreehareeth-123
Date: November 05, 2025

## Running locally

1. Install dependencies
```
npm install
```

2. Create `.env.local` from `.env.example` and set ADMIN_SECRET_KEY (default 'changeme').

3. Run dev server
```
npm run dev
```

Open http://localhost:3000

## What is included
- SSG home page (`/`) implemented with `getStaticProps`
- ISR product pages (`/products/[slug]`) with `getStaticPaths` + `revalidate:60`
- SSR dashboard (`/dashboard`) with `getServerSideProps`
- CSR admin panel (`/admin`) that POSTs to API
- Simple JSON-based backend at `/api/products` and `/api/products/[id]`
- Sample data in `data/products.json`

## Notes
- The API uses a simple header `x-admin-key` or query `key` to protect POST/PUT operations.
- For production use, replace JSON storage with a real DB like MongoDB.
