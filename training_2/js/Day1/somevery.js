// Problem:
// •	Are any students below pass mark?
// •	Did all employees complete onboarding?
const scores = [70, 80, 90];
const employees = [
  { name: 'A', onboarded: true },
  { name: 'B', onboarded: true }
];
// // Your code here

const pass = scores.every(x=>x>75)
console.log("All students passed? : "+ pass);
const board=employees.every(x=>x.onboarded)
console.log("All onboarded : "+board);

