// Challenge 1: map – Convert Celsius to Fahrenheit
// 📥 Input:
// const celsiusTemps = [0, 20, 30];
// 🎯 Task:
// Use map() to convert to Fahrenheit: (C * 9/5) + 32
// ✅ Expected Output:
// [32, 68, 86]
// 💡 Observation:
// `map()` is ideal for element-wise transformation without mutating the original array.

const celsiusTemps = [0, 20, 30];
const Fahrenheit=celsiusTemps.map((x)=>{
    return (x*9/5)+32
});
console.log(Fahrenheit);
