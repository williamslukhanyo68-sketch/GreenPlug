# GreenPlug — React + Express + PostgreSQL

A full-stack e-commerce starter for lawful cannabis-lifestyle merchandise. The demo catalog contains non-regulated accessories only. Regulated cannabis, THC/CBD products, and their checkout/delivery flows are intentionally disabled until the operator has verified legal authorisation for the relevant jurisdiction and product.

## Requirements
- Node.js 20+
- PostgreSQL 15+

## Setup
1. Create a PostgreSQL database, e.g. `greenplug`.
2. Copy `server/.env.example` to `server/.env` and configure `DATABASE_URL` and `JWT_SECRET`.
3. Install dependencies:
   ```bash
   npm install
   npm --prefix client install
   npm --prefix server install
   ```
4. Create schema and seed demo data:
   ```bash
   npm --prefix server run db:setup
   npm --prefix server run db:seed
   ```
5. Start both apps from the root:
   ```bash
   npm run dev
   ```
6. Frontend: http://localhost:5173
   API: http://localhost:4000/api

## Demo admin
Seed creates `admin@greenplug.local` / `ChangeMe123!`. Change this immediately and never use demo credentials in production.

## Production checklist
- Replace demo credentials and rotate JWT secret.
- Use HTTPS, secure cookies or short-lived access tokens with refresh-token rotation.
- Add a verified age/identity provider where legally required.
- Obtain jurisdiction-specific legal advice before enabling regulated product sales, advertising, payment or delivery.
- Keep regulated product eligibility disabled unless the operator has verified legal authorisation. Server-side checks are mandatory; hiding UI controls is not enough.
- Add rate limiting, CSRF protections if cookie auth is used, audit logging, backups, monitoring, email verification and password reset.
- Configure payment provider only after written confirmation that the provider permits the business model.
- Review POPIA, consumer-protection, tax, privacy and retention obligations.

## API overview
- `GET /api/health`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` (authenticated)
- `POST /api/orders` (authenticated; only eligible products)
- `GET /api/orders/mine` (authenticated)
- `POST /api/delivery-requests` (authenticated; eligible order required)
- `GET /api/admin/summary` (admin)
- `GET /api/admin/orders` (admin)
- `PATCH /api/admin/orders/:id/status` (admin)

This is a development foundation, not a legally reviewed production commerce system.
