// 🔸 Exercise Set 3: reduce() (20 mins)
// Problem:
// Calculate total price from cart items.
// const cart = [
//   { name: 'Pen', price: 20 },
//   { name: 'Notebook', price: 50 }
// ];
// // Your code here
// ✅ Variation: Count total characters in an array of strings.

const cart = [
  { name: 'Pen', price: 20 },
  { name: 'Notebook', price: 50 }
];

const total=cart.reduce((sum,a)=>sum+a.price,0)
console.log("total price: "+total);

const arr =["banana","Mango"] 
const count=arr.reduce((sum,a)=>sum+a.length,0)
console.log(count);
