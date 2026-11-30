function orderfood(callback){
    setTimeout(()=> {
        console.log("Food is orderd");  
        callback()
    },2000);
}
function preparingfood(callback){
    setTimeout(()=> {
        console.log("Food is prepared");  
        callback()
    },2000);
}
function paymeent(callback){
    setTimeout(()=> {
        console.log("Payment Done!6");  
        callback()
    },2000);
}

function TakeAwayYourfood(callback){
    setTimeout(()=> {
        console.log("Food is ready");  
        callback()
    },2000);
}
orderfood(()=>{
    preparingfood(()=>{
        paymeent(()=>{
        TakeAwayYourfood(()=>{
            console.log("Enjoy yourFood😊");
             })  
        })
    })
})