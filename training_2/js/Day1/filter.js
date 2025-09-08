// Problem:
// Filter out students who scored less than 50.
// const marks = [45, 78, 23, 89, 90];
// // Your code here
// ✅ Variation: Filter employees older than 30
const marks = [45, 78, 23, 89, 90];
const filtered=marks.filter((x)=>x<50);
console.log(filtered.sort((a,b)=>a-b));
