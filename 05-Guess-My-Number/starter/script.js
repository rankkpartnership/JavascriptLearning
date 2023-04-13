'use strict';
/*
console.log(document.querySelector('.message').textContent);
document.querySelector('.message').textContent =
  'winner winner chicken dinner🥳  ';
console.log(document.querySelector('.message').textContent);
document.querySelector('.secretNumber').textContent = 13;
document.querySelector('.score').textContent = 10;
console.log(document.querySelector('.guess').value);
document.querySelector('.guess').value = 46;
console.log(document.querySelector('.guess').value);
*/

//  FUNCTIONS OF THE CODE

const setSecretNumber = function () {
  secretNumber = Math.trunc(Math.random() * 20) + 1;
};

const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};

// GAME LOGIC AND CODE START

let secretNumber = 0;
setSecretNumber();
let score = 20;
let highscore = 0;
console.log(secretNumber);

document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  //  console.log(typeof guess, guess);

  // if player doesnt input a guess
  if (!guess) {
    displayMessage('GANDU NUMBER DAAL');

    //if player wins
  } else if (guess === secretNumber) {
    document.querySelector('.number').textContent = secretNumber;
    displayMessage('CORRECT ANS BIYATCH');
    document.querySelector('body').style.backgroundColor = 'green';
    document.querySelector('.number').style.width = '30rem';

    // HIGHSCORE LOGIC
    if (score > highscore) {
      highscore = score;
      document.querySelector('.highscore').textContent = highscore;
    }

    // if guess is incorrect
  } else if (guess !== secretNumber) {
    if (score > 1) {
      displayMessage(
        guess > secretNumber
          ? 'too high, what you smoking man?'
          : 'too low, you need some blow'
      );
      score--;
      document.querySelector('.score').textContent = score;
    } else {
      displayMessage('GAME OVER MOFO CHAVANPRASH');
    }
  }
});

// CODE BEFORE REFACTORING
//DRY PRINCIPLE = DONT REPREAT YOURSELF

/*
    //if player is high
  } else if (guess > secretNumber) {
    // if player has not lost the game
    if (score > 1) {
      document.querySelector('.message').textContent =
        'too high, what you smoking man?';
      score--;
      document.querySelector('.score').textContent = score;

      // if player loses the game
    } else {
      document.querySelector('.message').textContent = 'GAME OVER MOFO';
    }

    // if player guesses too low
  } else if (guess < secretNumber) {
    //if player has not lost the game
    if (score > 1) {
      document.querySelector('.message').textContent =
        'too low, you need some blow';
      score--;
      document.querySelector('.score').textContent = score;

      // if player has lost the game
    } else {
      document.querySelector('.message').textContent =
        'GAME OVER sala chavanprash';
    }
  }
});
*/

//AGAIN BUTTON LOGIC AND FUNCTIONALITY

document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  displayMessage('Start Guessing LAZY BUM');
  setSecretNumber();
  console.log(secretNumber);
  document.querySelector('.score').textContent = score;
  console.log(typeof score, score);
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';
  document.querySelector('.number').style.width = '15rem';
  document.querySelector('body').style.backgroundColor = '#222';
});
