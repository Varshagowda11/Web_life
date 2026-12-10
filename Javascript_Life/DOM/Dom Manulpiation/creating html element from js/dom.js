// let head=document.createElement('h1')
// head.innerText='hello js'
// document.body.append(head)


// let video = document.createElement('video');
// video.innerHTML = `
//     <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
// `;
// video.setAttribute('controls', '');
// video.setAttribute('width', '400');
// video.setAttribute('height', '300');
// video.setAttribute('autoplay', '');
// video.setAttribute('loop', '');
// document.body.append(video);

//!multiple video

let video = document.createElement('video');
video.innerHTML = `
<source src="https://media.w3.org/2010/05/sintel/trailer.mp4" type="video/mp4">
<source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
    
    <source src="https://www.w3schools.com/html/movie.mp4" type="video/mp4">
`;
video.setAttribute('controls', '');
video.setAttribute('width', '400');
video.setAttribute('height', '300');
video.setAttribute('autoplay', '');
video.setAttribute('loop', '');
document.body.append(video);


