// let array=['rani','somu','ramu','vinay']
// let coppiedArray=array
// coppiedArray.push('sai')
// console.log(array); //['rani','somu','ramu','vinay','sai']
// console.log(coppiedArray); //['rani','somu','ramu','vinay','sai']

let array=['rani','somu','ramu','vinay']
let coppiedArray=[...array]
coppiedArray.push('sai')
console.log(array); //['rani','somu','ramu','vinay' ]
console.log(coppiedArray); //['rani','somu','ramu','vinay','sai']