
const fs = require('fs');
const path = require('path');
const dataPath = path.join(process.cwd(), 'data', 'products.json');

function readProducts(){
  const raw = fs.readFileSync(dataPath, 'utf-8');
  return JSON.parse(raw);
}

function writeProducts(products){
  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2));
}

module.exports = { readProducts, writeProducts };
