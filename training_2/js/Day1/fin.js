// Find the first product with price > 100.
const products = [
  { name: 'Pen', price: 20 },
  { name: 'Mouse', price: 150 }
];
const found=products.find(x=>x.price>100)
console.log(found.name);

