// ✅ Part 2: JavaScript Hands-On (2 hours)
// 🔹 map()
// Double salaries:
const salaries = [3000, 4500, 5000];
//Expected: [6000, 9000, 10000]
const double=salaries.map(x=>x*2)
console.log(double);

// 🔹 filter()
// Filter employees by role:
const employees = [
  { name: 'A', role: 'Admin' },
  { name: 'B', role: 'User' }
];
const admin=employees.filter(x=>x.role==="Admin")
console.log("admins : ");
console.log(admin);
const user=employees.filter(x=>x.role==="User")
console.log("Users : ");
console.log(user);

// 🔹 reduce()
// Find average age:
 const ages = [22, 34, 28, 26];
const sum=ages.reduce((sum,a)=>sum+a)
console.log(sum/ages.length);

// 🔹 forEach()
// Log message with index:
const ages = [22, 34, 28, 26];
const sum=ages.reduce((sum,a)=>sum+a)
console.log(sum/ages.length);
// 🔹 find()
// Find the first even number > 10.
const arr =[1,2,3,4,5,6,7,8,9,10,11,12,13,14]
const ans=arr.find(x=>x%2===0&&x>10);
console.log(ans);

// 🔹 some()/every()
// • Any price > 100?
const prices = [45, 89, 150, 99];
const any=prices.some(x=>x>100)
console.log("any price above 100? : " + any);

// • All students passed?
const students = [
    { name: "Asha", passed: true },
    { name: "Ravi", passed: true },
    { name: "Neha", passed: false }
  ];
  const pass=students.every(x=>x.passed)
console.log("all students passed? : " + pass);
  
// 🔹 sort()
// Sort by string length.
const words = ["apple", "banana", "kiwi", "cherry"];
words.sort((a,b)=>a.localeCompare(b));
console.log(words);

//✅ Part 4: Practical Test (30 mins)
const books = [
    { title: 'A', price: 120 },
    { title: 'B', price: 80 },
    { title: 'C', price: 200 },
  ];
//   Tasks:
//   1.	Filter books > ₹100
  console.log(
   books.filter(x=>x.price>100));
//   2.	Display titles
    console.log(books.map(x=>
        x.title));
//   3.	Total price
   const total= books.reduce((sum,a)=>sum+a.price,0)
   console.log(total);
//   4.	Check if any price < ₹100
const is100=books.some(x=>x.price<100)
console.log("any price above 100? "+is100);
//   5.	Sort descending
books.sort((a,b)=>b.title.localeCompare(a.title))
console.log(books.map(x=>
    x.title));
   
  