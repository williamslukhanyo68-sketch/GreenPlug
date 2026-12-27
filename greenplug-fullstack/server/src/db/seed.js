import bcrypt from 'bcryptjs';
import pool from './pool.js';
const hash = await bcrypt.hash('ChangeMe123!', 12);
await pool.query(`INSERT INTO users(name,email,password_hash,role,age_confirmed) VALUES($1,$2,$3,'admin',true) ON CONFLICT(email) DO NOTHING`,['GreenPlug Admin','admin@greenplug.local',hash]);
const products = [
 ['Minimal Storage Jar','Storage','A compact, reusable storage jar with a clean minimal finish.',129.00,25,'https://images.unsplash.com/photo-1603909223429-69bb7101f420?w=900'],
 ['Everyday Grinder','Gadgets','A durable, easy-to-clean everyday accessory.',249.00,18,'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=900'],
 ['Pocket Carry Case','Accessories','A practical carry case designed for everyday organisation.',189.00,30,'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=900'],
 ['Desk Accessory Set','Accessories','A considered set of useful lifestyle accessories.',319.00,12,'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=900']
];
for(const p of products) await pool.query(`INSERT INTO products(name,category,description,price,stock,image_url,is_regulated,checkout_enabled) SELECT $1,$2,$3,$4,$5,$6,false,true WHERE NOT EXISTS(SELECT 1 FROM products WHERE name=$1)`,p);
console.log('Demo data seeded.'); await pool.end();