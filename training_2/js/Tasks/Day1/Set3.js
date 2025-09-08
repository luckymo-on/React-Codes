// ✅ Part 2: JavaScript Advanced Practice
// 🔹 map() with JSX template strings
const users = [
    { name: "Asha", age: 22, city: "Delhi" },
    { name: "Ravi", age: 28, city: "Mumbai" },
    { name: "Leena", age: 25, city: "Bangalore" },
  ];
//   Name: Asha | Age: 22 | City: Delhi
// Name: Ravi | Age: 28 | City: Mumbai
// ... expected output

const ans=users.map(x=>`Name: ${x.name} | Age: ${x.age} | City: ${x.city}`)  
console.log(ans);

// 🔹 filter() by keyword from user input
const Newusers = [
    { name: "Asha" },
    { name: "Ravi" },
    { name: "Leena" },
  ];
  const keyword="as"
  const filter=Newusers.filter(x=>x.name.toLowerCase().includes(keyword.toLowerCase()))
  console.log(filter);
  
// 🔹 reduce() to create a frequency object
const words = ["apple", "banana", "apple", "orange", "banana", "apple"];
const freq=words.reduce((acc,word)=>{
    acc[word]=(acc[word]||0) +1
return acc},{});
console.log(freq);
//count how many letters in string
const sentence = "hello world";
const word=sentence.split("");
const anss=word.filter(char => char !== " ");
const count=anss.reduce((acc,letter)=>{
    acc[letter]=(acc[letter]||0)+1
    return acc
},{});
console.log(count);


// 🔹 forEach() nested loop
const students = [
    { name: "Asha", subjects: ["Math", "Science"] },
    { name: "Ravi", subjects: ["English", "Math"] },
    { name: "Leena", subjects: ["History"] }
  ];
//   Asha studies Math  
// Asha studies Science  
// Ravi studies English  
students.forEach(e => {
    e.subjects.forEach(x => console.log(e.name+" studies "+x))
});


// 🔹 find() multiple criteria
console.log(
 users.find(x=>x.age<50&&x.city==="Delhi"));

// 🔹 some()/every() for input validation
const formData = [
    { field: "name", value: "Asha" },
    { field: "email", value: "" },
    { field: "age", value: "25" }
  ];
  const isFormComplete=formData.every(x=>x.field!==""&&x.value!=="")
  const anymissingfield=formData.some(x=>x.field===""||x.value==="")
  console.log("form complete?? "+isFormComplete);
  console.log("missing fields? "+anymissingfield);
  
  
// 🔹 sort() custom alphabetical with localeCompare
const names = ["Émile", "Asha", "Zoë", "Ravi"];
names.sort((a,b)=>a.localeCompare(b));
console.log(names);
// sort()
//  Multi-criteria sorting with date + priority
const tasks = [
  { title: "Write report", date: "2023-10-01", priority: 2 },
  { title: "Submit assignment", date: "2023-10-01", priority: 1 },
  { title: "Pay bills", date: "2023-09-30", priority: 3 },
  { title: "Team meeting", date: "2023-10-01", priority: 3 }
];
tasks.sort((a,b)=>{
  if(a.date!=b.date){
    return new Date(a.date)-new Date(b.date);
  }
  else{
    return a.priority-b.priority
  }
})
// Part 4: Mini Assessment
// const data = [
//   { id: 1, city: 'Mumbai', temp: 35 },
//   { id: 2, city: 'Chennai', temp: 40 },
//   { id: 3, city: 'Delhi', temp: 30 },
// ];
// Tasks:
const data = [
  { id: 1, city: 'Mumbai', temp: 35 },
  { id: 2, city: 'Chennai', temp: 40 },
  { id: 3, city: 'Delhi', temp: 30 },
];
// •	Cities with temp > 32
const filt=data.filter(x=>x.temp>32)
.map(x=>x.city)
console.log(filt)
// •	Total temp
const total=data.reduce((sum,a)=>sum+a.temp);
console.log(total);

// •	List cities
const cities=data.map(x=>x.city)
console.log(cities);

// •	Check any < 25
const fil=data.some(x=>x.temp<25)
console.log(fil)
// •	Sort by temp
const sorted = [...data].sort((a, b) => a.temp - b.temp);
