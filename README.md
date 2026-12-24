# NextGen Watcher

Premium dark cyber-noir trading education and multi-asset portal for **NextGen Watcher**, built with **React 19, Vite, Tailwind CSS v4, TypeScript, and Lucide Icons**.

## Features
- **Brand Identity & Custom Logo:** Custom **NextGen Watcher** logo (`public/nextgen-watcher-logo.jpg`) integrated into the navbar, favicon, hero card, and footer.
- **Dedicated For Trading Window (`?view=traders`):** Opens in a new window showing step-by-step Weltrade onboarding, all 6 tradable market categories (**Forex Pairs, Commodities, Derived Indices, Stocks, Stock Indices, Crypto**), **Beginner Trading Materials (PDF)** download section, and the official Weltrade registration link (`https://track.gowt.me/visit/?bta=81373&brand=weltrade`).
- **Interactive Setup Blueprint & Execution Archive:** Inspect structured `BUY LIMIT` / `SELL LIMIT` plans and filterable trade performance cards.
- **Contact Form & Mail Backend (`/api/contact`):** Full-stack message form sending directly to `official.market.watcher@gmail.com` via `server/index.mjs` (Express + Nodemailer) locally/on Node servers, and `api/contact.js` for Vercel serverless deployments.

## Local Development (Frontend + Backend)
```bash
npm install
cp .env.example .env
# Add your Gmail App Password (GMAIL_APP_PASSWORD) or RESEND_API_KEY in .env
npm run dev
```

- Frontend runs on `http://127.0.0.1:5173`
- Backend API runs on `http://127.0.0.1:3001` (proxied at `/api/*`)

## Production Build & Node Start
```bash
npm run build
npm start
```
