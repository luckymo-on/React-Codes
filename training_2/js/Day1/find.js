//finding first occ
const arr=[1,2,3,4]

const res=arr.find(x=>x%3===0)
console.log(res);
//finding last occurance

const res1=arr.findLast(x=>x%2===0)
console.log(res1);
//or reverse array
const res3=[...arr].reverse().find(x=>x%2===0)//spread operator to avoid modifying og array arr
console.log(res3);
//or use pop
const res4=arr.filter(x=>x%2===0);

console.log(res4.pop());


//finding second occ

const res2=arr.filter(x=>{
   return x%2===0
});
console.log(res2[1]);

//some ->returns true if some are matching cond
//every -> returns true if all are matching cond
