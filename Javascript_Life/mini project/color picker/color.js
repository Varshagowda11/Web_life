
let input=document.getElementById("input")
let btn=document.getElementById("app")
// let body=document.getElementsByTagName("body")

btn.addEventListener('click',function(e){
    console.log('hi');    
    e.preventDefault()
    // console.log("Hello");
    let value=input.value
    document.body.style.backgroundColor= value
    input.value=""
})
let btn2=document.getElementById("ran")
btn2.addEventListener('click',function(e){
    e.preventDefault()
    let r=Math.floor(Math.random()*256)
    let g=Math.floor(Math.random()*256)
    let b=Math.floor(Math.random()*256)
    let random=`rgb(${r},${g},${b})`
    document.body.style.backgroundColor= random
})
