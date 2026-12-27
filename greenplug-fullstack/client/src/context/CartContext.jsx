import { createContext, useContext, useMemo, useState } from 'react';
const CartContext = createContext(null);
export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const add = product => setItems(old => old.some(x => x.id === product.id) ? old.map(x => x.id === product.id ? {...x, qty:x.qty+1} : x) : [...old, {...product, qty:1}]);
  const change = (id, qty) => setItems(old => qty < 1 ? old.filter(x => x.id !== id) : old.map(x => x.id === id ? {...x, qty} : x));
  const clear = () => setItems([]);
  const total = useMemo(() => items.reduce((s, x) => s + Number(x.price) * x.qty, 0), [items]);
  return <CartContext.Provider value={{items, add, change, clear, total}}>{children}</CartContext.Provider>;
};
export const useCart = () => useContext(CartContext);