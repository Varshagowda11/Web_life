
let input = document.getElementById("input");
let btn = document.getElementById("app");

btn.addEventListener('click', function(e) {
    e.preventDefault();

    let value = input.value.trim();

    if (value === "") {
        alert("Please enter a color");
    }
    else if (CSS.supports("color", value)) {
        document.body.style.backgroundColor = value;
    }
    else {
        alert("Please enter a valid color");
    }

    input.value = "";
});

let btn2 = document.getElementById("ran");

btn2.addEventListener('click', function(e) {
    e.preventDefault();

    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);

    let random = `rgb(${r},${g},${b})`;

    document.body.style.backgroundColor = random;
});
    