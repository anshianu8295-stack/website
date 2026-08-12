const envelope = document.getElementById("envelope");

const letter = document.getElementById("letter");

const typing = document.getElementById("typing");

const nextBtn = document.getElementById("nextBtn");

const message = `Happy Birthday My Love ❤️

Hey my dear pathumma ❤️.

Thank you for always supporting me.

I can't wait to create many more beautiful memories with you.


I know you will shok after saw this letter.

you know now i dont have money to buy you something.

but i know you dont needed gifts you only cared about me,

and if i give anything with my happiness you will accept.

you know we faced lot of probblems in our relationship,

but we always support to us ❤️.

this is the main reason we are bening togather everytime.

you know baby i love yoou soo muchh my dear wiffem.

and also happy 17 th birthday my dear world ❤️,

ummmmmmaaaa ❤️,

I love you more than words can express.

❤️ Forever Yours ❤️

I Love You Forever ❤️`;

let index = 0;

envelope.addEventListener("click", () => {

    envelope.style.display = "none";

    letter.classList.remove("hidden");

    typeWriter();

});

function typeWriter(){

    if(index < message.length){

        typing.innerHTML += message.charAt(index);

        index++;

        setTimeout(typeWriter,35);

    }

}

nextBtn.addEventListener("click", () => {

    window.location.href = "gift.html";

});