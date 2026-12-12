let name = document.getElementById('name');
let age = document.getElementById('age');
let qualification = document.getElementById('qualification');
let gender = document.getElementById('gender');
let input = document.getElementById('input');

let btn = document.getElementById('btn');

let namevalue = '';
let agevalue = '';
let qualificationvalue = '';
let gendervalue = '';
let inputvalue = '';

name.addEventListener("change", handlingname);
age.addEventListener("change", handlingage);
qualification.addEventListener("change", handlingqualification);
gender.addEventListener("change", handlinggender);
input.addEventListener("change", handlinginput);

function handlingname(e) {
    namevalue = e.target.value;
}

function handlingage(e) {
    agevalue = e.target.value;
}

function handlingqualification(e) {
    qualificationvalue = e.target.value;
}

function handlinggender(e) {
    gendervalue = e.target.value;
}

function handlinginput(e) {
    inputvalue = e.target.value;
}

// Button functionality

let div;

btn.addEventListener("click", handlingbtn);

function handlingbtn(e) {
    e.preventDefault();

    div = document.createElement('div');

    let img = document.createElement('img');

    img.setAttribute('src', inputvalue);
    img.setAttribute('alt', 'profile');

    img.style.width = "100px";
    img.style.height = "100px";
    img.style.borderRadius = "50%";
    img.style.objectFit = "cover";

    let h2 = document.createElement('h2');
    h2.innerText = "Personal Details";

    let p1 = document.createElement('p');
    p1.innerText = "Name: " + namevalue;

    let p2 = document.createElement('p');
    p2.innerText = "Age: " + agevalue;

    let p3 = document.createElement('p');
    p3.innerText = "Qualification: " + qualificationvalue;

    let p4 = document.createElement('p');
    p4.innerText = "Gender: " + gendervalue;

    div.append(img, h2, p1, p2, p3, p4);

    document.getElementById('output').innerHTML = '';

    document.getElementById('output').append(div);
}