'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

/////////////////////////////////////////////////
// Data

// DIFFERENT DATA! Contains movement dates, currency and locale

const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 1.2, // %
  pin: 1111,

  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-12-23T07:42:02.383Z',
    '2020-01-28T09:15:04.904Z',
    '2020-04-01T10:17:24.185Z',
    '2020-05-08T14:11:59.604Z',
    '2020-05-27T17:01:17.194Z',
    '2023-08-15T23:36:17.929Z',
    '2023-08-17T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'PT-PT', // de-DE
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,

  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const accounts = [account1, account2];

/////////////////////////////////////////////////
// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

/////////////////////////////////////////////////
// Functions
//
// FUNCTION TO FORMAT CURRENCY
const currencyFormat = function (number, locale, currency) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(number.toFixed(2));
};
//
//
// FUNCTION TO CALCULATE DAYS PASSED
//
const diffBetweenDates = function (date) {
  const date1AsNumber = BigInt(new Date(date));
  const date2AsNumber = BigInt(Date.now());
  let daysPassed =
    BigInt(date1AsNumber - date2AsNumber) / BigInt(1000 * 60 * 60 * 24);

  daysPassed = Math.abs(Math.round(Number(daysPassed)));

  if (daysPassed === 0) return 'TODAY';
  if (daysPassed === 1) return 'YESTERDAY';
  if (daysPassed <= 7) return `${daysPassed} days ago`;
  else {
    return new Intl.DateTimeFormat(currentAccount.locale).format(date);
  }
};
//

//
//  DISPLAY DATE FUNCTION
const displayDate = function (date, locale) {
  const date1 = diffBetweenDates(date);
  const options = {
    hour: 'numeric',
    minute: 'numeric',
    day: 'numeric',
    month: '2-digit',
    year: 'numeric',
    weekday: 'long',
  };
  labelDate.textContent = new Intl.DateTimeFormat(
    locale,

    options,
  ).format(date);
};
//

//
// DISPLAY MOVEMENTS
const displayMovements = function (acc, sort = false) {
  containerMovements.innerHTML = '';

  const movs = sort
    ? acc.movements.slice().sort((a, b) => a - b)
    : acc.movements;

  movs.forEach(function (mov, i) {
    const type = mov > 0 ? 'deposit' : 'withdrawal';
    const date = new Date(acc.movementsDates[i]);
    const displayDate = diffBetweenDates(date);
    //
    // formatting the final movement to be displayed
    const options = {
      style: 'currency',
      currency: acc.currency,
      useGrouping: true,
    };
    const formattedMovement = currencyFormat(mov, acc.locale, acc.currency);

    const html = `
      <div class="movements__row">
        <div class="movements__type movements__type--${type}">${
          i + 1
        } ${type}</div>
        <div class="movements__date">${displayDate}</div>
        <div class="movements__value">${formattedMovement}</div>
      </div>
    `;

    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};
//

// DISPLAY BALANCE FUNCTION
const calcDisplayBalance = function (acc) {
  acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);
  labelBalance.textContent = currencyFormat(
    acc.balance,
    acc.locale,
    acc.currency,
  );
};

// DISPLAY BALANCE SUMMARY FUNCTION
const calcDisplaySummary = function (acc) {
  const incomes = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumIn.textContent = currencyFormat(
    acc.balance,
    acc.locale,
    acc.currency,
  );

  const out = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = currencyFormat(
    Math.abs(out),
    acc.locale,
    acc.currency,
  );

  const interest = acc.movements
    .filter(mov => mov > 0)
    .map(deposit => (deposit * acc.interestRate) / 100)
    .filter((int, i, arr) => {
      // console.log(arr);
      return int >= 1;
    })
    .reduce((acc, int) => acc + int, 0);
  labelSumInterest.textContent = currencyFormat(
    interest,
    acc.locale,
    acc.currency,
  );
};

// CREATE USERNAME FUNCTION
const createUsernames = function (accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};
createUsernames(accounts);

// UPDATE UI FUNCTION
const updateUI = function (acc) {
  // Display movements
  displayMovements(acc);

  // Display balance
  calcDisplayBalance(acc);

  // Display summary
  calcDisplaySummary(acc);
};
//
//
// Loan Execution cause of TIMER DELAY FUNCTION
const loanExecution = function (currentAccount, amount) {};

// LOGOUT TIMER FUNCTION
const userLogoutTimer = function () {
  let time = 150;
  const intervalTimer = function () {
    const minutes = String(Math.trunc(time / 60)).padStart(2, '0');
    const seconds = String(time % 60).padStart(2, '0');
    // console.log(minutes);
    // console.log(seconds);
    labelTimer.textContent = `${minutes}:${seconds}`;
    if (time === 0) {
      labelWelcome.textContent = `Logged Out, BIYATCH ${
        currentAccount.owner.split(' ')[0]
      }`;
      containerApp.style.opacity = 0;

      // Clear input fields
      inputLoginUsername.value = inputLoginPin.value = '';
      inputLoginPin.blur();
      clearInterval(intervalTimer);
    }
    // decresing the timer by 1 second
    time--;
  };
  intervalTimer();
  timer = setInterval(intervalTimer, 1000);
  time = 150;
  return timer;
};

/////////////////////////////////////////  Event handlers
// GLOBAL VARIABLE FOR CURRENT ACCOUNT
let currentAccount;
//

// GLOBAL VARIABLE FOR TIMER
let timer;
//

btnLogin.addEventListener('click', function (e) {
  // Prevent form from submitting
  e.preventDefault();

  currentAccount = accounts.find(
    acc => acc.username === inputLoginUsername.value,
  );
  console.log(currentAccount);

  if (currentAccount?.pin === +inputLoginPin.value) {
    // Display UI and message
    labelWelcome.textContent = `Welcome back, ${
      currentAccount.owner.split(' ')[0]
    }`;
    containerApp.style.opacity = 100;

    // Clear input fields
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();

    // DISPLAY DATE -
    // Current Date Display and Display Time
    const now = new Date();
    displayDate(now, currentAccount.locale);

    // Calling the USER LOGOUT TIMER FUNCTION

    if (timer) {
      clearInterval(timer);
    }
    userLogoutTimer();

    // Update UI
    updateUI(currentAccount);
  }
});

btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = +inputTransferAmount.value;
  const receiverAcc = accounts.find(
    acc => acc.username === inputTransferTo.value,
  );
  inputTransferAmount.value = inputTransferTo.value = '';

  if (
    amount > 0 &&
    receiverAcc &&
    currentAccount.balance >= amount &&
    receiverAcc?.username !== currentAccount.username
  ) {
    // Doing the transfer
    currentAccount.movements.push(-amount);
    receiverAcc.movements.push(amount);
    currentAccount.movementsDates.push(new Date().toISOString());
    receiverAcc.movementsDates.push(new Date().toISOString());

    // Update UI
    updateUI(currentAccount);

    // reseting the time;
    clearInterval(timer);
    timer = userLogoutTimer();
  }
});

btnLoan.addEventListener('click', function (e) {
  e.preventDefault();

  const amount = Math.floor(inputLoanAmount.value);

  if (amount > 0 && currentAccount.movements.some(mov => mov >= amount * 0.1)) {
    // USING TIME TO EXECUTE THE LOAN AFTER 3 seconds

    setTimeout(function () {
      // Add movement
      currentAccount.movements.push(amount);

      // Add movement Date
      currentAccount.movementsDates.push(new Date().toISOString());

      // Update UI
      updateUI(currentAccount);

      // reseting the time;
      clearInterval(timer);
      timer = userLogoutTimer();
    }, 5000);
  }
  inputLoanAmount.value = '';
});

btnClose.addEventListener('click', function (e) {
  e.preventDefault();

  if (
    inputCloseUsername.value === currentAccount.username &&
    +inputClosePin.value === currentAccount.pin
  ) {
    const index = accounts.findIndex(
      acc => acc.username === currentAccount.username,
    );
    console.log(index);
    // .indexOf(23)

    // Delete account
    accounts.splice(index, 1);

    // Hide UI
    containerApp.style.opacity = 0;
  }

  inputCloseUsername.value = inputClosePin.value = '';
});

let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount, !sorted);
  sorted = !sorted;
});

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES
//
//
//
//
//
//
//
//////////////////////////////////   Lecture 170 - Converting and Checking Numbers
// //
// //
// //
// //
// //
// //
// //
// //
// // it is important to understand that in javescript
// // INTEgers and DECIMALS are the same
// //
// let a = 23;
// let b = 23.0;
// console.log(a === b);
// //
// //
// // numbers are always stored in a BINARY format
// // so JAVASCRIPT has two ways to store numbers
// //
// // BASE 10  which is 0 to 9
// // BASE 2 Binary which is 0 to 2
// // so in normal use, javascript has trouble storing 0.1
// // see below results
// a = 0.1;
// b = 0.2;
// console.log(a + b);
// //  if you see this answer, you will understand it gives a result like 3.3333333333 to infinity
// console.log(10 / 3);
// // PHP also works this way, and there is no alternative;
// console.log(a + b === 0.3);
// // this is an error in JAVASCRIPT that we have to accept
// //
// // CONVERTING STRING  TO NUMBERS
// console.log(Number('23'));
// console.log(+'23');
// // the PLUS + sign before the string, converts the string to a  number
// // because JAVASCRIPT behind the scenes does TYPE CO-ERSION
// // this helps us write CLEANER CODE
// //
// //
// //
// // we can also convert to numbers using PARSE
// // so since Number() is a function, which means its and OBJECT, and hence we can apply methods
// // .parseInt is a method - which can convert even a string which has some other bull shit to numbers
// // java script tries to figure out the number on its own
// // BUT BUT BUT the string MUST start with a Number else it will return NaN
// // SYNTAX
// // Number.parseInt('123456StringToBeConverted , parameterWithBaseSystemToBeUsed');
// // the baseSystem generally used in 10
// //
// console.log(Number.parseInt('123 inches'));
// console.log(Number.parseInt('inches 32'));
// console.log(Number.parseInt('12 inches 2'));
// console.log(Number.parseInt('12inches1'));
// console.log(Number.parseInt('1inches1'));
// console.log(Number.parseInt('123 inches'));

// // PARSE examples - with INTEGERS
// console.log(Number.parseInt('123 inches', 10));
// console.log(Number.parseInt('inches 32', 2));
// console.log(Number.parseInt('12 inches 2', 10));
// console.log(Number.parseInt('12 inches 2', 10));
// //
// //

// // PARSE examples - with FLOAT
// console.log(Number.parseFloat('12.34 inches', 10));
// console.log(Number.parseFloat('inches 12.3266', 2));
// console.log(Number.parseFloat('17000.886 inches 2.111', 10));
// console.log(Number.parseFloat('12.234234xe nches 2.456', 10));
// //
// //
// // PARSE is a GLOBAL FUNCTION
// // and hence can be used ANYWHERE in the code
// console.log(Number.parseFloat('1233.345'), 10);
// //
// //
// //
// // another method we can use on MATH is
// // .isNaN
// // we can use this method to find out if something is a NUMBER or not
// // NOOOOOO !!! USE THIS ONLY TO CHECK IF THE VALUE IS NaN - NOTHING ELSE
// console.log(Number.isNaN(23));
// console.log(Number.isNaN('23'));
// console.log(Number.isNaN('12BetiChod'));
// console.log(Number.isNaN(+'233pixels'));
// console.log(Number.isNaN(23 / 0));
// console.log(Number.isNaN(23));
// //
// //
// // another method .isFinite
// // THIS is a better method to check if anything is a number of not
// // syntax
// // Number.isFinite();
// console.log(Number.isFinite(23));
// console.log(Number.isFinite('23'));
// console.log(Number.isFinite('12BetiChod'));
// console.log(Number.isFinite(+'233pixels'));
// console.log(Number.isFinite(23 / 0));
// console.log(Number.isFinite(23));
// //
// //
// //
// //
// // another method if you want to check is INTEGER - .isInteger()
// // syntax
// // Number.isInteger();
// console.log(Number.isInteger(23));
// console.log(Number.isInteger('23'));
// console.log(Number.isInteger('12BetiChod'));
// console.log(Number.isInteger(+'233pixels'));
// console.log(Number.isInteger(23 / 0));
// console.log(Number.isInteger(23.0));
// //
// //
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//
//
//
//////////////////////////////////   Lecture 171 - MATH and ROUNDING
// //
// //
// //
// //
// //
// //
// //
// //
// // different Math Operations
// //
// // square root
// console.log(Math.sqrt(25));
// console.log(Math.sqrt(49));
// console.log(Math.sqrt(+'abcd'));
// console.log(Math.sqrt(10));
// //
// // we can do square root using EXPONENTIATION TOO
// // basically we say X to the power of 1/2
// console.log(25 ** (1 / 2));
// console.log(49 ** (1 / 2));
// console.log(10 ** (1 / 2));
// //
// // we can do a cube root
// console.log(27 ** (1 / 3));
// console.log(8 ** (1 / 3));
// //
// // FINDING MAX VAlue
// // Math.max()
// // this does TYPE coersion
// // this means it will also convert a string to a number
// // it does not do PARSING - so it will return NaN
// console.log(Math.max(23, 11213, 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.max(23, '11213', 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.max(23, '   11213', 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.max(23, ' 11 2 13', 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.max(23, +'11213', 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.max('23', 11213, 34, 56, 223, 7, '1123', 643, 2, 5));
// console.log(Math.max(23, 'abcd', 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.max(23, '11213px', 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.max(23, +'11213px', 34, 56, 223, 7, 1123, 643, 2, 5));
// //
// // like we have MAX we also have Math.min()
// console.log(Math.min(23, 11213, 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.min(23, '11213', 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.min(23, '   11213', 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.min(23, ' 11 2 13', 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.min(23, +'11213', 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.min('23', 11213, 34, 56, 223, 7, '1123', 643, 2, 5));
// console.log(Math.min(23, 'abcd', 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.min(23, '11213px', 34, 56, 223, 7, 1123, 643, 2, 5));
// console.log(Math.min(23, +'11213px', 34, 56, 223, 7, 1123, 643, 2, 5));
// //
// // the Math library also has CONSTANTS like PI
// // so to calculate area of a circle  Area = Pi x (Radius)square
// console.log(Math.PI * Number.parseFloat('10px') ** 2);
// //
// // we can also create a random number using MATH
// // and this is VERY handy
// // so we used to make a random number between 1 and 6
// console.log(Math.trunc(Math.random() * 6) + 1);
// // we will make a generalized function to generate random number BETWEEN  A RANGE
// const randomInteger = function (min, max) {
//   console.log(Math.floor(Math.random() * (max - min)) + 1 + min);
// };
// randomInteger(20, 30);
// randomInteger(0, 100);
// //
// //
// //
// // Rounding INTEGERS
// // ALL OF THESE BELOW DO TYPE COERSION
// // UNDERSTAND HOW THEY WORK WITH POSITIVE AND NEGATIVE NUMBERS
// // Math.trunc() removes all the digits after the decimal point
// console.log(Math.trunc(23.3333));
// console.log(Math.trunc(-23.3333));
// console.log(Math.trunc('23.3333'));
// //
// // we also have Math.round()
// // this always ROUNDS to the closest integer
// console.log(Math.round(23.3));
// console.log(Math.round(23.9));
// console.log(Math.round(-23.9));
// console.log(Math.round('23.9'));
// // Math.ciel()
// // this always ROUNDS UP
// console.log(Math.ceil(23.3));
// console.log(Math.ceil(23.9));
// console.log(Math.ceil(-23.9));
// console.log(Math.ceil('23.9'));
// // Math.floor()
// // this always ROUNDS DOWN
// console.log(Math.floor(23.3));
// console.log(Math.floor(23.9));
// console.log(Math.floor(-23.9));
// console.log(Math.floor('23.9'));
// //
// //
// //
// //
// // ROUNDING DECIMALS
// // we use the method .toFixed(n)
// // this RETURNS A STRING
// console.log((2.7).toFixed(0));
// console.log((2.3).toFixed(0));
// //
// console.log((2.7).toFixed(2));
// console.log((2.3).toFixed(2));
// //
// console.log((2.7).toFixed(3));
// console.log((2.3).toFixed(3));
// //
// // but we need a number
// console.log(+(2.3).toFixed(3));
// console.log(+(2.7).toFixed(3));
// //
// //
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//
//
//
//////////////////////////////////   Lecture 172 - REMAINDER OPERATOR
// //
// //
// //
// //
// //
// //
// //
// //
// console.log(5 % 2);
// console.log(5 / 2); // 5 = 2*2 + 1
// console.log(8 % 3); // 8 = 2*3 + 2
// console.log(8 / 3);
// console.log(4 % 2);
// // in javascript we sometimes need to find if a number is ODD or EVEN
// const oddEvenCheck = function (number) {
//   if (number % 2 === 0) {
//     console.log(`${number} is an EVEN number`);
//   } else {
//     console.log(`${number} is an ODD number`);
//   }
// };
// oddEvenCheck(7);
// oddEvenCheck(6);
// oddEvenCheck(712378);
// //
// // we can also make this function to return true or false by checking if its EVEN
// const isEven = number => console.log(number % 2 === 0);
// isEven(4);
// isEven(7);
// //
// //
// // practical application
// labelBalance.addEventListener('click', function () {
//   [...document.querySelectorAll('.movements__row')].forEach(function (row, i) {
//     // for rows 0,2,4,6,8,10
//     if (i % 2 === 0) {
//       row.style.backgroundColor = 'orangered';
//     }
//     // for rows 0,3,6,9,12
//     if (i % 3 === 0) {
//       row.style.backgroundColor = 'blue';
//     }
//   });
// });
// //
// //
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//
//
//
//////////////////////////////////   Lecture 173 --- NUMERIC SEPERATORS
// //
// //
// //
// //
// //
// //
// //
// //
// // numeric seperators are ways to FORMAT numbers which it makes it easier to read,understand
// //
// const diameter = 287460000000;
// // so like in the real world we can write numbers being seperated with COMMAS
// // in JS we can seperate them using _ UNDERSCORE
// const diameter2 = 287_460_000_000;
// console.log(diameter2);
// //
// const priceCents = 245_99;
// console.log(priceCents);
// //
// // you should use numeric seperators only in the code
// // you should never use numeric seperators in a string
// //
// let PI = 3.1415;
// console.log(PI);
// PI = 3.1_415;
// console.log(PI);
// //
// console.log(Number('23000'));
// console.log(Number('230_00'));
// //
// //
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//
//
//
//////////////////////////////////   Lecture 174 - BIG INT
// //
// //
// //
// //
// //
// //
// //
// //
// console.log(2 ** 53 - 1);
// console.log(Number.MAX_SAFE_INTEGER);
// let test1 = 9_007_199_254_740_991;
// console.log(test1);
// // this is the MAXIMUM value of an integer which JAVASCRIPT can retain,
// // beyond this there are chances of ERRORS
// // so
// // JS introduced BIG INTEGERS which can store numbers which are bigger than the ones above
// // syntax is to just add n at the end of the large number
// //
// console.log(123124135245234235973123498233274628374347268n);
// console.log(BigInt(123124135245234235973123498233274628374347268));
// // we can also use constructor function to make a Number into a BIG INTEGER
// // BUT the constructor function should be used with SMALLER Numbers cause JS will have to store the large number first which will eventually cause ERRORS
// console.log(BigInt(123124135245234238));
// //
// //
// // BIG INT OPERATIONS
// console.log(10000000n + 10000000000n);
// console.log(1012498234867234687234n * 123132876187100000n);
// // but you CANNOT MIX BIG WITH WITH REGULAR NUMBER IN OPERATIONS
// //
// const huge = 123987182937987123n;
// const multiplier = 23;
// //console.log(huge * multiplier);
// // this above line gives an error, so we have to convert multiplier to a BIG INTEGER
// console.log(huge * BigInt(multiplier));
// //
// // there are EXCECPTIONS with COMPARISON OPERATORS and the PLUS OPERATORS
// console.log(250n > 12);
// // as you can see the n will make 250 a LARGE INEGER
// console.log(20n === 20);
// // the equality check, DOES NOT DO TYPE CO ERSION hence the conversion has to be done manutally
// console.log(20n === '16');
// console.log(12n === 22_00);
// console.log(20n === +60);
// console.log(typeof 20n);
// //
// //
// // DOVOSION
// console.log(10n / 3n);
// console.log(10n / 3n);
// // with big int, it will also reduce the Number to the closest possible INTEGER
// //
// //
// //
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//
//
//
//////////////////////////////////   Lecture 175 --- CREATING DATES
// //
// //
// //
// // DATES ARE THEIR OWN SPECIAL TYPE OF OBJECTS
// //
// //
// // dates and time can be a little messy and confusing in JS
// // there are 4 ways to create a DATE
// // they all use the new Date() constructor function but parameters can be different
// /*
// const now = new Date();
// console.log(now);
// //
// // you can parse a date into the constructor function as a string and JS reads it
// console.log(new Date('Aug 17 2023 16:00:50'));
// console.log(new Date('February 15 1992'));
// // its not a good idea to do this though
// // cause JS has a complex way on understanding dates
// //
// console.log(new Date(account1.movementsDates[0]));
// //
// //
// // syntax
// // new Date (year,month,date,hour,time,seconds);
// console.log(new Date(2050, 10, 29, 15, 59, 21));
// // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP
// // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP
// // THE MONTH part in the constructor function STARTS at 0 => this means January ===0;
// //
// // JS also corrects dates on their own, so if you put 31 and your month is set to November which has only 30 days, JS corrects it and adds the days and shows december
// console.log(new Date(2050, 10, 31, 3, 59, 21));
// //
// // so there was a start point of when the first mili second was recorded which is set as new Date(0)
// console.log(new Date(0));
// //
// // we can also calculate the timestamp for days ahead of this particular date
// // so basically if you do Date(1), this means 1 day ahead of Jan1, 1970
// // but you can tell JS how many mili seconds you want ahead of it
// console.log(new Date(3));
// //
// console.log(new Date(3 * 24 * 60 * 60 * 100));
// // above code logic is (3 days, 24 hours each day * 60 minutes each hour * 60 seconds each minute * 1000 miliseconds in each second)
// console.log(24 * 60 * 60 * 100);
// //
// // since dates are their own special type of objects, they have their own methods
// //
// */
// //
// // working with DATES
// const future = new Date(2037, 10, 19, 15, 23);
// console.log(future);
// console.log(future.getFullYear());
// //console.log(future.getYear());
// console.log(future.getMonth());
// // REMEMBER GET MONTH IS 0 BASED - so JANUARY is 0
// console.log(future.getDate());
// console.log(future.getDay());
// // REMEMBER GET DAY is 0 BASED - so SUNDA is 0
// console.log(future.getHours());
// console.log(future.getMinutes());
// console.log(future.getSeconds());
// //
// // this is a DATE ISO string which follows some INTERNATIONAL Standard
// console.log(future.toISOString());
// //
// // so we can get TimeStamp of a particular date, which means how many miliseconds have passed since 1,Jan,1970
// console.log(future.getTime());
// console.log(new Date(2142237180000));
// //
// // if you want to get the TimeSTAMP of the current exact time
// // you can use this method Date.now()
// console.log(Date.now());
// console.log(new Date(1692270233716));
// //
// // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP
// // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP
// // the WAY WE CAN GET DATE
// // WE CAN ALSO SET DATE
// // SET DATE SAT DATE SET DATE
// // SO WE CAN USE ALL THESE METHODS BY ADDING SET
// future.setFullYear(2040);
// console.log(future);
// // and ALL THESE methods are do AUTO CORRECTION
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//////////////////////////////////   Lecture 176 --- ADDING DATES TO BANKIST
//
//
//
//
//
// fake user to always stay logged in
//let currentAccount;

// currentAccount = account1;
// updateUI(currentAccount);
// containerApp.style.opacity = 100;

// const now = new Date();
// const day = `${now.getDate()}`.padStart(2, 0);
// const month = `${now.getMonth() + 1}`.padStart(2, 0);
// const year = now.getFullYear();
// const hours = `${now.getHours()}`.padStart(2, 0);
// const minutes = `${now.getMinutes()}`.padStart(2, 0);
//
//
//
//
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//////////////////////////////////   Lecture 177 - OPERATION WITH DATES /////
// //
// //
// //
// //
// //
// // so when we are working with dates, we can perform operations on them such as find the difference in days between two dates
// // when we convert a date to a number, we get the TIME STAMP in mili seconds
// // and so we can use the TIME STAMP to perform VARIOUS operations
// //
// const future = new Date(2037, 10, 19, 15, 23);
// console.log(Number(future));
// // same thing happens with + operator
// console.log(+future);
// //
// //
// //
// // writing a function to calculate the difference between two dates
// // this function will receive 2 dates and return the number of days between them
// //

// // const diffBetweenDates = function (date1, date2) {
// //   console.log(date1);
// //   console.log(date2);
// //   const date1AsNumber = BigInt(new Date(date1));
// //   console.log(date1AsNumber);
// //   const date2AsNumber = BigInt(new Date(date2));
// //   console.log(date2AsNumber);
// //   let daysPassed =
// //     BigInt(date1AsNumber - date2AsNumber) / BigInt(1000 * 60 * 60 * 24);

// //   daysPassed = Math.abs(Math.round(Number(daysPassed)));
// // };
// //
// //
// //
// //
// // when you are working with dates
// // work with a DATE LIBRARY cause then you can add lots of details like DAY LIGHT SAVING
// // it will also help in PRECISE difference between dates such as difference taking into account the TIME too
// //
// // a DATE LIBRATE AVAILABLE IS --
// // // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP
// // // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP
// // - MOMENT.JS - DATE LIBRARY
// // - MOMENT.JS - DATE LIBRARY
// // - MOMENT.JS - DATE LIBRARY
// // - MOMENT.JS - DATE LIBRARY
// // - MOMENT.JS - DATE LIBRARY
// // - MOMENT.JS - DATE LIBRARY
// // - MOMENT.JS - DATE LIBRARY
// // - MOMENT.JS - DATE LIBRARY
// // - MOMENT.JS - DATE LIBRARY
// // - MOMENT.JS - DATE LIBRARY
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//////////////////////////////////   Lecture 178 - INTERNATIONALIZING DATES
// //
// //
// //
// //
// //
// // so Javascript has a NEW INTERNATIONALIZATION API
// // what this basically does is, it allows us to convert STRINGS and NUMBERS to the respective langauage of a PARTICULAR FORMAT
// // so with this NEW API, we can make our application support different languages
// //
// // SYNTAX -
// // Intl.DateTimeFormat('locale').format(dateToBeFormatted)
// //
// // LOCALE basically means which country and language format do you want
// const test1 = new Date();
// console.log(test1);
// const test2 = Intl.DateTimeFormat('eg-UK').format(test1);
// // here we can try OTHER locale like en-US or ar-SY(arabic, SYRIA) or en-IN (english, INDIA)
// // they KEY thing here is to NOT define the LOCALE MANUALLY and GET IT FROM THE USERS BROWSER
// //
// console.log(test2);
// // but this RETURNS only the DATE
// // we can also RETURN the time, we have to pass an OBJECT to the DateTimeFormat() FUNCTION
// // inside the object we can specify whatever the fuck we want
// const test3 = new Date();
// console.log(test3);
// const options = {
//   hour: 'numeric',
//   minute: 'numeric',
//   day: 'numeric',
//   month: 'long',
//   year: '2-digit',
//   weekday: 'long',
//   // here we can also write SHORT - Mon
//   // here we can also write NARROW - M
// };
// const test4 = Intl.DateTimeFormat('en-UK', options).format(test3);
// console.log(test4);
// //
// // we should set the locale from the USERS BROWSER
// const locale = navigator.language;
// console.log(locale);
// //
// const test5 = new Date();
// console.log(test5);
// const options2 = {
//   hour: 'numeric',
//   minute: 'numeric',
//   day: 'numeric',
//   month: 'long',
//   year: '2-digit',
//   weekday: 'long',
//   // here we can also write SHORT - Mon
//   // here we can also write NARROW - M
// };
// const test6 = Intl.DateTimeFormat('hi-us', options2).format(test5);
// // as you can see, now the variable LOCALE receives the locale from the USERS browser
// console.log(test6);
// //
// // you can read the DOCUMENTATION by gooogling - mdn INTL
//
//
//
//
//
//
//
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//////////////////////////////////   Lecture 179 - INTERNATIONALIZATION OF NUMBERS
// //
// //
// //
// //
// //
// // just like INTERNATIONALIZATION of Dates, we can also INTERNATIONALIZE numbers
// // SYNTAX
// // new Intl.NumberFormat('locale')
// // this is a FORMATTER
// // on this we call .Format(numberToBeFormatted)
// // putting this together we get a formatted number in the FORMATTING specified by us
// // new Intl.NumberFormat('locale').format(numberToBeFormatted)
// const num = 2138731.234;
// console.log(
//   'US Ka Chutiya Formatting:',
//   new Intl.NumberFormat('en-US').format(num)
// );
// console.log(
//   'UK Ka Chutiya Formatting:',
//   new Intl.NumberFormat('en-GB').format(num)
// );
// console.log(
//   'GERMANY Ka Chutiya Formatting:',
//   new Intl.NumberFormat('de-DE').format(num)
// );
// console.log(
//   'SYRIA Ka Chutiya Formatting:',
//   new Intl.NumberFormat('ar-SY').format(num)
// );
// console.log(
//   'India Ka BEST Formatting:',
//   new Intl.NumberFormat('en-IN').format(num)
// );
// // we can also get locale from the browser
// console.log(navigator.language, '\n');
// console.log(
//   'Browser  ka  Formatting:',
//   new Intl.NumberFormat(navigator.language).format(num),
//   '\n \n'
// );
// // like Dates - we can also pass an OBJECT to the formatter
// // there are a fuck ton of units we can use
// // read the documentation to see what all units are available
// const options2 = {
//   style: 'currency',
//   unit: 'mile-per-hour',
//   currency: 'EUR',
//   // useGrouping: false,
//   // alternate unit options which exist - CELSIUS
//   // say if we want to show PERCENTAGE
//   // then we just define - style : 'percent', then the unit is completely ignored
//   //
//   //
//   // // // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP
//   // // // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP // PIMP
//   //
//   //
//   // style option are as follows - STYLE - UNIT, PERCENT OR CURRENCY
//   // if we use CURRENCY then the unit is completely ignore but then we have to define the currency
//   // we ALWAYS have to define the currency and CANNOT be implied from the LOCALE cause one can see EUROS even when in US
//   //
//   // useGrouping: true/false -- this is basically whether you want commas seperating your numbers or not
//   // if you do, then set it to true,,,,, else set it to false
// };
// //
// // adding options object to our formatter
// console.log(
//   'US Ka Chutiya Formatting:',
//   new Intl.NumberFormat('en-US', options2).format(num)
// );
// console.log(
//   'UK Ka Chutiya Formatting:',
//   new Intl.NumberFormat('en-GB', options2).format(num)
// );
// console.log(
//   'GERMANY Ka Chutiya Formatting:',
//   new Intl.NumberFormat('de-DE', options2).format(num)
// );
// console.log(
//   'SYRIA Ka Chutiya Formatting:',
//   new Intl.NumberFormat('ar-SY', options2).format(num)
// );
// console.log(
//   'India Ka BEST Formatting:',
//   new Intl.NumberFormat('en-IN', options2).format(num)
// );
// // we can also get locale from the browser
// console.log(navigator.language);
// console.log(
//   'Browser  ka  Formatting:',
//   new Intl.NumberFormat(navigator.language, options2).format(num)
// );
// //
// //
// // fuck yeah, lets impliment this shizz
// //
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//////////////////////////////////   Lecture 180 ---- TIMERS SET-TIMEOUT & SET-INTERVAL
// //
// //
// //
// //
// // we have 2 kind of timers
// // 1) SET -TIMEOUT timer runs just ONCE after a defined time
// // 2) SET -INTERVAL timer - keeps running forever UNTIL we STOP it
// //
// // syntax
// // setTimeout ((callBackFunction) , nmumber of seconds passsed since TIME STAMP)
// //
// setTimeout(() => console.log('cocaine is bad'), 4000);
// console.log('waiting...');
// // please understand that when we set a timer, the execution of the rest of the code continues
// // in above example, the console logg of waiting is after timer but it comes first
// //
// // so you can see that the set timeout has 2 arguements, but how to we pass more arguements into the function
// // the third arguement becomes the first arguement which is passed into the function ,,,, and 4th becomes second and so on and so on
// // example
// setTimeout(
//   (ing1, ing2) =>
//     console.log(`cocaine is bad and so is ${ing1} but shanddar is ${ing2}`),
//   7000,
//   'olive',
//   'chickun'
// );
// console.log('waiting...');
// // so when we set a timer, and before the timer expires, we have an option to CANCEL the timer
// // this is how - so we can store the result of the timer function in a variable
// // and later set an IF or other condition, and then use the function clearTimeout() function and in its arguements we pass the name of the variable which stores the timer function result

// const ingriedents = ['olive', 'chickun'];
// const chomuTimer = setTimeout(
//   (ing1, ing2) =>
//     console.log(
//       `cocaine is a bad bad thing chomu and so is ${ing1} but shanddar is ${ing2}`
//     ),
//   9000,
//   ...ingriedents
// );
// console.log('waiting...');
// //
// // as you can see below, we set a condition, if its true, then to CANCEL the TIMER
// if (ingriedents.includes('olive')) {
//   clearTimeout(chomuTimer);
// }
// //
// //
// // in setTimeout FUNCTION - we are able to run a call back function AFTER a set time
// // the call back function runs ONLY ONCE
// // what if we want to run a function every 5 seconds, and basically RUN it OVER AND OVER AGAIN
// //
// //
// // for this we USE -
// // SET INTERVAL FUNCTION
// // syntax
// // setInterval(function(){functionLogic},timeInterval in which the function is to be repeated over and over again)
// // this can be very useful to make a clock
// // example below basically shows a a clock in the console
// // go through it mother fucker
// //
// setInterval(function () {
//   const options = {
//     hour: 'numeric',
//     minute: 'numeric',
//     day: 'numeric',
//     second: 'numeric',
//     month: 'long',
//     year: '2-digit',
//     weekday: 'long',
//   };
//   const date = new Date();
//   console.log(Intl.DateTimeFormat(navigator.language, options).format(date));
// }, 1000);
// //
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//////////////////////////////////   Lecture 181 - IMPLEMENTING USER LOGOUT TIMER
//
//
//
// const userLogoutTimer = function () {
//   let time = 10;
//   const intervalTimer = setInterval(function () {
//     labelTimer.textContent = time;
//     time--;
//     if (time === 0) {
//       labelWelcome.textContent = `Logged Out, BIYATCH ${
//         currentAccount.owner.split(' ')[0]
//       }`;
//       containerApp.style.opacity = 0;

//       // Clear input fields
//       inputLoginUsername.value = inputLoginPin.value = '';
//       inputLoginPin.blur();
//       clearTimeout(intervalTimer);
//     }
//   }, 1000);
//   intervalTimer;
//   time = 10;
//   //time = 20;
// };
//
//
//
//
//
//
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
console.log('hello welcome back');
console.log('testing commit and push 28april2026');
//
//
console.log('testing live server now');
//
console.log('live-server testing root folder 1');
//
// test 3
// cl
console.log('testing on new macbook and vscode update');
// test3
//
console.log('testing gitupload1');
//

console.log('testing version 1');
// finally complete behenchod
console.log('finally completed beti chod');
//
console.log('live server testing123');
//
console.log('live server testing and testing upload to github');
//
