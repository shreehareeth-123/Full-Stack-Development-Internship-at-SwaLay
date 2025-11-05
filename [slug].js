
import { readProducts } from '../../../../lib/products';

export default function handler(req, res){
  const { slug } = req.query;
  const products = readProducts();
  const product = products.find(p => p.slug === slug);
  if(!product) return res.status(404).json({error:'Not found'});
  return res.status(200).json(product);
}
