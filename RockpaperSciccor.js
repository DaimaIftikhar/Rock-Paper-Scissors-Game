let userScore=0;
let compScore=0;
let msg=document.querySelector("#msg");
let choices=document.querySelectorAll(".choice");
const userScorePara=document.querySelector("#user-score");
const compScoreePara=document.querySelector("#comp-score");
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id");
        playGame(userChoice);
    });
});
const playGame=(userChoice)=>{
console.log("user choice:",userChoice);
//generate computer choice
const compChoice=genComChoice();

console.log("comp choice:",compChoice);
if(userChoice===compChoice){
    drawGame();
}
else{
    let userWin=true;
    if(userChoice==="rock"){
        userWin=compChoice==="paper"?false:true;
    }
    else if(userChoice==="paper"){
        userWin=compChoice==="scissor"?false:true;
    }
    else{
        userWin=compChoice==="rock"?false:true;
    }
    showWinner(userWin,userChoice,compChoice);
}


}
const genComChoice=()=>{
    const options=["rock","paper","scissor"];
    const rndmIdx=Math.floor(Math.random()*3);
    return options[rndmIdx];
}
const drawGame=()=>{
    console.log("game is draw");
    msg.innerText="game was draw,Play Again!";
}
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        console.log("you win!");
        msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScoreePara.innerText=compScore;
        console.log("you lose!") ;
        msg.innerText=`you lose ${compChoice} beats Your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}