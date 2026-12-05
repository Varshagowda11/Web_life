//!Generate a OTP
//!create a dice
//!comapre two dates and get which one is earlier
//!calculate the diff between two dates in days
//!extract random array elements

// let min=1000
// let max=9999
// let data=Math.floor(Math.random()*(max-min+1)+min)
// console.log(data)

// let data=Math.floor(Math.random()*6+1)
// console.log(data)

// let d1 = new Date("2026-12-04");
// let d2 = new Date("2026-12-10");
// if (d1 < d2) {
//     console.log("First date is earlier");
// } else {
//     console.log("Second date is earlier");
// }

let d1 = new Date("2026-12-04");
let d2 = new Date("2026-12-10");
let diff = Math.abs(d2 - d1);
let days = diff / (1000 * 60 * 60 * 24);
console.log(days);

// let a=[1,2,3,4,5]
// let extract_array=a[Math.floor(Math.random()*a.length)]
// console.log(extract_array);




