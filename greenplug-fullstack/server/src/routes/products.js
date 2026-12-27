import {Router} from 'express';import pool from '../db/pool.js';
const router=Router();
router.get('/',async(req,res)=>{const {rows}=await pool.query('SELECT id,name,category,description,price,stock,image_url FROM products WHERE checkout_enabled=true AND is_regulated=false ORDER BY id DESC');res.json({products:rows})});
router.get('/:id',async(req,res)=>{const {rows}=await pool.query('SELECT id,name,category,description,price,stock,image_url FROM products WHERE id=$1 AND checkout_enabled=true AND is_regulated=false',[req.params.id]);if(!rows.length)return res.status(404).json({error:'Product not found'});res.json({product:rows[0]})});
export default router;