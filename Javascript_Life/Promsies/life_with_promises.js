// new Promise(()=>{
//     console.log("I am inside excutive function");
    
// })

// let pro=new Promise((resolve,reject)=>{
//     console.log("I am inside excutive function");
    
// })
//?Output:I am inside excutive function


// let pro=new Promise((resolve,reject)=>{
//     console.log("I am inside excutive function");
//     resolve()
    
// })
// console.log(pro);
//?I am inside excutive function
//?Promise { undefined }

// let pro=new Promise((resolve,reject)=>{
//     console.log("I am inside excutive function");
//     resolve("Data is recieved")
    
// })
// console.log(pro);
//?I am inside excutive function
//?Promise { 'Data is recieved' }

// let pro=new Promise((resolve,reject)=>{
//     console.log("I am inside excutive function");
//     reject()
    
// })
// console.log(pro);
//?I am inside excutive function
//?Promise {<rejected> undefined }
//?ERROR
//?node:internal/process/promises:392
//?      new UnhandledPromiseRejection(reason);


// let pro=new Promise((resolve,reject)=>{
//     console.log("I am inside excutive function");
//     reject("Data is not recieved")
    
// })
// console.log(pro);
//?I am inside excutive function
//?Promise { 'Data is not recieved' }
//?ERROR
//?node:internal/process/promises:392
//?      new UnhandledPromiseRejection(reason);

//!tradtional
// let pro=new Promise((resolve,reject)=>{
//     console.log("I am inside excutive function");
//     // resolve("Data is  recieved")
//     reject("Data is not recieved")
    
// })
// pro.then((rec)=>{
//     console.log(rec);
// }).catch((rej)=>{
//     console.log(rej);
// })

//?I am inside excutive function
//?Data is not recieved

//?I am inside excutive function
//?Data is  recieved

//!modern 
// let pro=new Promise((resolve,reject)=>{
//     console.log("I am inside excutive function");
//     resolve("Data is  recieved")
//     // reject("Data is not recieved")
    
// })
// async function HandlingMypro() {
//     let result=await pro
//     console.log(result);
        
// }
// HandlingMypro()


// let pro=new Promise((resolve,reject)=>{
//     console.log("I am inside excutive function");
//     // resolve("Data is  recieved")
//     reject("Data is not recieved")
    
// })
// async function HandlingMypro() {
//     try{
//         let result=await pro
//     console.log(result);
//     }catch(err){
//         console.log(err);
        
//     }
        
// }
// HandlingMypro()

//?TASK:Tumb

// let tumb=new Promise((resolve,reject)=>{
//     console.log("This is my Tumb");
//     let Boolean=false
//     if(Boolean)
//     {
//         resolve("Logged in succesfuly")
//     }
//     else{
//     reject("Error While logged in ")
//     }
    
// })
// async function Handlingtumb() {
//     try{
//         let result=await tumb
//     console.log(result);
//     }catch(err){
//         console.log(err);
        
//     }
        
// }
// Handlingtumb()

//! without using callback hell
//!Tradtional
// function orderfood(){
//     return new Promise((resolve)=>{
//     setTimeout(()=> {
//         console.log("Food is orderd");  
//         resolve()
//     },2000);
// })
// }
// function preparingfood(){
//     return new Promise((resolve)=>{
//     setTimeout(()=> {
//         console.log("Food is prepared");  
//         resolve()
//     },2000);
// })
// }
// function paymeent(){
//     return new Promise((resolve)=>{
//     setTimeout(()=> {
//         console.log("Payment Done!");  
//         resolve()
//     },2000);
// })
// }
// function TakeAwayYourfood(){
//     return new Promise((resolve)=>{
//     setTimeout(()=> {
//         console.log("Food is ready");  
//         resolve()
//     },2000);
// })
// }
// orderfood().then(()=>{
//     return preparingfood()
// }).then(()=>{
//     return paymeent()
// }).then(()=>{
//     return TakeAwayYourfood()
// }).then(()=>{
//     console.log("Enjoy Your Food"); 
// })

//!Modern
// function orderfood(){
//     return new Promise((resolve)=>{
//     setTimeout(()=> {
//         console.log("Food is orderd");  
//         resolve()
//     },2000);
// })
// }
// function preparingfood(){
//     return new Promise((resolve)=>{
//     setTimeout(()=> {
//         console.log("Food is prepared");  
//         resolve()
//     },2000);
// })
// }
// function paymeent(){
//     return new Promise((resolve)=>{
//     setTimeout(()=> {
//         console.log("Payment Done!");  
//         resolve()
//     },2000);
// })
// }
// function TakeAwayYourfood(){
//     return new Promise((resolve)=>{
//     setTimeout(()=> {
//         console.log("Food is ready");  
//         resolve()
//     },2000);
// })
// }
// async function cafe() {
//     await orderfood()
//     await preparingfood()
//     await paymeent()
//     await TakeAwayYourfood()
//     console.log("Enjoy your hell"); 
    
// }  
// cafe()

