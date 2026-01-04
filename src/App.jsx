import { useState, useMemo } from "react";
import { products as productData } from "./data";
import ProductList from "./components/ProductList";
import Filters from "./components/Filters";
import Cart from "./components/Cart";
import "./App.css";

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [cart, setCart] = useState([]);

  const filteredProducts = useMemo(() => {
    let list = [...productData];
    if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
    if (category) list = list.filter(p => p.category === category);
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [search, category, sort]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        if (existing.qty < product.stock) {
          return prev.map(i =>
            i.id === product.id ? { ...i, qty: i.qty + 1 } : i
          );
        }
        return prev;
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));

  const updateQty = (id, qty) => setCart(prev => prev.map(item =>
    item.id === id ? { ...item, qty } : item
  ));

  const clearFilters = () => { setCategory(""); setSearch(""); setSort(""); };

  return (
    <div className="container">
      <header className="header">
        <h1>Mini E-Commerce</h1>
        <Filters search={search} setSearch={setSearch}
          category={category} setCategory={setCategory}
          sort={sort} setSort={setSort}
          clearFilters={clearFilters} />
      </header>

      <div className="layout">
        <main className="main">
          <ProductList products={filteredProducts} addToCart={addToCart} />
        </main>

        <aside className="sidebar">
          <Cart cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} />
        </aside>
      </div>
    </div>
  );
}