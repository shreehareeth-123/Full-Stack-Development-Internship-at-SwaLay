
export async function getServerSideProps(){
  const res = await fetch('http://localhost:3000/api/products');
  const products = await res.json();
  const total = products.length;
  const lowStock = products.filter(p=>p.inventory < 10).length;
  return { props: { stats: { total, lowStock } } };
}

export default function Dashboard({ stats }){
  return (
    <div className="container">
      <h1>Inventory Dashboard (SSR)</h1>
      <p>Total products: {stats.total}</p>
      <p>Low stock items (&lt;10): {stats.lowStock}</p>
    </div>
  );
}
