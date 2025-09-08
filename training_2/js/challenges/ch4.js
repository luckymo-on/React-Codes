// arguments Object in Arrow Function
// 📥 Input:
// function sum() {
//   return [...arguments].reduce((a, b) => a + b, 0);
// }
// console.log(sum(1, 2, 3));
// 🎯 Task:
// Convert to arrow function using rest parameters.
// ✅ Expected Output:
// const sum = (...args) => args.reduce((a, b) => a + b, 0);
// 💡 Observation:
// Arrow functions do not have their own `arguments` object; use rest parameters.


// const arr=[1,2,3]
// const sum=[...arr].reduce((a,b)=>a+b,0);
// console.log(sum);

function a(...sum){
    return sum.reduce((a,b)=>a+b,0);
   
}
console.log(a(1,2,3))