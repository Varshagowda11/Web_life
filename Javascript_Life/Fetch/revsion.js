//!Tradtional
// let data =fetch('https://fakestoreapi.com/products').then((res)=>{
// // console.log(res)
// return res.json()
// }).then((final)=>{
//     console.log(final);
    
// }).catch((err)=>{
//     console.log(err);
    
// })

//!Modern 
let data=fetch('https://fakestoreapi.com/products')
async function final() {
    let result=await data
    let result1=await result.json()
    console.log(result1);      
}
final()

