const giftBox = document.getElementById("giftBox");

const surprise = document.getElementById("surprise");

const cakeBtn = document.getElementById("cakeBtn");

const heartsContainer =
document.querySelector(".hearts-container");

giftBox.addEventListener("click",()=>{

giftBox.style.display="none";

surprise.classList.remove("hidden");

for(let i=0;i<40;i++){

createHeart();

}

});

function createHeart(){

const heart=document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="💖";

heart.style.left=
Math.random()*100+"vw";

heart.style.fontSize=
Math.random()*20+20+"px";

heart.style.animationDuration=
Math.random()*3+3+"s";

heartsContainer.appendChild(heart);

setTimeout(()=>{

heart.remove();

},6000);

}

cakeBtn.addEventListener("click",()=>{

window.location.href="cake.html";

});
