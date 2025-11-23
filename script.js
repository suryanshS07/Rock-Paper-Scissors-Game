let userScore = 0;
let compScore =0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const score = document.querySelector("#user-score");
const lost = document.querySelector("#Computer-score");

const drawGame = () =>{
    console.log("Game was Draw")
    msg.innerText = "Game was Draw";
}

const genCompChoice =() =>{
    const option = ["rock", "scissor", "paper"]
    const rdmIndex  = Math.floor(Math.random() *3);
    return option[rdmIndex];

    
}
const showWinner = (userWin, Userchoice, ComChoice) => {
    if (userWin){
        userScore++;
        score.innerText= userScore;
    console.log("you win !");
    msg.innerText = `You win ! Your ${Userchoice} beats ${ComChoice}`;
    msg.style.backgroundColor = "green"
    score.userScore ++;
    }
    else{
        console.log("you Lose");
        compScore++;
        lost.innerText=compScore;
        msg.innerText = `You win ! ${ComChoice} beats  Your ${Userchoice}`;
        msg.style.backgroundColor = "red"
    }
}

const playGame =(Userchoice) =>{
    console.log("User Choice = ", Userchoice)
    const ComChoice = genCompChoice();
    console.log( "Computer choice = " ,ComChoice);
    if(Userchoice === ComChoice){
        drawGame();
    }
    else{
        let userWin = true;
        if( Userchoice === "rock"){
            //scissor  paper
            userWin = ComChoice === "paper" ? false: true;
        }
        else if( Userchoice === "paper"){
            //scissor rock
            userWin = ComChoice === "scissor" ? false:true ;

        }
        // else if (Userchoice ==="scissor") {
        //     userWin = ComChoice === "rock" ? false : true;
        // }
        else {
            userWin = ComChoice ===  "rock" ? false :  true;
        }
        showWinner(userWin, Userchoice, ComChoice);
    }


}

choices.forEach((choice) =>{
    choice.addEventListener("click",() =>{
        const Userchoice = choice.getAttribute("id");
        //console.log("choice was clicked", Userchoice)
        playGame(Userchoice);

    })
})