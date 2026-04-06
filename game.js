let gameSeq=[];
let userSeq=[];
let btns = [ "red","yellow","green","purple", ];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");

function startGame(){
    if(started == false){
        console.log("game started");
        started = true;
        levelUp();
    }
}

document.addEventListener("keypress", startGame);
document.addEventListener("touchstart", startGame);
function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => {
        btn.classList.remove("flash");
    }, 250);
};
function userFlash(btn) {
    btn.classList.add("user");
    setTimeout(() => {
        btn.classList.remove("user");
    }, 250);
};
function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `"Level"${level}`;
    let ranIndx = Math.floor(Math.random() * 4);
    let ranColor = btns[ranIndx];
    let ranBtn = document.querySelector(`.${ranColor}`);
    // console.log(ranIndx);
    // console.log(ranColor);
    // console.log(ranBtn);
    gameSeq.push(ranColor);
    console.log(gameSeq);
    gameFlash(ranBtn);
};

function checkAns(idx){
    // let idx = level -1;
    if(userSeq[idx] === gameSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp, 1000);
    }
    }else{
        h2.innerHTML = `Game Over! Your score is <b>${level}</b><br>Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "grey";
        },150)
       
        reset();
    }
}
function btnPress(){
    // console.log(this);
   let btn = this;
   userFlash(btn);
   userColor = btn.getAttribute("id");
   console.log(userColor);
   userSeq.push(userColor);
   checkAns(userSeq.length-1);
}

let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnPress);
    btn.addEventListener("touchstart",btnPress);
}
function reset(){
    started = false;
    gameSeq=[];
    userSeq=[];
    level = 0;
}
