import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, Leaf, Menu, X, UserRound, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
export default function Layout({ children }) {
  const [open,setOpen]=useState(false); const {items}=useCart(); const {user,logout}=useAuth(); const nav=useNavigate();
  const links=[['Home','/'],['Shop','/shop'],['About','/about'],['Delivery info','/delivery']];
  return <><header className="topbar"><div className="nav wrap">
    <Link to="/" className="brand"><span className="brand-icon"><Leaf size={21}/></span>green<span>plug</span></Link>
    <nav className={open?'navlinks show':'navlinks'}>{links.map(([t,p])=><NavLink onClick={()=>setOpen(false)} key={p} to={p}>{t}</NavLink>)}</nav>
    <div className="nav-actions"><Link className="icon-link" to="/cart" aria-label="Cart"><ShoppingBag/><b className="count">{items.reduce((s,x)=>s+x.qty,0)}</b></Link>{user?<button className="text-button" onClick={()=>{logout();nav('/')}}><LogOut size={17}/> Sign out</button>:<Link className="account-link" to="/login"><UserRound size={17}/> Account</Link>}<button className="mobile-menu" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button></div>
  </div></header><main>{children}</main><footer className="footer"><div className="wrap footer-grid"><div><Link to="/" className="brand light"><span className="brand-icon"><Leaf/></span>green<span>plug</span></Link><p>Thoughtful lifestyle goods, curated with care.</p></div><div><b>Explore</b><Link to="/shop">Shop accessories</Link><Link to="/about">Our story</Link></div><div><b>Help</b><Link to="/delivery">Delivery information</Link><a href="mailto:hello@greenplug.example">Contact support</a></div></div><div className="wrap copyright">© {new Date().getFullYear()} GreenPlug. Demo storefront. All rights reserved.</div></footer></>;
}