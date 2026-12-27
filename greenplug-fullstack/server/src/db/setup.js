import pool from './pool.js';
const sql = `
CREATE TABLE IF NOT EXISTS users (
 id SERIAL PRIMARY KEY, name VARCHAR(120) NOT NULL, email VARCHAR(180) UNIQUE NOT NULL,
 password_hash TEXT NOT NULL, role VARCHAR(20) NOT NULL DEFAULT 'customer',
 age_confirmed BOOLEAN NOT NULL DEFAULT FALSE, created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS products (
 id SERIAL PRIMARY KEY, name VARCHAR(180) NOT NULL, category VARCHAR(80) NOT NULL,
 description TEXT NOT NULL, price NUMERIC(10,2) NOT NULL CHECK(price >= 0),
 stock INTEGER NOT NULL DEFAULT 0 CHECK(stock >= 0), image_url TEXT,
 is_regulated BOOLEAN NOT NULL DEFAULT FALSE, checkout_enabled BOOLEAN NOT NULL DEFAULT TRUE,
 created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS orders (
 id SERIAL PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id),
 total NUMERIC(10,2) NOT NULL, status VARCHAR(40) NOT NULL DEFAULT 'pending_review',
 created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS order_items (
 id SERIAL PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
 product_id INTEGER NOT NULL REFERENCES products(id), quantity INTEGER NOT NULL CHECK(quantity > 0),
 unit_price NUMERIC(10,2) NOT NULL
);
CREATE TABLE IF NOT EXISTS delivery_requests (
 id SERIAL PRIMARY KEY, order_id INTEGER NOT NULL REFERENCES orders(id),
 user_id INTEGER NOT NULL REFERENCES users(id), address TEXT NOT NULL,
 preferred_date DATE, instructions TEXT, status VARCHAR(40) NOT NULL DEFAULT 'request_received',
 created_at TIMESTAMPTZ DEFAULT NOW()
);
`;
await pool.query(sql); console.log('Database schema ready.'); await pool.end();