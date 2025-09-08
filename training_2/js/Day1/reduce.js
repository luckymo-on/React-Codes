const arr=[1,2,3,4]
//sum
const res=arr.reduce((acc,cur)=>acc+cur,0);
console.log(res);
//min
const min=arr.reduce((acc,cur)=>{
    return acc>cur?acc:cur,arr[0]
});
console.log(min);
//easy
const min1 = arr.reduce((a, b) => Math.min(a, b), Infinity);
console.log(min1);
//max
const max=arr.reduce((acc,curr)=>Math.max(acc,curr))
console.log(max);
