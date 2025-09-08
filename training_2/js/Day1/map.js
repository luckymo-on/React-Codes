// Problem:
// Given an array of numbers, double each value using map().
// const nums = [1, 2, 3, 4];
// // Your code here
// ✅ Variation: Convert array of strings to uppercase.
// ________________________________________

const nums = [1, 2, 3, 4];
const doubled=nums.map((x)=>x>2&&x*2)
console.log(doubled);

const arr=["Banana","mango","APPLE","chErry"]
const upper=arr.map((x)=>x.toUpperCase());
console.log(upper);
