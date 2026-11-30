// let data=fetch('',{
//     method:'GET'
// })

// let data=fetch('https://api.github.com/users')
// console.log(data);
//?Promise { <pending> }

//!handling fetch by tradtional then and catch
// let data=fetch('https://api.github.com/users').then((res)=>{
//     console.log(res);
// })

// let data=fetch('https://api.github.com/users').then((res)=>{
//     console.log(res.json());
// })

// let data=fetch('https://api.github.com/users').then((res)=>{
//     return res.json();
// }).then((final)=>{
//     console.log(final);
// })

//!handling fetch by modern async and await
// let data=fetch('https://api.github.com/users')
// async function modern() {
//     let result=await (await data).json()
//     console.log(result);      
// }
// modern()

// let data=fetch('https://api.github.com/users')
// async function modern() {
//     let result=await data
//     console.log(result);      
// }
// modern()

// let data=fetch('https://api.github.com/users')
// async function modern() {
//     let result=(await data).json()
//     console.log(result);      
// }
// modern()

// let data=fetch('https://api.github.com/users')
// async function modern() {
//     let result=await data
//     let result1=await result.json()
//     console.log(result1);      
// }
// modern()

//  let data=fetch('https://api.github.com/users')
// async function modern() {
//     try{
//     let result=await data
//     let result1=await result.json()
//     console.log(result1);  
//     }
//     catch(err){
// console.log(err);

//     }    
// }
// modern()

// HANDLING USING ASYNC AND AWAIT => MODERN METHOD
let data = fetch('https://fakestoreapi.com/products')
async function handle() {
    try {
        // console.log(data) // promise{pending}
        let result = await data
        // console.log(result)  // Non-readable format of data convert using json
        return result.json()
    } 
    catch (err) {
        console.log(err)
    }
}
let res = handle()
// console.log(res) // promise{pending}
await res
console.log(res)

