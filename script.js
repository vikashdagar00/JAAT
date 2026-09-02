function acceptLove(){

    document.getElementById("result").innerHTML =
    "🥹❤️ Thank You, My Love! ❤️🥰<br>I Promise to Love You Forever. 💍";

    for(let i=0;i<50;i++){

        let heart=document.createElement("div");

        heart.innerHTML="❤️";

        heart.style.position="fixed";
        heart.style.left=Math.random()*100+"vw";
        heart.style.top="-20px";
        heart.style.fontSize=(20+Math.random()*20)+"px";
        heart.style.animation="fall 4s linear";

        document.body.appendChild(heart);

        setTimeout(()=>heart.remove(),4000);
    }
}

const noBtn=document.getElementById("noBtn");

noBtn.addEventListener("mouseover",()=>{

    noBtn.style.position="absolute";
    noBtn.style.left=Math.random()*80+"vw";
    noBtn.style.top=Math.random()*80+"vh";

});

const style=document.createElement("style");

style.innerHTML=`
@keyframes fall{
0%{transform:translateY(-50px) rotate(0deg);}
100%{transform:translateY(110vh) rotate(720deg);opacity:0;}
}`;
document.head.appendChild(style);