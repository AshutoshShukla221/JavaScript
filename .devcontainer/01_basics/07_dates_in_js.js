//Dates

let myDate=new Date()
console.log(myDate.toString())
//Tue Sep 16 2025 20:36:10 GMT+0000 (Coordinated Universal Time)
console.log(myDate.toDateString())
//Tue Sep 16 2025
console.log(myDate.toISOString())
// 2025-09-16T20:36:10.731Z

console.log(myDate.toLocaleDateString())
// 9/16/2025

console.log(myDate.toLocaleString())
// 9/16/2025, 8:36:10 PM
console.log(myDate.toJSON())
//2025-09-16T20:36:10.731Z
console.log(myDate.toLocaleTimeString())
//8:36:10 PM
console.log(typeof myDate)//object

// let createdDate=new Date(2025,11,31)

// let createdDate=new Date(2025,11,31,4,56)
 

//Note months here start form 0 indexing that is 0 is january

// let createdDate=new Date("2056-01-18")
//yyyy-mm-dd

let createdDate=new Date("09-17-2025") 
// //mm-dd-yyyy


// console.log(createdDate.toLocaleString())

let myTime=Date.now();
// console.log(myTime)
// console.log(createdDate.getTime())

 console.log(Math.floor(Date.now()/1000));

 let newDate=new Date()
 console.log(newDate)
 console.log(newDate.getMonth()+1);
 console.log(newDate.getDay())

 newDate.toLocaleString('default',{
    weekday: "long",
 })






