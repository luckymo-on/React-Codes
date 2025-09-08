// Write a function that accepts any number of arguments and returns their sum using 
// the rest.....operator.
function sumAll(...num){
const ans=num.reduce((sum,a)=>sum+a,0)
console.log(ans);

}
sumAll(1, 2, 3);         
sumAll(10, 20, 30, 40);  
sumAll();                
// Given an object person = {name: "John", age: 30, location: { city: "Delhi", zip: 110001 }}, 
// extract city and age using destructuring.
const person = {name: "John", age: 30, location: { city: "Delhi", zip: 110001 }}
const {age}=person;
const {location}=person
const {city}=location
console.log(city);


// 3.	Array Transformation:
// o	Use map() to convert ["apple", "banana"] into ["APPLE", "BANANA"].

const fruits= ["apple", "banana"];
console.log(fruits.map(x=>x.toUpperCase()));
// o	Use filter() to remove all odd numbers from [1, 2, 3, 4, 5].
const arr=[1,2,3,4,5];
const filtered=arr.filter(x=>{
    if(x%2!==0){
       return x
    }
})
console.log(filtered);

// 4.	Async/Await Practice:
// o	Fetch data from https://jsonplaceholder.typicode.com/users and console log the first 3 usernames using async/await.
// async function get(){
// const response=await fetch("http://jsonplaceholder.typicode.com/users");
// const data=await response.json();
// data.slice(0,3).forEach(element => {
//     console.log(element.username);
// });
// }
// get();

//Build a UserCard component that accepts a user prop with name, email, company.
//  Use object destructuring in the component.
// Fetch users from https://jsonplaceholder.typicode.com/users
//   Display names of users whose city starts with "S".
async function getUsers(){
const response = await fetch("http://jsonplaceholder.typicode.com/users")
const data = await response.json();
const names=data.filter(x=>x.address.city.startsWith("S")).map(x=>x.user)
console.log(names);
}
getUsers();

//Sort [5, 2, 9, 1] in ascending and       descending order.
const array=[5,2,9,1]
array.sort((a,b)=>a-b)
array.sort((a,b)=>b-a)
//Filter even numbers, square       them, and reduce to sum.
const filt=array.filter(x=>x%2===0)
const ans=filt.map(x=>x*2).reduce((a,b)=>a+b,0)
//Extract elements from [[1, 2], [3, 4]]
const nest= [[1, 2], [3, 4]];
const [[a, b], [c, d]]=nest;
console.log(a,b,c,d);
