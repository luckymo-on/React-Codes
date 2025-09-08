// Challenge 6: Update User Age (immutably)
// 📥 Input:
// const user = { name: "Alice", age: 25 };
// 🎯 Task:
// Create new user object with age changed to 26 without mutating the original.
// ✅ Expected Output:
// { name: "Alice", age: 26 }

//immutably means no change to og array

const user = { name: "Alice", age: 25 };
console.log({...user,age:26});
