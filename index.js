// starting out, remove the logic to play rounds (I don't have that, mines based on score)
// create three buttons, one for each selection (rock, paper, scissors)
// make sure that playGame() is called when the player makes their selection
// add a div to display the results of the game, change all the c.logs to DOM methods
// display the active score, and announce the winner once a player has reached 5 points
const body = document.querySelector("body");
const container = document.createElement("div");
const rock = document.createElement("button");
const paper = document.createElement("button");
const scissors = document.createElement("button");
const scoreContainer = document.createElement("div");
const displayPlayerScore = document.createElement("p");
const displayComputerScore = document.createElement("p");
const displayWinner = document.createElement("h2");
const displayChoice = document.createElement("p");
const playAgainButton = document.createElement("button");
const playerComputerScoreContainer = document.createElement("div");
const buttonContainer = document.createElement("div");
const header = document.createElement("h1");

body.appendChild(header);
body.appendChild(container);
container.appendChild(scoreContainer);
container.appendChild(buttonContainer);
buttonContainer.appendChild(rock);
buttonContainer.appendChild(paper);
buttonContainer.appendChild(scissors);
container.appendChild(displayWinner);
container.appendChild(playAgainButton);
scoreContainer.appendChild(playerComputerScoreContainer);
playerComputerScoreContainer.appendChild(displayPlayerScore);
playerComputerScoreContainer.appendChild(displayComputerScore);
scoreContainer.appendChild(displayChoice);

container.classList.add("container");
rock.classList.add("choice-button");
paper.classList.add("choice-button");
scissors.classList.add("choice-button");
scoreContainer.classList.add("score-container");
displayPlayerScore.classList.add("player-score");
displayComputerScore.classList.add("computer-score");
displayWinner.classList.add("winner");
displayChoice.classList.add("display-choice");
playAgainButton.classList.add("reset-button");
playerComputerScoreContainer.classList.add("current-score-container");
buttonContainer.classList.add("button-container");

rock.textContent = "Rock";
paper.textContent = "Paper";
scissors.textContent = "Scissors";
displayWinner.textContent = "";
displayPlayerScore.textContent = "Player Score: " + 0;
displayComputerScore.textContent = "Computer Score: " + 0;
playAgainButton.textContent = "Restart Game";
header.textContent = "Rock, Paper, Scissors";

rock.addEventListener("click", () => playRound("rock"));
paper.addEventListener("click", () => playRound("paper"));
scissors.addEventListener("click", () => playRound("scissors"));
playAgainButton.addEventListener("click", () => location.reload());

// Get Computer Choice
const computerChoicesArray = ["rock", "paper", "scissors"];
const getComputerChoice = () => {
  let getRandomInt = Math.floor(Math.random() * 3);
  let computerChoice = computerChoicesArray[getRandomInt];
  return computerChoice;
};

// Build out the games logic
const gameLogic = (user, computer) => {
  if (user === "rock") {
    if (computer === "paper") {
      console.log("Paper Beats Rock! You lose!");
      return "loss";
    } else if (computer === "scissors") {
      console.log("Rock Beats Scissors! You win!");
      return "win";
    } else {
      console.log("You both chose Rock! It's a tie!");
      return "tie";
    }
  } else if (user === "paper") {
    if (computer === "scissors") {
      console.log("Scissors Beats Paper! You lose!");
      return "loss";
    } else if (computer === "rock") {
      console.log("Paper Beats Rock! You win!");
      return "win";
    } else {
      console.log("You both chose Paper! It's a tie!");
      return "tie";
    }
  } else if (user === "scissors") {
    if (computer === "rock") {
      console.log("Rock Beats Scissors! You lose!");
      return "loss";
    } else if (computer === "paper") {
      console.log("Scissors Beats Paper! You win!");
      return "win";
    } else {
      console.log("You both chose Scissors! It's a tie!");
      return "tie";
    }
  }
};

// Play the game
let playerScore = 0;
let computerScore = 0;
playAgainButton.hidden = true;

const playRound = (choice) => {
  let computerChoice = getComputerChoice();
  let winner = gameLogic(choice, computerChoice);
  if (winner !== "tie") {
    displayChoice.textContent = `You chose ${choice}, computer chose ${computerChoice}!`;
  } else {
    displayChoice.textContent = `You both chose ${choice}! It's a tie!`;
  }

  if (playerScore < 5 && computerScore < 5) {
    if (winner === "win") {
      playerScore++;
      displayPlayerScore.textContent = "Player Score: " + playerScore;
    } else if (winner === "loss") {
      computerScore++;
      displayComputerScore.textContent = "Computer Score: " + computerScore;
    }
  }

  if (playerScore === 5 || computerScore === 5) {
    playerScore > computerScore
      ? (displayWinner.textContent = "You win")
      : (displayWinner.textContent = "You lose!");

    rock.disabled = true;
    paper.disabled = true;
    scissors.disabled = true;
    playAgainButton.hidden = false;
  }
};
