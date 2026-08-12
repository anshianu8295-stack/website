const blowBtn = document.getElementById("blowBtn");

const flames = document.querySelectorAll(".flame");

const message = document.getElementById("message");

const finalBtn = document.getElementById("finalBtn");

blowBtn.addEventListener("click",()=>{

flames.forEach((flame)=>{

flame.style.display="none";

});

message.classList.remove("hidden");

blowBtn.innerHTML="Candles Blown Out 🎉";

blowBtn.disabled=true;

});

finalBtn.addEventListener("click",()=>{

window.location.href="final.html";

});
