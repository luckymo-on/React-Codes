// Sort users by age.
// const users = [
//   { name: 'Ravi', age: 25 },
//   { name: 'Meena', age: 21 }
// ];
// // Your code here
// ✅ Variation: Sort strings alphabetically (case insensitive)

const users = [
  { name: 'Ravi', age: 25 },
  { name: 'Meena', age: 21 }
];
users.sort((a,b)=>a.age-b.age)
console.log(users.map(x=>x.name));
users.sort((a,b)=>a.name.localeCompare(b.name)) //localeCompare is case sensitive or a.name.tolowercase
console.log(users)

