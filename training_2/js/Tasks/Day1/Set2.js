// 🔹 map() + filter() combo
// Get all uppercase names that start with ‘S’
const names = ["Sam", "sara", "Steve", "Bob", "SANDY", "Alice"];

const upper=names.map(x=>x.toUpperCase())
const ans=upper.filter(x=>x.startsWith('S'));
console.log(ans);

// 🔹 filter() with objects
// Filter orders above ₹5000 and from Delhi
const orders = [
    { id: 1, amount: 3200, city: "Mumbai" },
    { id: 2, amount: 7000, city: "Delhi" },
    { id: 3, amount: 1500, city: "Delhi" },
    { id: 4 ,amount: 9000, city: "Delhi" }
];
const filt= orders.filter(x=>x.amount>5000&&x.city==="Delhi")
console.log(filt);

  
// 🔹 reduce() + map()
// Calculate tax-inclusive prices and get total
const items = [
    { name: "Laptop", price: 60000 },
    { name: "Phone", price: 30000 },
    { name: "Tablet", price: 20000 },
    { name: "Watch", price: 8000 }
  ];
const tax=items.map(x=>0.18*x.price)  
const amt=tax.reduce((sum,a)=>sum+a,0);
console.log(amt);

// 🔹 forEach() with condition
// Log only odd numbers
const num = [1,2,3,4,5];
num.forEach((item,i)=>{
    if(item%2!=0)
    console.log(i+1 +":"+ item );
});
// 🔹 find() advanced
// Find user with last name 'Singh'
const users = [
    { firstName: "Aman", lastName: "Verma" },
    { firstName: "Ravi", lastName: "Singh" },
    { firstName: "Neha", lastName: "Sharma" },
    { firstName: "Priya", lastName: "Singh" }
  ];
  
const an=users.find(x=>x.lastName==="Singh");
console.log(an);
// 🔹 some()/every() use case
// • Any task not complete?
const tasks = [
    { id: 1, name: "Write report", completed: true },
    { id: 2, name: "Submit form", completed: false },
    { id: 3, name: "Attend meeting", completed: true }
  ];
  const comp=tasks.some(x=>x.completed===false)
  console.log(comp);
  
// • All fields filled?
const formData = [
    { field: "name", value: "Ravi" },
    { field: "email", value: "ravi@example.com" },
    { field: "age", value: "" } // Empty on purpose
  ];
  const l=formData.every(x=>x.field===""||x.value==="")
  console.log(l);
  
// 🔹 sort() with tie-breakers
// Sort players by score, then by name.
const players = [
    { name: "Amit", score: 90 },
    { name: "Zara", score: 75 },
    { name: "Bob", score: 90 },
    { name: "Maya", score: 80 }
  ];
  players.sort((a, b) => {
    if (a.score !== b.score) {
      return a.score - b.score; 
    } else {
      return a.name.localeCompare(b.name); 
    }
  });
  
// Part 4: Mini Project Test
const people = [
  { name: 'Arya', age: 22 },
  { name: 'John', age: 34 },
  { name: 'Kiran', age: 29 },
];
// Tasks:
// •	Filter age < 30
const fil= people.filter(x=>x.age<30)
console.log(fil);
// •	Get names
const nam=people.map(x=>x.name)
console.log(nam);


// •	Average age
const total= people.reduce((sum,a)=>sum+a.age,0)
console.log(total/people.length);


// •	Any age > 40?
const ageover40=people.some(x=>x.age>40)
console.log(ageover40);

// •	Sort ascending

sorted=[...people]
sorted.sort((a,b)=>a.age-b.age)
console.log(sorted);
