// Challenge 5: Add Item to Cart (immutably)
// 📥 Input:
// const cart = ["Apple", "Banana"];
// const newItem = "Mango";
// 🎯 Task:
// Add Mango to cart without mutating the original array.
// ✅ Expected Output:
// ["Apple", "Banana", "Mango"]
// 💡 Observation:
// Use spread operator: const newCart = [...cart, newItem];
const cart = ["Apple", "Banana"];
console.log([...cart,"Mango"]);
