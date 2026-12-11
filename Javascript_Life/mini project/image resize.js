let input=document.getElementById('input');
input.addEventListener("change",handlinginput)
let inputvalue=''
function handlinginput(e)
{
    inputvalue=e.target.value;
}
let btn=document.getElementById('btn');
btn.addEventListener("click",handlingbtn)
function handlingbtn(e)
{
    e.preventDefault();
    let img=document.createElement('img');
    img.setAttribute('src',inputvalue);
    img.setAttribute('alt',"panda");

    img.style.width="100px";
    img.style.height="100px";
    img.style.borderRadius="50%";
    console.log('hi');
    
    document.body.append(img);
}

let resize=document.getElementById('resize');
resize.addEventListener("change",handlingresize)
let inputval=''
function handlingresize(e)
{
    inputvalue=e.target.value;
}
let but=document.getElementById('btn');
but.addEventListener("click",handlingbtn)
function handlingbtn(e)
{
    e.preventDefault();
    let img=document.createElement('img');
    img.setAttribute('src',inputval);
    img.setAttribute('alt',"panda");

    img.style.width="100px";
    img.style.height="100px";
    img.style.borderRadius="50%";
    console.log('hi');
    
    document.body.append(img);
}