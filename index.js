const choices = ['rock', 'paper', 'scisor'];
const playerDisplay = document.getElementById("playerdisplay");
const computerDisplay = document.getElementById("computerdisplay");
const resultDisplay = document.getElementById("resultdisplay");
const playerScoreDisplay = document.getElementById("playerscore");
const computerScoreDisplay = document.getElementById("computerscore");

let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = "";

    if (playerChoice === computerChoice) {
        result = "IT'S A TIE!";
    } else {
        switch (playerChoice) {
            case "rock":
                result = (computerChoice === "scisor") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "paper":
                result = (computerChoice === "rock") ? "YOU WIN!" : "YOU LOSE!";
                break;
            case "scisor":
                result = (computerChoice === "paper") ? "YOU WIN!" : "YOU LOSE!";
                break;
        }
    }

    // Update choices display
    playerDisplay.textContent = `PLAYER: ${playerChoice.toUpperCase()}`;
    computerDisplay.textContent = `COMPUTER: ${computerChoice.toUpperCase()}`;
    resultDisplay.textContent = result;

    // Reset styles
    resultDisplay.classList.remove("winText", "loseText", "tieText");

    // Update score and styles based on round result
    if (result === "YOU WIN!") {
        resultDisplay.classList.add("winText");
        playerScore++;
        playerScoreDisplay.textContent = playerScore;
    } else if (result === "YOU LOSE!") {
        resultDisplay.classList.add("loseText");
        computerScore++;
        computerScoreDisplay.textContent = computerScore;
    } else {
        resultDisplay.classList.add("tieText");
    }
}

function resetScore() {
    playerScore = 0;
    computerScore = 0;
    playerScoreDisplay.textContent = playerScore;
    computerScoreDisplay.textContent = computerScore;
    playerDisplay.textContent = "PLAYER: -";
    computerDisplay.textContent = "COMPUTER: -";
    resultDisplay.textContent = "CHOOSE YOUR MOVE";
    resultDisplay.classList.remove("winText", "loseText", "tieText");
}