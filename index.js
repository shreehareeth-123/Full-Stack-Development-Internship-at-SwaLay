
import Link from 'next/link';
export async function getStaticProps(){
  const res = await fetch('http://localhost:3000/api/products');
  const products = await res.json();
  return { props:{ products }, revalidate: false };
}

export default function Home({ products }){
  return (
    <div className="container">
      <h1>Product Catalog (SSG)</h1>
      {products.map(p=>(
        <div key={p.id} className="card">
          <h2><Link href={'/products/'+p.slug}>{p.name}</Link></h2>
          <p>{p.description}</p>
          <p>Price: ₹{p.price}</p>
          <p>Inventory: {p.inventory}</p>
        </div>
      ))}
    </div>
  )
}
