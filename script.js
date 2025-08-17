'use strict';

let isPlayingSession = false;
let sessionEndEl = null;
let continueSingle = true;
let continuePlaying = true;
const YES = 'y';
const NO = 'n';

const bnhChoices = ['bear', 'ninja', 'hunter'];

const eightBallAnswers = [
  "The stars say yes.",
  "Not in this lifetime.",
  "Ask again later.",
  "It is your destiny.",
  "Dark clouds say no.",
  "A surprise awaits, be ready.",
  "The answer is hidden for now.",
  "Yes but with consequences."
];

function askYesNo(message) {
  let ans = prompt(message);
  if (ans === null) return NO; 
  ans = ans.trim().toLowerCase();
  while (ans !== YES && ans !== NO) {
    ans = prompt('Please enter y or n only.\n\n' + message);
    if (ans === null) return NO;
    ans = ans.trim().toLowerCase();
  }
  return ans;
}

function renderSessionEnd() {
  if (!sessionEndEl) sessionEndEl = document.getElementById('session-end');
  if (!sessionEndEl) return;
  sessionEndEl.innerHTML = `
    <h2 class="title">Thanks for playing! Please Press F5 to play again anytime.</h2>
    <p class="msg">Or click below to reload now.</p>
    <button class="reload" onclick="location.reload()">Reload Arcade</button>
  `;
  sessionEndEl.style.display = 'block';
}

function handleAfterSingleGame() {
  const pickAnother = askYesNo('Would you like to pick another game to play? y/n');
  continuePlaying = (pickAnother === YES) ? true : false; 
  if (!continuePlaying) {
    isPlayingSession = false;
    renderSessionEnd();
  }
}

function beginPlayingSessionIfNeeded() {
  if (!isPlayingSession) {
    isPlayingSession = true;
    if (!sessionEndEl) sessionEndEl = document.getElementById('session-end');
    if (sessionEndEl) {
      sessionEndEl.innerHTML = '';
      sessionEndEl.style.display = 'none';
    }
  }
}

function capitalize(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

function playBNH() {
  beginPlayingSessionIfNeeded();

  let playerName;
  let choiceRaw;
  let playerChoice;
  let computerChoice;
  let winner;
  let resultMsg;
  let keep;

  playerName = prompt("Welcome to Bear Hunter Ninja! Please enter your name to get started:");
  if (playerName === null) {
    alert("Please Press F5 to Play Again.");
    handleAfterSingleGame();
    return;
  }
  playerName = playerName.charAt(0).toUpperCase() + playerName.slice(1).toLowerCase();
  alert("Hi " + playerName + "! Let's Play!!");

  continueSingle = true;
  while (continueSingle) {
    choiceRaw = prompt("Who are you: Bear, Ninja or Hunter?");
    if (choiceRaw === null) {
      alert("Please Press F5 to Play Again.");
      continueSingle = false;
    } else {
      playerChoice = choiceRaw.trim().toLowerCase();
      if (!bnhChoices.includes(playerChoice)) {
        alert("Invalid Entry\nPlease enter Bear, Ninja, or Hunter.\nPlease Press F5 to Play Again.");
        continueSingle = false;
      } else {
        computerChoice = bnhChoices[Math.floor(Math.random() * bnhChoices.length)];
        if (playerChoice === computerChoice) {
          winner = "It's a Tie!";
        } else {
          switch (playerChoice) {
            case "bear":
              winner = (computerChoice === "ninja") ? "You Win!!" : "Computer Wins!";
              break;
            case "ninja":
              winner = (computerChoice === "hunter") ? "You Win!!" : "Computer Wins!";
              break;
            case "hunter":
              winner = (computerChoice === "bear") ? "You Win!!" : "Computer Wins!";
              break;
          }
        }
        resultMsg =
          playerName + " you chose " + capitalize(playerChoice) + "!\n" +
          "The computer chose " + capitalize(computerChoice) + "!\n" +
          winner;
        alert(resultMsg);
      }
    }
    keep = askYesNo('Would you like to keep playing this game? y/n');
    continueSingle = (keep === YES) ? true : false; 
  }
  handleAfterSingleGame();
}

const playGuessing = function () {
  beginPlayingSessionIfNeeded();

  // all vars at top
  let secret;
  let guessCount;
  let guessed;
  let raw;
  let g;
  let keep;

  continueSingle = true;
  while (continueSingle) {
    secret = Math.floor(Math.random() * 10) + 1;
    guessCount = 0;
    guessed = false;

    while (!guessed) {
      raw = prompt("Guess a Number between 1 and 10.");
      if (raw === null) {
        alert("Round canceled.");
        break;
      }
      g = Number(raw);
      guessCount++;
      if (!Number.isInteger(g) || g < 1 || g > 10) {
        alert("Please enter a WHOLE number from 1 to 10.");
        continue;
      }
      if (g > secret) {
        alert("Your guess was too high, guess again.");
      } else if (g < secret) {
        alert("Your guess was too low, guess again.");
      } else {
        alert("You guessed it in " + guessCount + " guesses!");
        guessed = true;
      }
    }
    keep = askYesNo('Would you like to keep playing this game? y/n');
    continueSingle = (keep === YES) ? true : false; 
  }
  handleAfterSingleGame();
};

const playEightBall = () => {
  beginPlayingSessionIfNeeded();

  // all vars at top
  let q;
  let t;
  let ans;
  let keep;

  continueSingle = true;
  while (continueSingle) {
    while (true) {
      q = prompt("Ask the Oracle a yes/no question. Type 'stop' to end this round.");
      if (q === null) {
        alert("Round ended.");
        break;
      }
      t = q.trim().toLowerCase();
      if (!t) {
        alert("Please ask a yes/no question.");
        continue;
      }
      if (t === "stop") {
        alert("The spirits have spoken. Farewell.");
        break;
      }
      ans = eightBallAnswers[Math.floor(Math.random() * eightBallAnswers.length)];
      alert("Oracle says: " + ans);
    }
    keep = askYesNo('Would you like to keep playing this game? y/n');
    continueSingle = (keep === YES) ? true : false;
  }
  handleAfterSingleGame();
};
