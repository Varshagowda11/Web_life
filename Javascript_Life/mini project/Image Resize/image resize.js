
let input = document.getElementById('input');

let inputvalue = '';

input.addEventListener("change", handlinginput);

function handlinginput(e) {
    inputvalue = e.target.value;
}

let btn = document.getElementById('btn');

let img;

btn.addEventListener("click", handlingbtn);

function handlingbtn(e) {
    e.preventDefault();

    img = document.createElement('img');

    img.setAttribute('src', inputvalue);
    img.setAttribute('alt', 'profile');

    img.style.width = "100px";
    img.style.height = "100px";
    img.style.borderRadius = "50%";
    img.style.objectFit = "cover";

    document.getElementById('output').innerHTML = '';

    document.getElementById('output').append(img);
}

// Resize functionality

let resize = document.getElementById('resize');

let resizebtn = document.getElementById('resizebtn');

resizebtn.addEventListener("click", handlingresize);

function handlingresize(e) {
    e.preventDefault();

    let size = resize.value;

    if (img && size > 0) {
        img.style.width = size + "px";
        img.style.height = size + "px";
    }
}
