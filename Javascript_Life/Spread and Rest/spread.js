// let array=['rani','somu','ramu','vinay']
// let coppiedArray=array
// coppiedArray.push('sai')
// console.log(array); //['rani','somu','ramu','vinay','sai']
// console.log(coppiedArray); //['rani','somu','ramu','vinay','sai']

// let array=['rani','somu','ramu','vinay']
// let coppiedArray=[...array]
// coppiedArray.push('sai')
// console.log(array); //['rani','somu','ramu','vinay' ]
// console.log(coppiedArray); //['rani','somu','ramu','vinay','sai']\

//!spread operator
// let a=[1,2,3,4,5]
// console.log(...a); //1 2 3 4 5

//!merge two arrays
    // let a1=['rani','somu']
    // let a2=['raj','ramu']
    // let newArray=[...a1,...a2]
    // console.log(newArray);

//!update
    // let a1=['rani','somu']
    // let update=[...a1,'false']
    // console.log(update);

//!min and max
    // let a=[1,2,3,4,5]
    // console.log(Math.min(...a)); //1
    // console.log(Math.max(...a)); //5


    //!Objects
// let info={
//     name:'rani',
//     age:20
// }
// console.log(info); //{ name: 'rani', age: 20 }
// console.log({...info});

// let info={
//     name:'rani',
//     age:20
// }
// let newInfo={...info,gender:'female'}
// console.log(newInfo); //{ name: 'rani', age: 20, gender: 'female' }

// let info1={
//     name:'rani',
//     age:20
// }
// let info2={
//     name:'somu',
//     age:25
// }
// let newInfo={...info1,...info2}
// console.log(newInfo); //{ name: 'somu', age: 25 }


//!Functions

// function sum(a,b,c,d,e){
//     let res=a+b+c+d+e
//     console.log(res);
// }
// let marks=[10,20,30,40,50]
// sum(marks[0],marks[1],marks[2],marks[3],marks[4]) //150
// sum(...marks) //150

//!String
let str='javascript'
console.log(...str); // j a v a s c r i p t
console.log([...str]);
