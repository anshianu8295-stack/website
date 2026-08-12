const slide = document.getElementById("slide");

const images = [

"images/1.jpeg",

"images/2.jpeg",

"images/3.jpeg",

"images/4.jpeg",

"images/5.jpeg",

];

let current = 0;

setInterval(()=>{

current++;

if(current>=images.length){

current=0;

}

slide.src=images[current];

},3000);

// =====================
// MUSIC
// =====================

const music=document.getElementById("music");

const musicBtn=document.getElementById("musicBtn");

musicBtn.addEventListener("click",()=>{

if(music.paused){

music.play();

musicBtn.innerHTML="🎵 Pause Music";

}

else{

music.pause();

musicBtn.innerHTML="▶ Play Music";

}

});

// =====================
// HEARTS
// =====================

const hearts=document.querySelector(".hearts");

function createHeart(){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=Math.random()*20+20+"px";

heart.style.animationDuration=Math.random()*4+4+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},8000);

}

setInterval(createHeart,500);

// =====================
// FIREWORKS
// =====================

const fireworks=document.querySelector(".fireworks");

const colors=[
"#ff3366",
"#ffd43b",
"#4dabff",
"#69db7c",
"#ffffff"
];

function createFirework(){

for(let i=0;i<30;i++){

const spark=document.createElement("div");

spark.classList.add("spark");

spark.style.left=Math.random()*100+"vw";

spark.style.top=Math.random()*70+"vh";

spark.style.background=

colors[Math.floor(Math.random()*colors.length)];

fireworks.appendChild(spark);

setTimeout(()=>{

spark.remove();

},1500);

}

}

setInterval(createFirework,1200);
