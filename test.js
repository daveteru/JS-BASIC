const btn= document.querySelector("button");
const canvas=document.querySelector('canvas');
const ctx= canvas.getContext("2d");

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
document.addEventListener('DOMContentLoaded', resizeCanvas);

function random(number){
    return Math.floor(Math.random() * number);
}

function draw() {
    ctx.clearRect(0,0,canvas.width,canvas.height)
    for ( let i = 0;  i < 100; i++ ){
        ctx.beginPath();
        ctx.fillStyle="rgb(255 0 0 / 20%)";
        ctx.arc(
            200 + random(600),
            200 + random(400),
            random(40),
            0,
            2 * Math.PI,
        );
        ctx.fill();
    }   
}

btn.addEventListener("click" ,draw);