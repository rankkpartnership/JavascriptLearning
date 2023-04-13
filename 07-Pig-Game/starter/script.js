'use strict';

//Selecting elements
const playerEl0 = document.querySelector('.player--0');
const playerEl1 = document.querySelector('.player--1');
const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1');
const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');
const currentEl0 = document.getElementById('current--0');
const currentEl1 = document.getElementById('current--1');

let playing, currentScore, activePlayer, scores;
//Starting conditions of the game
// We basically set the scores of both to zero
function newGame() {
  playing = true;
  score0El.textContent = 0;
  score1El.textContent = 0;
  currentEl0.textContent = 0;
  currentEl1.textContent = 0;
  currentScore = 0;
  activePlayer = 0;
  scores = [0, 0];
  diceEl.classList.add('hidden');
  diceEl.classList.add('hidden');
  playerEl0.classList.remove('player--winner');
  playerEl1.classList.remove('player--winner');
  playerEl0.classList.add('player--active');
  playerEl1.classList.remove('player--active');
}

newGame();
console.log(score1El.textContent);
console.log(score0El.textContent);

// hiding the dice at the start of the game

//switching player function
function switchPlayer() {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  playerEl0.classList.toggle('player--active');
  playerEl1.classList.toggle('player--active');
}

// Rolling Dice Functionality
btnRoll.addEventListener('click', function () {
  if (playing) {
    // 1. generate a random number between 1 & 6
    const dice = Math.trunc(Math.random() * 6) + 1;
    console.log(dice);
    // 2. Display the dice of the roll
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.png`;
    //3. check if dice roll number is 1, if then switch to next player

    if (dice !== 1) {
      // add dice to current score
      // this statement below is the same as .... currentScore = currentScore + dice
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
      console.log(currentScore);
      // currentEl0.textContent = currentScore; // !!!! CHANGE  LATER BECAUSE WE HAVE TO DECIDE WHICH PLAYER TO USE FOR THE ADDITION
      //
    } else {
      //Switch to next player
      switchPlayer();

      /*
    OLD SWITCH PLAYER CODE WHICH IS NOW IN A FUNCITON

    document.getElementById(`current--${activePlayer}`).textContent = 0;
    currentScore = 0;
    activePlayer = activePlayer === 0 ? 1 : 0;
    playerEl0.classList.toggle('player--active');
    playerEl1.classList.toggle('player--active');
    */
    }
  }
});

// functionality for user clicking on the button hold
// so we add an event listener for btn hold

btnHold.addEventListener('click', function () {
  if (playing) {
    console.log('hold button pressed');
    // 1. add the current score to the total score of the current active player

    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];

    // 2. check is current players total score is already > 100
    // and bc if staatement dal ke show that current player has won the game
    if (scores[activePlayer] >= 100) {
      playing = false;
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add('player--winner');
      diceEl.classList.add('hidden');
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove('player--active');
    } else {
      switchPlayer();
    }

    // and agar nahi jeeta hai toh other player ko switch karne ka
    // basically switch active player
  }
});

btnNew.addEventListener('click', newGame);
