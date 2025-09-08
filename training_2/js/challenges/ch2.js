// Challenge 2: filter + reduce – Total Price of Electronics
// 📥 Input:
// const items = [
//   { name: "Laptop", price: 1200, category: "electronics" },
//   { name: "Book", price: 30, category: "literature" },
//   { name: "Phone", price: 800, category: "electronics" }
// ];
// 🎯 Task:
// Use filter() to get electronics, then reduce() to sum their prices.
// ✅ Expected Output:
// 2000
// 💡 Observation:
// Combining filter() and reduce() helps extract and summarize data in a declarative pipeline

const items = [
      { name: "Laptop", price: 1200, category: "electronics" },
      { name: "Book", price: 30, category: "literature" },
      { name: "Phone", price: 800, category: "electronics" },
    ];

    const filtered=items.filter(x=>x.category==="electronics");
   //const res=filtered.reduce((a,b)=>a.price+b.price)-> works only when filtered has two items
    const res=filtered.reduce((sum,a)=>sum+a.price,0)
    console.log(res);
    