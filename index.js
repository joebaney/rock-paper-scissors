// We need to build rock, paper, scissors
// We need to get a random answer based on what the computer chooses
// (Math.random) w/ an array could work here?
// We need to get the human choice, using prompt
// Store that choice (Instructions say not to worry about error handling right now)
// We need a way to keep track of the score
// We need to play rounds, that will increment the score, after 5 points, announce winner/loser
// Could use a loop here, have it set to 4, and start at 0, so after five rounds, the loop breaks, and announces the winner
// -- need to think deeper on how to handle keeping the score, if it should be OUTSIDE or INSIDE the loop.

// Get Computer Choice
const computerChoicesArray = ["rock", "paper", "scissors"];
const getComputerChoice = (arr) => {
  let getRandomInt = Math.floor(Math.random() * 3);
  let computerChoice = arr[getRandomInt];
  return computerChoice;
};

// Get User Choice
const getUserChoice = () => {
  let userChoice = prompt("Choose: Rock, Paper, or Scissors?");
  return userChoice.toLowerCase();
};

// Build out the games logic
const gameLogic = (user, computer) => {
  if (user === "rock") {
    if (computer === "paper") {
      console.log("Paper Beats Rock! You lose!");
      return false;
    } else if (computer === "scissors") {
      console.log("Rock Beats Scissors! You win!");
      return true;
    } else {
      console.log("You both chose Rock! It's a tie!");
      return null;
    }
  } else if (user === "paper") {
    if (computer === "scissors") {
      console.log("Scissors Beats Paper! You lose!");
      return false;
    } else if (computer === "rock") {
      console.log("Paper Beats Rock! You win!");
      return true;
    } else {
      console.log("You both chose Paper! It's a tie!");
      return null;
    }
  } else if (user === "scissors") {
    if (computer === "rock") {
      console.log("Rock Beats Scissors! You lose!");
      return false;
    } else if (computer === "paper") {
      console.log("Scissors Beats Paper! You win!");
      return true;
    } else {
      console.log("You both chose Scissors! It's a tie!");
      return null;
    }
  }
};

// Play the game
const playGame = () => {
  let playerScore = 0;
  let computerScore = 0;

  while (playerScore < 5 && computerScore < 5) {
    let userChoice = getUserChoice();
    let computerChoice = getComputerChoice(computerChoicesArray);
    let winner = gameLogic(userChoice, computerChoice);
    console.log(`You chose: ${userChoice}, Computer chose: ${computerChoice}`);

    if (winner === true) {
      playerScore++;
      console.log(
        `Player Score: ${playerScore}, Computer Score: ${computerScore}`,
      );
    } else if (winner === false) {
      computerScore++;
      console.log(
        `Player Score: ${playerScore}, Computer Score: ${computerScore}`,
      );
    }
  }

  console.log(
    `${playerScore > computerScore ? "Congrats, you won!" : "The computer won, better luck next time!"}`,
  );
};

playGame();
