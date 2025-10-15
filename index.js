function UserFunction(value){
    UserChoice = value;
    UserScore = document.querySelector("#user-score");
    ComputerScore = document.getElementById("computer-score");
    Message = document.querySelector("#message");
    let ComputerChoice1 = Math.ceil(Math.random() * 3);
    let ComputerChoice2 = "";   
    if (ComputerChoice1 == 1)
        ComputerChoice2 = "rock";
    else if (ComputerChoice1 == 2)
        ComputerChoice2 = "paper";
    else if (ComputerChoice1 == 3)
        ComputerChoice2 = "scissors";
    
    if( UserChoice == ComputerChoice2){
        Message.style.color = "rgba(211, 11, 225, 0.66)";
        Message.innerHTML = "Draw the Match !";
    }
    else if((UserChoice== "rock" && ComputerChoice2=="scissors" ) || (UserChoice== "paper" && ComputerChoice2=="rock" ) || (UserChoice== "scissors" && ComputerChoice2=="paper" )){
        Message.style.color = "rgba(11, 225, 139, 0.66)";
        Message.innerHTML = UserChoice + " beats " + ComputerChoice2 + " !";
        UserScore.innerHTML = parseInt(UserScore.innerHTML) + 1;
    }
    else{
        Message.style.color = "rgba(241, 7, 7, 0.66)";
        Message.innerHTML = ComputerChoice2 + " beats " + UserChoice + ", Try Again !";
        ComputerScore.innerHTML = parseInt(ComputerScore.innerHTML) + 1;
    }
}