const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

    window.location.href = "memories.html";

});
// ==========================
// STARS
// ==========================

const starsContainer = document.querySelector(".stars");

for(let i=0;i<120;i++){

    const star=document.createElement("div");

    star.classList.add("star");

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.animationDuration=
    Math.random()*3+1+"s";

    starsContainer.appendChild(star);

}
// ==========================
// HEARTS
// ==========================

const heartContainer =
document.querySelector(".hearts-container");

function createHeart(){

    const heart=document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML="❤️";

    heart.style.left=
    Math.random()*100+"vw";

    heart.style.fontSize=
    Math.random()*20+15+"px";

    heart.style.animationDuration=
    Math.random()*5+5+"s";

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,500);
// ==========================
// BALLOONS
// ==========================

const balloonContainer =
document.querySelector(".balloons-container");

const colors=[

"#ff4d6d",

"#3a86ff",

"#06d6a0",

"#ffbe0b",

"#8338ec"

];

function createBalloon(){

    const balloon=document.createElement("div");

    balloon.classList.add("balloon");

    balloon.style.left=
    Math.random()*100+"vw";

    balloon.style.background=
    colors[Math.floor(Math.random()*colors.length)];

    balloon.style.animationDuration=
    Math.random()*6+8+"s";

    balloonContainer.appendChild(balloon);

    setTimeout(()=>{

        balloon.remove();

    },14000);

}

setInterval(createBalloon,1500);
// ==========================
// FLOWER PETALS
// ==========================

const petalsContainer =
document.querySelector(".petals-container");

function createPetal(){

    const petal=document.createElement("div");

    petal.classList.add("petal");
    

    petal.innerHTML="🌸";

    petal.style.left=
    Math.random()*100+"vw";

    petal.style.fontSize=
    Math.random()*18+18+"px";

    petal.style.animationDuration=
    Math.random()*6+6+"s";

    petalsContainer.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },12000);

}

setInterval(createPetal,700);
// ==========================
// COUNTDOWN TIMER
// ==========================

// Change this to your girlfriend's birthday
const birthday = new Date("2026-08-13T12:00:00").getTime();

function updateCountdown(){

    const now = new Date().getTime();

    const distance = birthday - now;

    if(distance <= 0){

        document.querySelector(".timer").innerHTML =
        "<h2>🎉 Happy Birthday My Love ❤️</h2>";

        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

updateCountdown();

setInterval(updateCountdown,1000);


function checkPassword(){

    const password =
    document.getElementById("password").value;

    if(password === "138209"){

        document.getElementById("passwordScreen").style.display="none";

        document.getElementById("website").style.display="block";

    }

    else{

        document.getElementById("error").innerHTML =
        "❌ Wrong Password";

    }

}