// const inventory = [    { name: 'Laptop', qty: 4, price: 50000 },    { name: 'Mouse', qty: 10, price: 500 },    { name: 'Monitor', qty: 3, price: 15000 }  ];  Tasks:  
  
// Filter items with qty < 5
  
// Total inventory value
  
// List product names
  
// Check if any item costs <      ₹1000
  
// Sort by total value (qty ×      price)
const inventory = [    { name: 'Laptop', qty: 4, price: 50000 },    
    { name: 'Mouse', qty: 10, price: 500 },    
    { name: 'Monitor', qty: 3, price: 15000 }  ];  
const filter=inventory.filter(x=>x.qty<5)
console.log(filter);
const total=inventory.reduce((sum,a)=>sum+a.price,0);
console.log(total);

const list=-inventory.map(x=>x.name)

inventory.some(x=>x.price<1000)

inventory.sort((a,b)=>{
if(a.price!=b.price)
{
    return a.price-b.price
}
else{
    return a.quantity-b,quantiy
}})


