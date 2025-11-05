
import { useState, useEffect } from 'react';

export default function Admin(){
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name:'', slug:'', description:'', price:0, category:'', inventory:0 });

  async function load(){
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  }

  useEffect(()=>{ load() }, []);

  async function handleAdd(e){
    e.preventDefault();
    const key = prompt('Enter admin key (for demo use changeme)') || '';
    const res = await fetch('/api/products', { method:'POST', headers:{'Content-Type':'application/json','x-admin-key':key}, body: JSON.stringify(form)});
    if(res.ok){
      alert('Created');
      setForm({ name:'', slug:'', description:'', price:0, category:'', inventory:0 });
      load();
    } else {
      const err = await res.json();
      alert('Error: '+err.error);
    }
  }

  return (
    <div className="container">
      <h1>Admin Panel (CSR)</h1>
      <form onSubmit={handleAdd} className="card">
        <h3>Add Product</h3>
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} /><br/>
        <input placeholder="Slug" value={form.slug} onChange={e=>setForm({...form, slug:e.target.value})} /><br/>
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} /><br/>
        <input type="number" placeholder="Price" value={form.price} onChange={e=>setForm({...form, price: Number(e.target.value)})} /><br/>
        <input placeholder="Category" value={form.category} onChange={e=>setForm({...form, category:e.target.value})} /><br/>
        <input type="number" placeholder="Inventory" value={form.inventory} onChange={e=>setForm({...form, inventory: Number(e.target.value)})} /><br/>
        <button type="submit">Add</button>
      </form>

      <h2>Existing Products</h2>
      {products.map(p=>(
        <div key={p.id} className="card">
          <strong>{p.name}</strong> - {p.slug}<br/>
          Price: ₹{p.price} | Inventory: {p.inventory}
        </div>
      ))}
    </div>
  );
}
