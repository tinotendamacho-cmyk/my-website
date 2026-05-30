// SIDEBAR
document.getElementById("menuBtn").onclick = () => {
document.getElementById("sidebar").classList.toggle("active");
};
// =========================
// SIDEBAR TOGGLE
// =========================

document.getElementById("menuBtn").onclick = () => {

document.getElementById("sidebar")
.classList.toggle("active");

};
// EXPAND CARDS
document.querySelectorAll(".card").forEach(card=>{
card.onclick = () => {
card.classList.toggle("active");
};
});

// EXPLORE BUTTON NAVIGATION
document.querySelectorAll(".nav").forEach(btn=>{
btn.onclick = (e)=>{
e.preventDefault();
window.location = btn.dataset.href;
};
});

// LOADER
let p = 0;
let bar = document.getElementById("progress");
let percent = document.getElementById("percent");

let load = setInterval(()=>{

p++;
percent.innerText = p+"%";

bar.style.strokeDashoffset = 502 - (p/100)*502;

if(p>=100){
clearInterval(load);
document.getElementById("loader").style.display="none";
}

},25);

// GALAXY STARS
const canvas = document.getElementById("space");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

let stars = [];

for(let i=0;i<160;i++){
stars.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
vx:(Math.random()-0.5)*3,
vy:(Math.random()-0.5)*3,
r:Math.random()*2
});
}

function animate(){
ctx.clearRect(0,0,canvas.width,canvas.height);

for(let s of stars){
ctx.beginPath();
ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
ctx.fillStyle="white";
ctx.fill();

s.x+=s.vx;
s.y+=s.vy;

if(s.x<0||s.x>canvas.width)s.vx*=-1;
if(s.y<0||s.y>canvas.height)s.vy*=-1;
}

requestAnimationFrame(animate);
}
/* HERO IMAGE NETFLIX EFFECT */

const heroImage = document.getElementById("heroImage");

if(heroImage){

heroImage.addEventListener("click",()=>{

heroImage.classList.toggle("active");

});

}
animate();

// MOUSE GALAXY
document.addEventListener("mousemove",(e)=>{
const glow = document.getElementById("mouseGlow");
if(glow){
glow.style.left = e.clientX+"px";
glow.style.top = e.clientY+"px";
}
});