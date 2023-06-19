'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
};

const accounts = [account1, account2, account3, account4];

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
/////////////////////////////////////////////////
// LECTURES

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// /////////////////////////////////////////////////
// //
// //
// //
// //
// //
// //
// //
// // /////////////////////       Lecture 142 ------ Simple Array Methods
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// // arrays are objects and we can call methods on them
// // methods are like functions which are called on objects
// //
// //
// //
// //
// let arr = ['a', 'b', 'c', 'd', 'e'];
// //
// //
// //  SLICE METHOD
// // using the slice method, we can take part of the array out, without affecting the ORIGINAL array
// // syntax for slice = nameOfArray.slice(indexNumber of the array at which slice should START , indexNumber of the array at which SLICE should STOP)
// // if we use the begin parameter with a negative sign, it will start slicing the arry from the end
// // so remember if the beign parameter is -1, this means the last element of ANY array
// // the slice method DOES NOT mutate the original array and it returns a NEW array
// console.log(arr.slice(2));
// console.log(arr);
// console.log(arr.slice(2, 4));
// console.log(arr.slice(-2));
// console.log(arr.slice(-1));
// console.log(arr.slice(1, -2));
// // in the above line, the extraction starts from index 1, but the end parameter is negative, so this means it extracts everything from the array except the last 2 elements
// console.log(arr.slice(1, -1));
// // the end parameter being -1 means it will extract everything except the last element in the array
// //
// // a KEY thing to remember is that we can use the slice method to create a SHALLOW copy of any array
// // what is a  SHALLOW copy?
// console.log(arr.slice());
// // we can also do this using the spread operator
// console.log([...arr]);
// //
// //
// // SPLICE METHOD
// //
// // splice is smiilar to slice method BUT splice MUTATES THE ORIGINAL ARRAY
// console.log(arr.splice(2));
// console.log(arr);
// // as you can see splice method is basically used to delete things from an array
// // splice method is used a lot to REMOVE THE LAST ENTRY OF AN ARRY
// console.log(arr.splice(-1));
// console.log(arr);
// // SPICE METHOD SYNTAX
// // nameOfArray.splice(indexNumberFromWhereToStartSplice, NumberOfElementsToBeCutFromTheArray);
// // nameOfArray.splice(start, deleteCount);
// //
// //
// // REVERSE METHOD
// arr = ['a', 'b', 'c', 'd', 'e'];
// const arr2 = ['j', 'i', 'h', 'g', 'f'];
// console.log(arr.reverse());
// console.log(arr2.reverse());
// // it is very IMPORTANT to remember that reverse method DOES MUTATE the original ARRAY
// console.log(arr);
// console.log(arr2);
// // we logg the original ARRAYS here and see that the original ARRAYS have been mutated
// //
// //
// // CONCAT method
// // this method is used to basically join two seperate arrays
// const concatDemo = arr.concat(arr2);
// console.log(concatDemo);
// // CONCAT method DOES NOT mutate any of the original arrays
// // we can also join two arrays using the spread operator
// // joining two arrays using spread operator
// console.log([...arr, ...arr2]);
// // using the spread operator, also does not MUTATE any of the original arrays
// //
// //
// // JOIN method
// console.log(concatDemo.join(' - '));
// // join mehtod returns a STRING
// // join method syntax
// // nameOfArray.join ('what you want to seperate each of the elements of the array')
// // remember this method RETURNS A STRING
// //
// //
// //
// //
// //
// //
// //
// ///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
// //
// //
// //
// //
// //
// //
// //
// //
// /////////////////////////////////////////////////
// //
// //
// //
// //
// //
// //
// //
// // /////////////////////       Lecture 143 ------ Array - the new AT method
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// const arr = [23, 11, 7];
// console.log(arr[0]);
// // here we can see which element is present at the 0 index of the array ARR
// console.log(arr.at(0));
// // the AT method does the same thing and we can extract an element of the array at a particular position
// // AT SYNTAX
// // nameOfArray.at(positionOfArrayWhichIsToBeExtracted
// //
// // to get the last element of an array
// console.log(arr[arr.length - 1]);
// console.log(arr.slice(-1)[0]);
// // but now using AT method we can do this more easily
// console.log(arr.at(-1));
// // so in using the method AT, we can use negative values to start counting from behind
// // the reason we use the AT method, is because we can do METHOD CHAINING
// //
// // VERY IMPORTANT - the AT method also works on STRINGS
// const stringTest = 'abcdefg';
// console.log(stringTest.at(2));
// console.log(stringTest.at(4));
// console.log(stringTest.at(-1));
// console.log('iski ma ka bhosada'.at(-1));
// console.log('iski ma ka bhosada'.at(2));
// //
// //
// //
// //
// //
// //
// //
// ///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
// //
// //
// //
// //
// //
// //
// //
// //
/////////////////////////////////////////////////
//
//
//
//
//
//
//
// /////////////////////       Lecture 144 ------ Looping Arrays - For Each method
//
//
//
//
//
//
//
//
//
//
// //
//
//
//
//
//
//
//
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
//
//
//
//
//
//
//
//
