
import { readProducts, writeProducts } from '../../../lib/products';
const ADMIN_KEY = process.env.ADMIN_SECRET_KEY || 'changeme';

export default function handler(req, res){
  const { id } = req.query;
  const products = readProducts();
  const index = products.findIndex(p => p.id === id);
  if(req.method === 'GET'){
    const product = products.find(p => p.id === id);
    if(!product) return res.status(404).json({error:'Not found'});
    return res.status(200).json(product);
  }
  if(req.method === 'PUT'){
    const key = req.headers['x-admin-key'] || req.query.key;
    if(key !== ADMIN_KEY){
      return res.status(401).json({error:'Unauthorized'});
    }
    if(index === -1) return res.status(404).json({error:'Not found'});
    const updated = {...products[index], ...req.body, lastUpdated: new Date().toISOString()};
    products[index] = updated;
    writeProducts(products);
    return res.status(200).json(updated);
  }
  res.setHeader('Allow', ['GET','PUT']);
  res.status(405).end('Method Not Allowed');
}
