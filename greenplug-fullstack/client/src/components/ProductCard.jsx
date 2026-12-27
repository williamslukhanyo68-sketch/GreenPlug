import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import toast from 'react-hot-toast';
export default function ProductCard({ product }) {
 const {add}=useCart();
 return <article className="product-card"><Link to={`/products/${product.id}`} className="product-image"><img src={product.image_url || 'https://images.unsplash.com/photo-1603909223429-69bb7101f420?w=800'} alt={product.name}/><span className="tag">{product.category}</span></Link><div className="product-info"><Link to={`/products/${product.id}`}><h3>{product.name}</h3></Link><p>{product.description}</p><div className="product-bottom"><strong>R {Number(product.price).toFixed(2)}</strong><button className="round-btn" onClick={()=>{add(product);toast.success('Added to your bag')}} aria-label="Add to bag"><ShoppingBag size={18}/></button></div></div></article>;
}