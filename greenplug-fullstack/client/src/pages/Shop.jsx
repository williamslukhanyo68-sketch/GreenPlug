import { useEffect,useMemo,useState } from 'react';
import { Search } from 'lucide-react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
export default function Shop(){
 const [products,setProducts]=useState([]),[query,setQuery]=useState(''),[category,setCategory]=useState('All');
 useEffect(()=>{api.get('/products').then(r=>setProducts(r.data.products)).catch(()=>{});},[]);
 const categories=['All',...new Set(products.map(p=>p.category))];
 const filtered=useMemo(()=>products.filter(p=>(category==='All'||p.category===category)&&`${p.name} ${p.description}`.toLowerCase().includes(query.toLowerCase())),[products,category,query]);
 return <section className="section wrap shop-page"><span className="eyebrow">THE GREENPLUG STORE</span><h1>Shop the collection</h1><p className="muted">Explore our current range of lawful lifestyle accessories and gadgets.</p><div className="shop-tools"><label className="searchbox"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products…"/></label><div className="filters">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'filter active':'filter'}>{c}</button>)}</div></div><div className="product-grid">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>{!filtered.length&&<div className="empty"><h3>No products found</h3><p>Try another search or category.</p></div>}</section>;
}