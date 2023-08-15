'use strict';

// /////////////////////////////////////////////////
// /////////////////////////////////////////////////
// // BANKIST APP

// // Data
// const account1 = {
//   owner: 'Jonas Schmedtmann',
//   movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
//   interestRate: 1.2, // %
//   pin: 1111,
// };

// const account2 = {
//   owner: 'Jessica Davis',
//   movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
//   interestRate: 1.5,
//   pin: 2222,
// };

// const account3 = {
//   owner: 'Steven Thomas Williams',
//   movements: [200, -200, 340, -300, -20, 50, 400, -460],
//   interestRate: 0.7,
//   pin: 3333,
// };

// const account4 = {
//   owner: 'Sarah Smith',
//   movements: [430, 1000, 700, 50, 90],
//   interestRate: 1,
//   pin: 4444,
// };

// const accounts = [account1, account2, account3, account4];

// // Elements
// const labelWelcome = document.querySelector('.welcome');
// const labelDate = document.querySelector('.date');
// const labelBalance = document.querySelector('.balance__value');
// const labelSumIn = document.querySelector('.summary__value--in');
// const labelSumOut = document.querySelector('.summary__value--out');
// const labelSumInterest = document.querySelector('.summary__value--interest');
// const labelTimer = document.querySelector('.timer');

// const containerApp = document.querySelector('.app');
// const containerMovements = document.querySelector('.movements');

// const btnLogin = document.querySelector('.login__btn');
// const btnTransfer = document.querySelector('.form__btn--transfer');
// const btnLoan = document.querySelector('.form__btn--loan');
// const btnClose = document.querySelector('.form__btn--close');
// const btnSort = document.querySelector('.btn--sort');

// const inputLoginUsername = document.querySelector('.login__input--user');
// const inputLoginPin = document.querySelector('.login__input--pin');
// const inputTransferTo = document.querySelector('.form__input--to');
// const inputTransferAmount = document.querySelector('.form__input--amount');
// const inputLoanAmount = document.querySelector('.form__input--loan-amount');
// const inputCloseUsername = document.querySelector('.form__input--user');
// const inputClosePin = document.querySelector('.form__input--pin');

// /////////////////////////////////////////////////
// /////////////////////////////////////////////////
// // LECTURES

// const currencies = new Map([
//   ['USD', 'United States dollar'],
//   ['EUR', 'Euro'],
//   ['GBP', 'Pound sterling'],
// ]);

// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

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
// //
// //
// //
// //
// //
// //
// //
// // /////////////////////       Lecture 144 ------ Looping Arrays - For Each method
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
// // we have earlier learnt how to LOOP over arrays using the FOR OF way
// // but the FOR EACH way is fundamentally different
// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
// //
// // reminder what .entries method does
// const entriesTest = [123, 12, 34, 12, 45, 23, 89, 424, 24];
// const entriesLog = entriesTest.entries();
// console.log(entriesLog);
// //
// // the FOR OF way is shown in an example below
// // REMEMBER that in the FOR OF looping way, we can use CONTINUE or BREAK to breakout of the loop
// // lets loop over using the FOR OF way
// //for (const movement of movements) {
// for (const [i, movement] of movements.entries()) {
//   // in the FOR OF way, we could also use a counter of each iteration by using the .entries method
//   if (movement > 0) {
//     console.log(`the client depositted ${movement} money , iteration ${i + 1}`);
//   } else {
//     console.log(
//       `the client withdrew ${Math.abs(movement)} money, iteration ${i + 1}`
//     );
//     // Math.abs() - this basically takes the absolute value and removes the positive or negative sign of the number
//   }
// }
// console.log('for of loop ending');
// console.log('--------forEach looping starts---------');

// // forEach method - loops over the array
// // forEach SYNTAX
// // nameOfArray.forEach(function(currentElementOfTheArray){})
// // the forEach method calls back the call back function over EACH ITERATION that the loop runs over the ARRAY
// // the forEach method loops over the ARRAY
// // in the call back function the forEach method - the CURRENT ELEMENT of the array will be passed as ARGUMENTS in the callback function
// // REMEMBER in the forEach method, we cannot break out of the method using CONTINUE or BREAK keywords
// //
// //
// // as you can see the method forEach is basically a HIGHER ORDER FUNCTION
// movements.forEach(function (movement, index, array) {
//   // we know that forEach method calls the callback function on each iteration and passes the current element of the iteration into the function as arguements
//   // BUT BUT BUT the forEach method also passes into the function - the current element + the index number of the element + the entire array
//   // so forEach the SYNTAX -
//   // nameOfArray.forEach(function(currentElementOfIteration, indexNumberOfCurrentElement, entireArray))
//   // the name of each of the above is NOT IMPORTANT which are passed as arguements
//   // BUT the order in which they are passed as arguements IS VERY IMPORTANT
//   if (movement > 0) {
//     console.log(
//       `the client depositted ${movement} money, current index ${
//         index + 1
//       } & the full arrays is ${array}`
//     );
//   } else {
//     console.log(
//       `the client withdrew ${Math.abs(movement)} money, current index ${
//         index + 1
//       } & the full arrays is ${array}`
//     );
//   }
// });

// //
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
// //
/////////////////////////////////////////////////
// //
// //
// //
// //
// //
// //
// //
// // /////////////////////       Lecture 145 ------ forEach method - for MAPS AND SETS
// //
// //
// //
// //
// //
// //
// //
// //
// //
// // forEach method can also be applied to MAPS and SETS
// //
// // forEach method syntax and operation on MAPS
// //
// const currencies = new Map([
//   ['USD', 'United States dollar'],
//   ['EUR', 'Euro'],
//   ['GBP', 'Pound sterling'],
// ]);
// // so you can see the above is a MAP
// // a may is an object which holds and array of arrays
// // the first element in position zero of the MAP, is the KEY, and the second element is the VALUE
// // example - USD is the KEY, United States dollar is the VALUE
// // so we can also call the forEach method on the MAP

// // currencies.forEach(function () {});
// // forEach syntax for MAPS -
// // currencies.forEach(callBackFunction(arguement1 - is the current VALUE of the interation, arguement 2 - is the KEY of the map, arguement3 - is the entire MAP){})
// currencies.forEach(function (value, key, entireMap) {
//   console.log(`key is: ${key} ,and value is: ${value} `);
// });
// //
// // forEach method syntax and operation on SETS
// //
// // the IMPORTANT THING about a SET is that, it STORES ONLY UNIQUE VALUES
// // a SET does not have a key for its elements
// // a SET does not have indexes of its elements
// // SET SYNTAX
// // const nameOfSet = new Set([anything here which is an iterable - hence an ARRAY , STRING, anything which can be iterated on])
// //
// //
// const currenciesUnique = new Set([
//   'USD',
//   'GBR',
//   'RUPEE',
//   'USD',
//   'RUB',
//   'EUR',
//   'POU',
// ]);
// console.log(currenciesUnique);
// currenciesUnique.forEach(function (value, key, entireMap) {
//   console.log(`key is: ${key} ,and value is: ${value} `);
//   // as you can see in the output of this CL
//   // the SET does not have any KEY
//   // the SET does not have any indexes for its elements
// });
// // it is important to understand the forEach when used on SETS, it does not have a KEY or an INDEX
// // BUTTTTTT it is still passed into the arguements because the METHOD wanted to be kept standard
// // so the forEach SYNTAX in the same when used in MAPS, ARRAYS or even SETS
// // The same 3 arguements are always passed into the call back function whenever the forEach method calls it
// //
// //
// // using an underscore in JAVASCRIPT means a THROWAWAY variable
// // so instead of using KEY, we cam just WRITE _ in the arguements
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
// ///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
// //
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
// /////////////////////       Lecture 146 ------ PROJECT BANKIST APP
//
//
//
//
//
//
//
//
//
// why are we using Objects for the accounts and NOT MAPS
// mostly we  want to think we are receiving this data from WEB-APIs
// and most of the time when we receive data from WEB-API , it is generally in the FORM of OBJECTs
// hence we wanted to resemble most real life situations
//
// the Bankist app -
// there are so many files involved a project
// you have logo and icon files which will probably get re - used
// in the script file, we have already selected a lot of the elements
// and you should also go through the index.html and the style.css file
//
//
//
//
//
//
//
//
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
// //
// //
// //
// //
// //
// //
// //
// // /////////////////////       Lecture 147  ------ PROJECT BANKIST APP STARTING WORK
// //
// //
// //
// //
// //
// //
// //
// const account1 = {
//   owner: 'Jonas Schmedtmann',
//   movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
//   interestRate: 1.2, // %
//   pin: 1111,
// };

// const account2 = {
//   owner: 'Jessica Davis',
//   movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
//   interestRate: 1.5,
//   pin: 2222,
// };

// const account3 = {
//   owner: 'Steven Thomas Williams',
//   movements: [200, -200, 340, -300, -20, 50, 400, -460],
//   interestRate: 0.7,
//   pin: 3333,
// };

// const account4 = {
//   owner: 'Sarah Smith',
//   movements: [430, 1000, 700, 50, 90],
//   interestRate: 1,
//   pin: 4444,
// };

// const accounts = [account1, account2, account3, account4];

// // Elements
// const labelWelcome = document.querySelector('.welcome');
// const labelDate = document.querySelector('.date');
// const labelBalance = document.querySelector('.balance__value');
// const labelSumIn = document.querySelector('.summary__value--in');
// const labelSumOut = document.querySelector('.summary__value--out');
// const labelSumInterest = document.querySelector('.summary__value--interest');
// const labelTimer = document.querySelector('.timer');
// // you should pay attension to NAMING the elements
// // we have 4/5 broad categories - LABELS, APP , MOVEMENTS , BUTTONS , INPUTS
// // the reason we do this = storing them in a variable
// // so we can use it freely instead of always writing document.querySelector

// const containerApp = document.querySelector('.app');
// const containerMovements = document.querySelector('.movements');

// const btnLogin = document.querySelector('.login__btn');
// const btnTransfer = document.querySelector('.form__btn--transfer');
// const btnLoan = document.querySelector('.form__btn--loan');
// const btnClose = document.querySelector('.form__btn--close');
// const btnSort = document.querySelector('.btn--sort');

// const inputLoginUsername = document.querySelector('.login__input--user');
// const inputLoginPin = document.querySelector('.login__input--pin');
// const inputTransferTo = document.querySelector('.form__input--to');
// const inputTransferAmount = document.querySelector('.form__input--amount');
// const inputLoanAmount = document.querySelector('.form__input--loan-amount');
// const inputCloseUsername = document.querySelector('.form__input--user');
// const inputClosePin = document.querySelector('.form__input--pin');

// const currencies = new Map([
//   ['USD', 'United States dollar'],
//   ['EUR', 'Euro'],
//   ['GBP', 'Pound sterling'],
// ]);

// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// // so we can write our code in the GLOBAL SCOPE or CONTEXT but that is BAD coding practise
// // so the best approach is to write a function, and let it do all the work
// // so we wrire a function which we make it work to DISPLAY all the movements

// const displayMovements = function (movements) {
//   // it is always better to pass the required data into a function,
//   // rather than let the execution happen in the global context using GLOBAL variables
//   //
//   // we want to empty all the previous data that is present in the movements container
//   containerMovements.innerHTML = '';
//   //
//   //
//   // this is like setting the text content of an object
//   // earlier we used to use .textContent
//   // .innerHTML = what is does is, it basically retains all the REQUIRED HTML tags
//   // .innerHTML = is also used to basically read the data there and then take some action
//   movements.forEach(function (mov, index) {
//     // forEach SYNTAX
//     // nameOfArray.forEach(function (currentIterationElement, indexOfTheCurrent Iteration)){}
//     //
//     // console.log(mov, index);
//     //
//     // now the difficult part, cause for every iteration, we want to create the HTML code to display the movement
//     // so we can go to the console and see the current movement tab and what is the class and other details
//     //
//     const type = mov > 0 ? 'deposit' : 'withdrawal';
//     //
//     const html = `
//     <div class="movements__row">
//     <div class="movements__type movements__type--${type}">${
//       index + 1
//     } ${type}</div>
//     <div class="movements__value">${mov}€</div>
//     </div>;`;
//     //
//     // you can see above that we have created our required HTML template
//     // but we need to find a way to add this HTML to our webpage
//     // so we need to attach this, into the MOVEMENTS ELEMENT
//     // and to do that we use a METHOD called insertAdjecentHTML
//     // .insertAdjacentHTML is the METHOD
//     // SYNTAX = .insertAdjacentHTML(position, text)
//     //
//     // we need to attach this to a particular class in HTML file
//     // we select a particular CLASS by using document.querySelector
//     containerMovements.insertAdjacentHTML('afterbegin', html);
//     // whenever you want to see syntax and what the ARGUEMENTS for a METHODs are, you should write MDN .insertAdjacentHTML
//     // afterbegin - this means that after the tag starts, the insertion will start
//     // before end - what happens - each new element will simply be added after the PREVIOUS one, so AT THE END of the container
//     //  that is basically after all the child elements are already in there
//     // hence the order of would be REVERSED
//     // hence we use ATERBEGIN - so that any new element will be APPENDED
//     // so the new data will be the latest addition and the other children will be pushed lower
//   });
// };
// displayMovements(account1.movements);
// // we called the above function, and pass the data of a particular account into it
// //
// //we  can use console.log to see what all is present inside the document
// console.log(containerMovements.innerHTML);
// // so above here, we are just READING the .innerHTML and logging it to the console
// //
// //
// //
// //
// //
// //
// //
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
//
//
//
//
//
//
//
//
//
/////////////////////////////////////////////////
// //
// //
// //
// //
// //
// //
// //
// // /////////////////////       Lecture 148 ------ CODING CHALLENEGE 1
// //
// //
// //
// //
// //
// //
// //
// //
// //
// ///////////////////////////////////////
// // Coding Challenge #1
// /*
// Julia and Kate are doing a study on dogs. So each of them asked 5 dog owners about their dog's age, and stored the data into an array (one array for each). For now, they are just interested in knowing whether a dog is an adult or a puppy. A dog is an adult if it is at least 3 years old, and it's a puppy if it's less than 3 years old.

// Create a function 'checkDogs', which accepts 2 arrays of dog's ages ('dogsJulia' and 'dogsKate'), and does the following things:

// 1. Julia found out that the owners of the FIRST and the LAST TWO dogs actually have cats, not dogs! So create a shallow copy of Julia's array, and remove the cat ages from that copied array (because it's a bad practice to mutate function parameters)
// 2. Create an array with both Julia's (corrected) and Kate's data
// 3. For each remaining dog, log to the console whether it's an adult ("Dog number 1 is an adult, and is 5 years old") or a puppy ("Dog number 2 is still a puppy 🐶")
// 4. Run the function for both test datasets

// HINT: Use tools from all lectures in this section so far 😉

// TEST DATA 1: Julia's data [3, 5, 2, 12, 7], Kate's data [4, 1, 15, 8, 3]
// TEST DATA 2: Julia's data [9, 16, 6, 8, 3], Kate's data [10, 5, 6, 1, 4]

// GOOD LUCK 😀
// */
// //
// //
// //
// // test data1
// //const juliaData = [3, 5, 2, 12, 7];
// //const kateData = [4, 1, 15, 8, 3];
// //TEST DATA 2
// const juliaData = [9, 16, 6, 8, 3];
// const kateData = [10, 5, 6, 1, 4];
// //
// const dogsKate = kateData;

// const checkDogs = function (array1, array2) {
//   console.log(array1);
//   const dogsJulia = array1.slice(1);
//   dogsJulia.splice(-1);
//   dogsJulia.splice(-1);
//   console.log(dogsJulia);
//   const finalDogList = dogsJulia.concat(array2);
//   finalDogList.forEach(function (dog, index, arrayFL) {
//     console.log(
//       dog >= 3
//         ? `Dog Number ${index + 1} is a Full grown dog`
//         : `Dog Number ${index + 1} is a Still a puppy 🐶`
//     );
//   });
// };
// checkDogs(juliaData, kateData);
// //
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
// //
/////////////////////////////////////////////////
//
//
//
//
//
//
//
// /////////////////////       Lecture 149 ------ ARRAY DATA TRANSFORMATION
//
//
//
//
//
//
//
//
//
// there are 3 methods which are used in array which we use to transform that data we receive from 1 array
// so basically these are methods we use to create new arrays by transforming other arrays
//
//

// MAPS -
//
// in maps its another method which we can use to loop over arrays
// the main difference is that it creates a new array as it loops over the array
// so like forEach the MAP method loops over the array BUT it stores the result of the operation performed on each iteration into a new array
// HENCE the name MAP - as it maps each iteration after being transformed into a new ARRAY
// an example would be, to loop over an array and in each iteration, it multiplies the element by 2
// the result is then stored into a new array
//
// the forEach method just allows us to do some work with each element of the array
// but MAP method builds us a new array and stores the result of performing an operation on each element
//
//
//
// FILTER
//
// so filter also loops over the array and then it checks for a particular conidition
// then if the condition is satisfied, it stores the result into a new ARRAY
// it filters the elements of the original array, and stores all the elements which the condition is true, is included in the new array
// example
// filter all elements of an array which is greater than 2
//
//
//
// REDUCE
// this reduces the array
// example - add all values of the array
// and store the result into one array
// this is like a snowball effect, so what happens is that it creates an accumulator variable and keeps adding all the elemtns of the array into that new variable and then store that into an array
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
//
/////////////////////////////////////////////////
// //
// //
// //
// //
// //
// //
// //
// // /////////////////////       Lecture 150 ------ The MAP method
// //
// //
// //
// //
// //
// //
// //
// //
// // map method returns a new array and hence it should be stored in a variable
// // the MAP METHOD returns a new array and DOES NOT mutate the original array
// const movemento = [200, 450, -400, 3000, -650, -130, 70, 1300];
// const euroToUsd = 1.1;
// // syntax of MAP METHOD is a lot like forEach
// // the map method, calls a function and the current iteration is passed into the function as arguements
// const movementoUSD = movemento.map(function (movo) {
//   return movo * euroToUsd;
//   // the above line of code can also be written using an ARROW FUNCTION
//   // why? BECAUSE its ONE line of code
//   // so arrow function line would be like
//   // const movementoUSD = movemento.map(movo=> movo*euroToUsd);
// });
// console.log(movemento);
// console.log(movementoUSD);
// //
// // the above example can also be done using a For OF loop
// // but that will mean we are creating the array on our own, in each iteration
// // the above method using call back function and makes it create the array
// const movementos = [200, 450, -400, 3000, -650, -130, 70, 1300];
// const movementosUSD = [];
// for (const movo2 of movementos) movementosUSD.push(movo2 * euroToUsd);
// console.log(movementos);
// console.log(movementosUSD);
// //const movementosUSDeg = for ( movementos of (movo2){ movo2*euroToUsd})
// //
// //
// //
// //
// //
// const movementoss = [200, 450, -400, 3000, -650, -130, 70, 1300];
// const movementoUSD2 = movemento.map(movo3 => {
//   if (movo3 >= 0) {
//     return `you Depositted ${Math.trunc(movo3 * euroToUsd)} in EUROS\n`;
//   } else {
//     return `you Withdrew ${Math.trunc(Math.abs(movo3 * euroToUsd))} in EUROS\n`;
//   }
//   // THIS IS IMPORTANT
//   // we should remember that we can have more than 2 RETURN statements inside 1 function
// });
// console.log(movementoss);
// movementoUSD2.forEach(function (movo4, i) {
//   console.log(`${i + 1} : ${movo4} \n`);
// });
// console.log(' chal gandu1');
// //
// //
// //
// // BAND CHOD AUR BHI SIMPLE KAR SAKTE HAI ABOVE CODE KO
// // USING a ternary operator
// // so we build the string using only one line
// //
// //
// const movementoss2 = [200, 450, -400, 3000, -650, -130, 70, 1300];
// const movementoUSD4 = movementoss2.map(
//   (movo5, i) =>
//     `${i + 1} : you ${
//       movo5 >= 0 ? 'depositted' : 'withdrew'
//     } in EURPS ${Math.trunc(Math.abs(movo5))} `
// );
// console.log(movementoUSD4);
// movementoUSD4.forEach(function (movo5, i) {
//   console.log(`${movo5} \n`);
// });
// console.log(' chal gandu2');
// //
// //
// //
// //
// //
// //
// //
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
/////////////////////////////////////////////////
//
//
//
//
//
//
//
// /////////////////////       Lecture 151 ------ Computing Usernames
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
//
//
//
//
//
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
// you should pay attension to NAMING the elements
// we have 4/5 broad categories - LABELS, APP , MOVEMENTS , BUTTONS , INPUTS
// the reason we do this = storing them in a variable
// so we can use it freely instead of always writing document.querySelector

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

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

// so we can write our code in the GLOBAL SCOPE or CONTEXT but that is BAD coding practise
// so the best approach is to write a function, and let it do all the work
// so we wrire a function which we make it work to DISPLAY all the movements
//
//
//
//
//
// DISPLAY MOVEMENTS FUNCTION
//
const displayMovements = function (movements, sorted = false) {
  // it is always better to pass the required data into a function,
  // rather than let the execution happen in the global context using GLOBAL variables
  //
  const movs = sorted
    ? currentAccount.movements.slice().sort((a, b) => a - b)
    : currentAccount.movements;
  // we want to empty all the previous data that is present in the movements container
  containerMovements.innerHTML = '';
  //
  //
  // this is like setting the text content of an object
  // earlier we used to use .textContent
  // .innerHTML = what is does is, it basically retains all the REQUIRED HTML tags
  // .innerHTML = is also used to basically read the data there and then take some action
  movs.forEach(function (mov, index) {
    // forEach SYNTAX
    // nameOfArray.forEach(function (currentIterationElement, indexOfTheCurrent Iteration)){}
    //
    // console.log(mov, index);
    //
    // now the difficult part, cause for every iteration, we want to create the HTML code to display the movement
    // so we can go to the console and see the current movement tab and what is the class and other details
    //
    const type = mov > 0 ? 'deposit' : 'withdrawal';
    //
    const html = `
    <div class="movements__row">
    <div class="movements__type movements__type--${type}">${
      index + 1
    } ${type}</div>
    <div class="movements__value">${mov}€</div>
    </div>;`;
    //
    // you can see above that we have created our required HTML template
    // but we need to find a way to add this HTML to our webpage
    // so we need to attach this, into the MOVEMENTS ELEMENT
    // and to do that we use a METHOD called insertAdjecentHTML
    // .insertAdjacentHTML is the METHOD
    // SYNTAX = .insertAdjacentHTML(position, text)
    //
    // we need to attach this to a particular class in HTML file
    // we select a particular CLASS by using document.querySelector
    containerMovements.insertAdjacentHTML('afterbegin', html);
    // whenever you want to see syntax and what the ARGUEMENTS for a METHODs are, you should write MDN .insertAdjacentHTML
    // afterbegin - this means that after the tag starts, the insertion will start
    // before end - what happens - each new element will simply be added after the PREVIOUS one, so AT THE END of the container
    //  that is basically after all the child elements are already in there
    // hence the order of would be REVERSED
    // hence we use ATERBEGIN - so that any new element will be APPENDED
    // so the new data will be the latest addition and the other children will be pushed lower
  });
};
//displayMovements(account1.movements);

// we called the above function, and pass the data of a particular account into it
//
//we  can use console.log to see what all is present inside the document
//console.log(containerMovements.innerHTML);
// so above here, we are just READING the .innerHTML and logging it to the console
//
//
//
//
//
//
// DISPLAY BALANCE FUNCTION
//
const calcDisplayBalance = function (acc) {
  acc.balance = acc.movements.reduce(function (acc, curr) {
    //console.log(acc);
    return (acc += curr);
  }, 0);
  labelBalance.textContent = `${acc.balance} €`;
  // THE LINe above basically sets the value value to the RESULT of the calculation
  // in HTML we use label wherever we need to use TEXT to display something
};
//
//calcDisplayBalance(account1.movements);
//
//
//
//
// DISPLAYING SUMMARY FUNCTION
//
const displaySummary = function (account) {
  const income = account.movements
    .filter(curr => curr > 0)
    .reduce((acc, deposits) => (acc = acc + deposits));
  labelSumIn.textContent = `${income} €`;
  const out = account.movements
    .filter(curr => curr < 0)
    .reduce((acc, curr) => (acc = acc + curr), 0);
  labelSumOut.textContent = `${Math.abs(out)} €`;
  const interest = account.movements
    .filter(curr => curr > 0)
    .map(curr => (curr * account.interestRate) / 100)
    .filter(curr => curr >= 1)
    .reduce((acc, curr) => (acc = acc + curr), 0);
  labelSumInterest.textContent = `${interest} €`;
};
//
//displaySummary(account1.movements);
//
//
//
const createUserName = function (accs) {
  accs.forEach(function (user) {
    user.userName = user.owner
      .toLowerCase()
      .split(' ')
      .map(word => word.at(0))
      .join('');
  });
};
//const user = 'Steven Thomas Williams';
createUserName(accounts);
//console.log(accounts);
//
//
//
//
//
//

//
// UPDATE UI FUNCTION
//
const updateUI = function (acc) {
  // 2 - calculate balance & display balance
  calcDisplayBalance(acc);
  // 3 - calculate summary & display summary
  displaySummary(acc);
  // 4 - display movements
  displayMovements(acc.movements);
};
//
//
//
//
//
// - LOGIN FUNCTION
//
let currentAccount;
btnLogin.addEventListener('click', function (e) {
  // the below function PREVENTS THE FORM FROM SUBMITTING
  e.preventDefault();
  currentAccount = accounts.find(
    acc => acc.userName === inputLoginUsername.value
  );
  if (currentAccount?.pin === Number(inputLoginPin.value)) {
    //console.log(currentAccount);
    //console.log('JS HAI BSDK');
    // IF LOGIN CREDENTIALS ARE CORRECT THEN EXECUTE THE FOLLLOWING-
    // 1 - display UI and welcome message
    labelWelcome.textContent = `Welcome back Chommu ${
      currentAccount.owner.split(' ')[0]
    }`;
    containerApp.style.opacity = 100;
    //
    //
    //Clearing the input fields
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();
    // FUNCTION UPDATE UI
    updateUI(currentAccount);
  } else {
    console.log('No USER like this exists');
  }
});
//
//
//

// TRANSFER FUNCTION
//
//
btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputTransferAmount.value);
  const receiverAccount = accounts.find(
    acc => acc.userName === inputTransferTo.value
  );
  // doing the transfer
  receiverAccount?.movements.push(amount);
  currentAccount.movements.push(Number(-amount));

  console.log(amount);
  console.log(currentAccount);
  console.log(receiverAccount);
  //Clearing the input fields
  inputTransferAmount.value = inputTransferTo.value = '';
  if (
    amount > 0 &&
    receiverAccount &&
    currentAccount.balance >= amount &&
    currentAccount?.userName !== receiverAccount.userName
  ) {
    //UPDATE UI
    console.log('transfer valid');
    updateUI(currentAccount);
  } else {
    prompt('abbey chutiye awkaad mai reh');
  }
});
//
//
// LOAN FROM BANK FUNCTION
btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  const loanAmountRequested = Number(inputLoanAmount.value);
  if (
    loanAmountRequested > 0 &&
    currentAccount.movements.some(mov => mov >= loanAmountRequested * 0.1)
  ) {
    currentAccount.movements.push(loanAmountRequested);
    updateUI(currentAccount);
  } else {
    console.log('chal be gandu');
  }
  inputLoanAmount.value = '';
});
//
//
// CLOSE ACCOUNT FUNCTION
//
btnClose.addEventListener('click', function (e) {
  e.preventDefault();
  console.log('delete bhosidike');
  if (
    inputCloseUsername.value === currentAccount.userName &&
    Number(inputClosePin.value) === currentAccount.pin
  ) {
    const index = accounts.findIndex(
      acc => acc.userName === currentAccount.userName
    );
    console.log(index);
    // DELETING THE ACCOUNT
    accounts.splice(`${index}`, `${index + 1}`);
    console.log(accounts);
    console.log('potty ho gaya');
    // HIDING THE UI
    containerApp.style.opacity = 0;
  } else {
    //prompt('Tatty aadmi ho');
  }
  // CLEARING THE INPUT FIELDS
  inputClosePin.value = inputCloseUsername.value = '';
});
//
//
//
//
// SORT BUTTON FUNCTIONALITY
//
//
// to be able to sort and unsort the movements, we need to use a variable outside the scope of this button functinoality, as this function is ONLY called on click
// we can use to flip this variable to tell the page, whether the movements are sorted or not
let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount, !sorted);
  sorted = !sorted;
});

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
//
//
/////////////////////////////////////////////////
//
//
//
//
//
//
//
// /////////////////////       Lecture 152 ------ the FILTER method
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
// // the filter method also returns a new array when a certain condition is satisfied
// // how do we know that a certain condition is satisfied, we use a call back functino
// // we will use our movements array here
// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
// // we want to write a function that can list only the deposits
// // PLEASE UNDERSTAND THAT the condition that is being checked should return a BOOLEAN
// // if the BOOLEAN is true then you can plan to what you want to do with the data after that
// // understand that if the condition is false, then the current iteration is NOT included in the new array being formed
// // the filter method also passes the index in the arguements BUT IT IS RARELY USED
// const deposit = movements.filter(function (mov, i) {
//   return mov > 0;
// });
// //
// console.log(movements);
// console.log(deposit);
// //
// //
// // using the FOR OF loop to do the same thing
// const deposits1 = [];
// for (const mov of movements) {
//   if (mov > 0) {
//     deposits1.push(mov);
//   }
// }
// console.log(deposits1);
// //
// // the reason we try to use methods rather than the FOR OF loop
// // is because then we can CHAIN methods on ARRAYS thereby making cleaner code
// //
// //
// //
// const withdrawls = movements.filter(mov => mov < 0);
// console.log(withdrawls);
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
// /////////////////////       Lecture 153 ------ the REDUCE method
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
// const movements1 = [200, 450, -400, 3000, -650, -130, 70, 1300];
// // the reduce method basically performs an operation on the entire array and returns a single value
// // the reduce method syntax is slightly different from the ones used in forEach and Map method
// // this is because you need an ACCUMULATOR variable to store all the results of the operation
// // reduce method syntax
// // .reduce(function(accumulator, current , index number of the array, entire array) {return *** this is the function blocl, which you write the logic } , ACCUMULATOR VALUE WHEN ITS THE FIRST ITERATION )
// const balance = movements1.reduce(function (acc, curr, i, arr) {
//   console.log(`iteration number = ${i}, accumulator value ${acc}`);
//   return acc + curr;
// }, 0);
// console.log(balance);
// //
// //
// // DOING THE ABOVE USING AN ARROW FUNCTION
// //
// //
// const movements3 = [200, 450, -400, 3000, -650, -130, 70, 1300];
// const balance3 = movements3.reduce((acc, curr) => (acc += curr), 50000);
// console.log(balance3);
// //
// //
// // WE CAN USE REDUCE METHOD for things other than just adding up values
// // another example is to find out the maximum value in an arry
// // so lets do that on our movements array
// const movements4 = [200, 450, -400, 3000, -650, -130, 70, 1300];
// const calcMaximumTransaction = function (movement) {
//   const finalANSWER = movement.reduce(function (acc, curr, i) {
//     if (acc > curr) {
//       return acc;
//     } else {
//       return (acc = curr);
//     }
//   }, movement[0]);
//   console.log(finalANSWER);
// };
// calcMaximumTransaction(account1.movements);

// //
// //
// //
// //
// // doing the same thing using a FOR OF LOOP
// let sum = 0;
// const movements2 = [200, 450, -400, 3000, -650, -130, 70, 1300];
// for (const mov of movements2) {
//   sum += mov;
//   console.log(sum);
// }
// console.log(sum);
// //
// //
// // AS YOU CAN SEE USING THESE METHODS WE COMPLETELY AVOID CREATING A NEW VARIABLE
// // HENCE THIER IMPORTANCE BSDK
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
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
//
//
//
//
//
//
//
// /////////////////////       Lecture 154 ------ Coding Challenege2
// //
// //
// //
// //
// //
// //
// //
// //
// //
// // Coding Challenge #2

// /*
// Let's go back to Julia and Kate's study about dogs. This time, they want to convert dog ages to human ages and calculate the average age of the dogs in their study.

// Create a function 'calcAverageHumanAge', which accepts an arrays of dog's ages ('ages'), and does the following things in order:

// 1. Calculate the dog age in human years using the following formula: if the dog is <= 2 years old, humanAge = 2 * dogAge. If the dog is > 2 years old, humanAge = 16 + dogAge * 4.
// 2. Exclude all dogs that are less than 18 human years old (which is the same as keeping dogs that are at least 18 years old)
// 3. Calculate the average human age of all adult dogs (you should already know from other challenges how we calculate averages 😉)
// 4. Run the function for both test datasets

// TEST DATA 1: [5, 2, 4, 1, 15, 8, 3]
// TEST DATA 2: [16, 6, 10, 5, 6, 1, 4]

// GOOD LUCK 😀
// */
// //
// const juliaDogs = [5, 2, 4, 1, 15, 8, 3];
// const calcAverageHumanAge = function (dogs) {
//   const dogAgeInHuman = dogs.map(function (curr, i) {
//     if (curr <= 2) {
//       return 2 * curr;
//     } else {
//       return 16 + curr * 4;
//     }
//   });
//   console.log(dogAgeInHuman);
//   const only18YearOldDogs = dogAgeInHuman.filter((curr, i) => curr > 18);
//   console.log(only18YearOldDogs);
//   const calAverageKuttaAge =
//     only18YearOldDogs.reduce(function (acc, curr, i) {
//       return (acc += curr);
//     }, 0) / only18YearOldDogs.length;
//   console.log(calAverageKuttaAge);
// };

// calcAverageHumanAge(juliaDogs);
// //
// //
// // GOOD SHIZZZ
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
// //
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
//
//
//
//
//
// /////////////////////       Lecture 155 ------ Magic of CHAINING methods
// //
// //
// //
// //
// //
// //
// //
// //
// //
// // const account1 = {
// //   owner: 'Jonas Schmedtmann',
// //   movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
// //   interestRate: 1.2, // %
// //   pin: 1111,
// // };
// //
// //
// const calcSummary = function (user) {
//   user.totalDeposits = user.movements
//     .map(curr => curr)
//     .filter((curr, i, arr) => curr > 0)
//     .reduce((acc, curr) => (acc += curr), 0);
//   labelSumIn.textContent = `${user.totalDeposits} €`;
//   user.totalWithdrawls = user.movements
//     .map(curr => curr)
//     .filter((curr, i) => curr < 0)
//     .reduce((acc, curr) => acc + curr, 0);
//   labelSumOut.textContent = `${Math.abs(user.totalWithdrawls)} €`;
//   user.totalInterest = user.movements
//     .filter((curr, i) => curr > 0)
//     .map(curr => {
//       return curr * 0.012;
//     })
//     .filter((curr, i) => curr >= 1)
//     .reduce((acc, curr) => {
//       return (acc = acc + curr);
//     }, 0);
//   labelSumInterest.textContent = `${Math.abs(user.totalInterest)} €`;
// };
// calcSummary(account1);
// console.log(account1);
// //console.log(typeof account1.totalDeposits);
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
// //
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
// /////////////////////       Lecture 156 ------ Coding Challenge 3
// //
// //
// //
// //
// //
// //
// //
// //

// // / Let's go back to Julia and Kate's study about dogs. This time, they want to convert dog ages to human ages and calculate the average age of the dogs in their study.

// // Create a function 'calcAverageHumanAge', which accepts an arrays of dog's ages ('ages'), and does the following things in order:

// // 1. Calculate the dog age in human years using the following formula: if the dog is <= 2 years old, humanAge = 2 * dogAge. If the dog is > 2 years old, humanAge = 16 + dogAge * 4.
// // 2. Exclude all dogs that are less than 18 human years old (which is the same as keeping dogs that are at least 18 years old)
// // 3. Calculate the average human age of all adult dogs (you should already know from other challenges how we calculate averages 😉)
// // 4. Run the function for both test datasets

// // TEST DATA 1: [5, 2, 4, 1, 15, 8, 3]
// // TEST DATA 2: [16, 6, 10, 5, 6, 1, 4]
// //
// //
// const calAverageAge = function (dogs) {
//   const averageHumanAge = dogs
//     .map(curr => (curr <= 2 ? curr * 2 : 16 + curr * 4))
//     .filter(curr => curr >= 18)
//     .reduce((acc, curr, i, arr) => acc + curr / arr.length, 0);
//   console.log(`The fucking answer to test data 1 is ${averageHumanAge}`);
// };

// const juliaDogs = [5, 2, 4, 1, 15, 8, 3];
// const kateDogs = [16, 6, 10, 5, 6, 1, 4];

// calAverageAge(juliaDogs);
// calAverageAge(kateDogs);
// //
// //
// // TIMEPASS ATTEMPT
// //
// const calTestAge = dogs =>
//   dogs
//     .map(curr => (curr <= 2 ? curr * 2 : 16 + curr * 4))
//     .filter(curr => curr >= 18)
//     .reduce((acc, curr, i, arr) => acc + curr / arr.length, 0);
// //
// //
// const testAgeAnswer = console.log(calTestAge([5, 2, 4, 1, 15, 8, 3]));
// const testAgeAnswer2 = console.log(calTestAge([16, 6, 10, 5, 6, 1, 4]));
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
// //
// //
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
// // /////////////////////       Lecture 157 ------ FIND method
// //
// //
// //
// //
// //
// //
// //
// //
// // so like the other array methods, another method is FIND method
// // so the find method basically loops over the array
// // AND it calls a call back function
// // this call back function checks if the current particular element in the array satisfies the specified condition behenchod
// // and it RETURN the FIRSTTTT ELEMENT which satisfies the condition
// const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];
// const firstWithdrwal = movements.find(curr => curr < 0);
// console.log(movements);
// console.log(firstWithdrwal);
// //
// // object.find(function(currentElement,indexOfCurrentElement, entireArray){Condition which is checked in each iteration, and the FIRST ELEMENT which satisfied the condition is RETURNED})
// //

// //
// // it is IMPORTANT to know the when the FIND method when it checks if any element in the array satisfies the cuondition
// // THIS RETURNS A BOOLEAN VALUE
// // The element is then returned
// /////// KEYYYY DIFFERENCE
// // other array methods such as maps, filter, THEY ALSO return the ANSWeR in the form of an ELEMENT and NOTTTTT an arry
// //
// //
// // doig the same thing using a for of loop
// let withdrawl = [];
// for (const cur of movements) {
//   if (cur < 0) {
//     withdrawl.push(cur);
//   }
// }
// console.log(withdrawl[0]);
// //
// //
// // SMARTER FOR OF LOOP
// let withdrawal2 = [];
// for (const curr of movements) {
//   curr < 0 ? withdrawal2.push(curr) : withdrawal2.push('NA');
// }
// console.log(withdrawal2);
// //
// //

// const account = accounts.find(
//   ownerNameCheck => ownerNameCheck.owner === 'Jessica Davis'
// );
// console.log(account);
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
// //
// //
// //
// //
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
// /////////////////////       Lecture 158 ------ Implementing LOGIN
// //
// //
// //
// //
// //
// //
// //
// //
// //

// let currentAccount;
// btnLogin.addEventListener('click', function (e) {
//   // the below function PREVENTS THE FORM FROM SUBMITTING
//   e.preventDefault();
//   currentAccount = accounts.find(
//     acc => acc.userName === inputLoginUsername.value
//   );
//   if (currentAccount?.pin === Number(inputLoginPin.value)) {
//     console.log(currentAccount);
//     console.log('JS HAI BSDK');
//     // IF LOGIN CREDENTIALS ARE CORRECT THEN EXECUTE THE FOLLLOWING-
//     // 1 - display UI and welcome message
//     labelWelcome.textContent = `Welcome back Chommu ${
//       currentAccount.owner.split(' ')[0]
//     }`;
//     containerApp.style.opacity = 100;
//     //
//     //
//     //Clearing the input fields
//     inputLoginUsername.value = inputLoginPin.value = ' ';
//     inputLoginPin.blur();
//     // 2 - calculate balance & display balance
//     calcDisplayBalance(currentAccount.movements);
//     // 3 - calculate summary & display summary
//     displaySummary(currentAccount);
//     // 4 - display movements
//     displayMovements(currentAccount.movements);
//   }
// });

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
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
//
//
//
//
//
// /////////////////////       Lecture 159 ------ Implementing TRANSFERS BETWEEN ACCOUNTS
// //
// //
// //
// //
// //
// //
// //
// //
// //
// btnTransfer.addEventListener('click', function (e) {
//   e.preventDefault();
//   const amount = Number(inputTransferAmount.value);
//   const receiverAccount = accounts.find(
//     acc => acc.userName === inputTransferTo.value
//   );
//   // doing the transfer
//   receiverAccount?.movements.push(amount);
//   currentAccount.movements.push(Number(-amount));

//   console.log(amount);
//   console.log(currentAccount);
//   console.log(receiverAccount);
//   //Clearing the input fields
//   inputTransferAmount.value = inputTransferTo.value = '';
//   if (
//     amount > 0 &&
//     receiverAccount &&
//     currentAccount.balance >= amount &&
//     currentAccount?.userName !== receiverAccount.userName
//   ) {
//     //UPDATE UI
//     console.log('transfer valid');
//     updateUI(currentAccount);
//   } else {
//     prompt('abbey chutiye awkaad mai reh');
//   }
// });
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
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
// /////////////////////       Lecture 160 ------ the FIND INDEX method
// //
// //
// //
// //
// //
// //
// //
// //
// // the find index method
// // syntax =
// // nameOfObject.findIndex(function (objectOverWhichThisMethodWillLoop){Here a condition is written which will give a Boolean ANSWER - TRUE OR FALSE, when condition is true, then the INDEX number of that ELEMENT is RETURNED}
// //
// // as you can see the above is a call back function, which we can always convert it into an ARROW function
// // object.findIndex(function (currentElement,indexOfCurrentElement,entireArray) {Logic which need to be checked to return the indexNumber of the FIRST element which satisfies the condition})
// //
// //
// btnClose.addEventListener('click', function (e) {
//   e.preventDefault();
//   console.log('delete bhosidike');
//   if (
//     inputCloseUsername.value === currentAccount.userName &&
//     Number(inputClosePin.value) === currentAccount.pin
//   ) {
//     const index = accounts.findIndex(
//       acc => acc.userName === currentAccount.userName
//     );
//     console.log(index);
//     // DELETING THE ACCOUNT
//     accounts.splice(`${index}`, `${index + 1}`);
//     console.log(accounts);
//     console.log('potty ho gaya');
//     // HIDING THE UI
//     containerApp.style.opacity = 0;
//   } else {
//     //prompt('Tatty aadmi ho');
//   }
//   // CLEARING THE INPUT FIELDS
//   inputClosePin.value = inputCloseUsername.value = '';
// });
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
// //
// //
///////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
// /////////////////////       Lecture 161 - SOME AND EVERY - still working with arrays benchod
// //
// //
// //
// //
// //
// //
// //
// // EQUALITY CHECK LOGIC
// //
// //
// //
// // so we learnt earlier about this method called INCLUDES which we can use on arrays to find if a value is present in the array
// // when this method is called, it returns TRUE or false
// // we can also say it does and EQUALITY check
// console.log(movements);
// const includesTest = movements.includes(-130);
// console.log(includesTest);
// const includesTest2 = movements.includes(-13);
// console.log(includesTest2);
// //
// //
// // CONDITION CHECKING LOGIC
// //
// //
// // so we have another method called SOME
// // this method can check for a condition when it loops over the array
// // this method RETURNS only TRUE or FALSE
// // // SYNTAX
// // arrayOnWhichMethodIsCalled.some((callBackFunction (parameterPassed) {return - Logic to be tested, when result is positive, it returns TRUE or FALSE}))
// // can also be written like an arrow function
// // arrayOnWhichMethodIsCalled.some((nameOfCurrentIteration)=> {Logic to be tested, when result is positive, it returns TRUE or FALSE})
// // you can also store this in a variable
// //
// //
// console.log(movements);
// const someTest1 = movements.some(function (mov) {
//   return mov > 10;
// });
// console.log(someTest1);
// //
// console.log(movements);
// const someTest2 = movements.some(function (mov) {
//   return mov > 5000;
// });
// console.log(someTest2);
// //
// //
// //
// // same thing again in arrow function SYNTAX
// //
// console.log(movements);
// const sumTest3 = movements.some(curr => curr > 1);
// console.log(sumTest3);
// //
// console.log(movements);
// const sumTest4 = movements.some(curr => curr > 5000);
// console.log(sumTest4);
// //
// // using SOME method we can also check for EQUALITY like this
// console.log(movements);
// const sumTest5 = movements.some(curr => curr === -130);
// console.log(sumTest5);
// //
// //
// //
// //
// //
// //
// //
// // // - The EVERY METHOD
// // the EVERY method is A LOTTTT like the SOME method
// // the SOME method checks an array for ONE PARTICUKAR  CONDITION, and as the FIRST iteration which matches/satisfies the condition, then the call back function RETURNS TRUE
// //
// //
// //
// //
// console.log(movements);
// const everyTest6 = account1.movements.every(curr => curr > 0);
// console.log(everyTest6);
// //
// //
// console.log(accounts);
// const everyTest7 = account4.movements.every(curr => curr > 0);
// console.log(everyTest7);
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
// //
// //
// //
// //
/////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
//
//
//
//
//
//
//
//
//
// /////////////////////       Lecture 162 - the FLAT and FLAT and FLAT MAP METHOD
// //
// //
// //
// //
// //
// //
// // these methods are also used on arrays
// // so when we  have a NESTED array then we can use the flat method to extract the elements from the inner array out to the MAIN array
// // the flat method works on the level of depth that you want to do the extraction
// // so if you have an array INSIDE and array INSIDE an array then you can use FLAT method which shoud go 2 levels deep
// // SYNTAX
// // nameOfArray.flat(number - which should tell us how deep the extraction should be done)
// //
// //
// const arr = [1, 2, [3, 4, 5], 6, 7, [8, 9, 11, 12], 13];
// console.log(arr.flat());
// const arrDeep = [1, 2, [3, 4, [5]], 6, 7, [[8], [9, 11], 12], 13];
// console.log(arrDeep.flat());
// console.log(arrDeep.flat(2));

// //
// // but what happens in you run it 3 levels deep and you actually only have 2 levels
// const arrDeep3 = [1, 2, [3, 4, [5]], 6, 7, [[8], [9, 11], 12], 13];
// console.log(arrDeep3.flat());
// console.log(arrDeep3.flat(2));
// console.log(arrDeep3.flat(3));
// //
// //
// // in the BANKIST APP application of FLAT can be used in this way
// // we as the BANK want to TOTAL what is all the amount of money present in ALL the accounts
// //
// console.log(accounts);
// const allMovements = accounts.map(mov => mov.movements);
// console.log(allMovements);
// const allMovementsFlat = allMovements.flat();
// console.log(allMovementsFlat);
// const allMovementsFlatBalance = allMovementsFlat.reduce(
//   (acc, curr) => (acc = acc + curr),
//   0
// );
// console.log(allMovementsFlatBalance, 'purana method');
// //
// // if you can see the above BULLSHIT, we can condense it using CHAINING
// const totalBalanceInBank = accounts
//   .map(mov => mov.movements)
//   .flat()
//   .reduce((acc, curr) => (acc = acc + curr), 0);
// console.log(totalBalanceInBank, 'chaining method');
// //
// //
// // as you can see the combination of MAP method and FLAT method
// // this is used AAAAA LLLLOOTTTTTTT
// // hence they came up with a method called FLATMAP which is a combination of both
// // since the method also acts like the MAP method - the call back function in the method must be used like the MAP method
// // and the FLAT functionality in the FLATMAP method ONLY goes 1 level deep, so if you have NESTED arrays it will not FLATTEN that so you will have to use FLAT method with specifing the depth parameter
// //
// const totalBalanceInBank2 = accounts
//   .flatMap(mov => mov.movements)
//   .reduce((acc, curr) => acc + curr, 0);
// console.log(totalBalanceInBank2, 'FLATMAP method');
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
// //
// //
// //
// //
/////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
//
//
/////////////////////       Lecture 163 - SORTING ARRAYS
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
// //
// // MOST IMPORTANTLY - the SORT method MUTATES the original ARRAY
// // MOST IMPORTANTLY - the SORT method MUTATES the original ARRAY
// // MOST IMPORTANTLY - the SORT method MUTATES the original ARRAY
// //
// //
// //
// //
// // THE LOGIC BEHIND SORTING IS EASY
// // THE UNDERSTANDING WHICH IS REQUIRED, IS THAT FIRST HOW TO SORT WITHOUT MUTATING THE ORIGINAL ARRAY
// // ALSO MOST FUNCTIONALITY IS DEFINED IN FUNCTIONS, SO YOU NEED TO USE A GLOBAL VARIABLE AND FLIP IT EVERYTIME YOU SORT
// // IN THIS WAY YOU DO NOT MUTATE THE ORIGINAL ARRAY
// //
// //
// //
// //
// // so SORT method - can be used in different ways
// //
// // MOST IMPORTANTLY - the SORT method MUTATES the original ARRAY
// // MOST IMPORTANTLY - the SORT method MUTATES the original ARRAY
// // MOST IMPORTANTLY - the SORT method MUTATES the original ARRAY
// // MOST IMPORTANTLY - the SORT method MUTATES the original ARRAY
// //
// // can be used on strings
// // can be used on NUMBERS
// //
// // when used on strings, it sorts the array ALPHABETICALLY
// // when you use it on NUMBERS - it tries to sort numbers ALPHABETICALLY too
// // hence when using SORT method on numbers, you need to use a callback COMPARE FUNCTION
// //
// //
// //
// //
// // SORTING STRINGS USING SORT METHOD
// //
// const owner = [
//   'alpha',
//   'beta',
//   'bhosidike',
//   'chor',
//   'zebra',
//   'parrot',
//   'apple',
//   'fed',
//   'ronaldo',
// ];
// console.log(owner);
// console.log('\n original array \n');
// const ownerSorted = owner.sort();
// console.log(ownerSorted);
// console.log('\n new variable which stored sorted array \n');
// console.log(owner.sort());
// console.log('\n console logg of original array when sort applied \n');
// //
// //
// //
// //
// //
// //
// // SORTING NUMBERS USING SORT METHOD
// //
// //// so you can see below, the SORT method attempts to SORT the array ALPHABETICALLY
// const owner2 = [
//   1, 12, 31, 42, 76, 123, 132, 165, 542, 87, 87, 34, 876, 23, 76, 12, 764, 23,
//   86, 9678, 23234, 332, 32, 32, 342, 45, 3254, 3423, 32,
// ];
// console.log(owner2);
// console.log('original array');
// const ownerSorted2 = owner2.sort();
// console.log(ownerSorted2);
// console.log(' new variable which stored sorted array ');
// console.log(owner2.sort());
// console.log('console logg of original array when sort applied ');
// //
// //
// // IMPORTANT //// IMPORTANT //// IMPORTANT //// IMPORTANT //// IMPORTANT //// IMPORTANT //// IMPORTANT //// IMPORTANT //
// // IMPORTANT //// IMPORTANT //// IMPORTANT //// IMPORTANT //// IMPORTANT //// IMPORTANT //// IMPORTANT //// IMPORTANT //
// //
// // SYNTAX to SORT numbers
// // nameOfArray.sort(function (variable1 , variable2) {** conside the two variables as 2 consecutive elements in the arrray** so if this condition TEST returns a POSITIVE value, then Variable 1 is SORTED before Variable2 *** and if this condition TEST returns a NEGATIVE value, then Variable 2 is SORTED before Variable 1 })
// //
// //
// //  EXAMPLE - sorting in ascending order
// console.log(movements);
// movements.sort(function (a, b) {
//   if (a > b) {
//     return 1;
//   }
//   if (b > a) {
//     return -1;
//   }
// });
// console.log(movements, 'basic ascending');
// //
// //
// //  EXAMPLE - sorting in descending order
// console.log(movements);
// movements.sort(function (a, b) {
//   if (a > b) {
//     return -1;
//   }
//   if (b > a) {
//     return 1;
//   }
// });
// console.log(movements, 'basic descending');
// // now pay attention to this, if a>b, THEN it WILL return a positive value, and if it isnt, then it WILL return a negative value
// // so lets update the code accordingly
// //
// //
// //
// //
// // SORTING IN ASCENDING ORDER
// //
// console.log(movements);
// movements.sort((a, b) => a - b);
// console.log(movements, 'shortening the code - ascending');
// //
// //
// // SORTING IN DESCENDING ORDER
// //
// console.log(movements);
// movements.sort((a, b) => b - a);
// console.log(movements, 'shortening the code - descending');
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
// //
// //
// //
// //
// //
// //
// //
/////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
//
//
/////////////////////       Lecture 164 // More ways of Creating and FILLINg arrays
// //
// //
// //
// //
// //
// //
// //
// //
// // EMPTY ARRAYS AND FILL METHOD
// //
// //
// // normally till now we have used the pre text that we already have the data and hence created a data like this
// console.log([1, 2, 3, 4, 5, 6, 7]);
// //
// // or we have used the CONSTRUCTOR new Array();
// console.log(new Array(1, 2, 3, 4, 5, 6, 7));
// //
// //
// // but we very often in the real world need to create and fills arrays more PROGRAMATICALLY
// // this means that we do not have the array from beofre or the DATA to fill the arrays from before
// //
// // see this cray cray shit
// const x = new Array(7);
// console.log(x);
// // so this gives a result of an EMPTY ARRAY, with the .length of 7
// // its all cause of this function ARRAY -
// // if we pass just 1 arguement into the function, then it creates an empty array with the length of the array = the number passed in the arguements
// // also we cannot use this array for anything, we cannot map over this array to fill it, its pretty useless
// //
// //
// // on an empty array we can call only ONE method
// // the FILL method
// x.fill(1);
// console.log(x);
// // this mehtod is a little similar to the SLICE method
// // we can set a start and end point on which we want to fill the array
// // FILL METHOD SYNTAX
// // nameOfArray.fill(whatToBeFilledWith, startParameterIndexNumber, endParameterIndexNumber);
// const y = new Array(7);
// y.fill(1, 3, 6);
// console.log(y);
// //
// // SUPER IMPORTANT THING SUPER IMPORTANT THING SUPER IMPORTANT THING SUPER IMPORTANT THING
// // SUPER IMPORTANT THING SUPER IMPORTANT THING SUPER IMPORTANT THING SUPER IMPORTANT THING
// // SUPER IMPORTANT THING SUPER IMPORTANT THING SUPER IMPORTANT THING SUPER IMPORTANT THING
// // the fill method MUTATES the original array
// // the fill method can be used on all arrays
// const arr = [1, 2, 3, 4, 5, 6, 7];
// console.log(arr);
// arr.fill(23, 3, 6);
// console.log(arr);
// //
// //
// //
// //
// // ARRAY FROM METHOD
// // SYNTAX
// // Array.from({length: numberOfLengthRequired, callBackFunctionLikeMapMethod () {}   });
// // the callback function works just like the map function
// // in its arguements, the CURRENT ELEMENT AND THE INDEX NUMBER ARE PASSED INTO THE FUNCTION
// console.log(Array.from({ length: 7 }, () => 23));
// const arrayTest = Array.from({ length: 15 }, function (a, b) {
//   return b + 1;
// });
// console.log(arrayTest);
// //
// //
// // using array from, we can create ARRAYS FROM other ITERABLES such as strings, maps, sets
// // hence the name ARRAY FROM
// //
// //
// // so for example, in our BANK app, all the deposits that are shown in a user page
// // we want to store it in a varaible
// // this is how we would do it
// //
// //
// labelBalance.addEventListener('click', function () {
//   const movementsUIupdate = Array.from(
//     document.querySelectorAll('.movements__value')
//   );
//   console.log(movementsUIupdate.map(el => el.textContent.replace('€', '')));
// });
// //
// //
// // another way to do the same thing, we can use the spread operator
// //
// const alternates = [...document.querySelectorAll('.movements__value')];
// console.log(alternates);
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
// //
// //
// //
// //
// //
// //
// //
// //
// //
/////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
//
//
/////////////////////       Lecture 165 Different ARRAY methods, & which one to used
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
//
//
// ARRAY methods which MUTATE the original array - 1) PUSH 2) UNSHIFT(basically pushes AT THE END) 3) POP 4)SHIFT (basically POPS fromSTART of array) 5) SPLICE 6) REVERSE 7) SORT 8) FILL
//
// ARRAY methods which return a NEW ARRAY -1) MAP 2) FILTER 3) SLICE 4) CONCAT 5) FLAT 6) FLATMAP
//
// ARRAY methods which return the INDEX -1) indexOf (checks for EQUALITY/VALUE ) 2) findIndex (checks for a condition)
//
// ARRAY method which returns a particular element of the array - 1) FIND
//
// ARRAY method which you need to know if an array includes ONLY RETURN BOOLEAN VALUES - 1) INCLUDES (values) 2) SOME - (checks based on a condition) 3) EVERY - (checks if all elements satisfy the condition)
//
// ARRAY method to return a STRING - 1) JOIN - it returns a string
//
// ARRAY to transform into a SINGLE VALUE/eLEMENT - 1) REDUCE
//
// ARRAY method just to LOOP over the array - 1) forEach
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
//
/////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
//
//
/////////////////////       Lecture 166 - ARRAY Methods in PRACTISE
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
// //
// // Number 1
// // calculate total money deposited in the bank
// const calculateTotalMoneyDepositted = function (acc) {
//   const allMovs = acc
//     .flatMap(mov => mov.movements)
//     .filter((curr, i, arr) => curr > 0)
//     .reduce((accu, curr, i, arr) => (accu = accu + curr), 0);
//   console.log(allMovs);
//   //console.log(totalMoney);
// };
// calculateTotalMoneyDepositted(accounts);
// //
// //
// //
// //
// //
// // Number 2
// // calculate the number of deposits of over 1000 dollars
// const calculateDepositsOverThousand = function (acc) {
//   const allMovs = acc.flatMap(mov => mov.movements);
//   //    .filter(curr => curr >= 1000);
//   //  const depositsOverThousand = allMovs.length;
//   //  console.log(depositsOverThousand);
//   const answer1 = allMovs.reduce(
//     (count, curr, i, arr) => (curr >= 1000 ? count + 1 : count),
//     0
//   );
//   console.log(answer1);
// };
// calculateDepositsOverThousand(accounts);
// //
// //
// //
// //
// // understanding the ++ operator
// let a = 10;
// console.log(a++);
// console.log(a);
// //
// // if you see above, the ++ operator does increment the value, but IT RETURNS THE ORIGINAL VALUE
// // we can have a solution by USING PREFIX operator which means writing ++ before the variable
// //
// let b = 10;
// console.log(++b);
// console.log(b);
// //
// //
// //
// //
// // Number 3
// // the reduce method is REALLY powerful
// // the reduce method can also RETURN an object
// //
// // SUPER PIMP information is that, the logic SHOULD ALWAYS RETURN THE ACCUMULATOR VALUE
// const depositsAndWithdrawls = function (acc) {
//   const allMovs = acc
//     .flatMap(mov => mov.movements)
//     .reduce(
//       function (sums, curr) {
//         curr > 0 ? (sums.deposits += curr) : (sums.withdrawls += curr);
//         return sums;
//       },
//       { deposits: 0, withdrawls: 0 }
//     );
//   console.log(allMovs);
// };
// depositsAndWithdrawls(accounts);
// //
// //
// //
// //
// //
// //
// //
// // Number 4
// // Title Case Function
// const exception = ['a', 'an', 'the', 'on', 'in', 'with', 'or', 'but', 'and'];

// const str1 = 'this is a nice title';
// const str2 = 'this is a LONG title but not too long';
// const str3 = 'and here is another title with an EXAMPLE';

// const convertTitleCase = function (title) {
//   const arrTest = title.toLowerCase().split(' ');
//   const capitalize = function (str) {
//     return str[0].toUpperCase() + str.slice(1);
//   };
//   const answer2 = arrTest
//     .map(word => (exception.includes(word) ? word : capitalize(word)))
//     .join(' ');
//   console.log(capitalize(answer2));
//   //console.log(answer2);
//   //return answer2;
// };
// convertTitleCase(str1);
// convertTitleCase(str2);
// convertTitleCase(str3);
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
// //
// //
// //
// //
// //
// //
// //
/////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
//
//
/////////////////////       Lecture 167 - CODING CHALLENGE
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
// //
// ///////////////////////////////////////// Coding Challenge #4

// /*
// Julia and Kate are still studying dogs, and this time they are studying if dogs are eating too much or too little.
// Eating too much means the dog's current food portion is larger than the recommended portion, and eating too little is the opposite.
// Eating an okay amount means the dog's current food portion is within a range 10% above and 10% below the recommended portion (see hint).

// 1. Loop over the array containing dog objects, and for each dog, calculate the recommended food portion and add it to the object as a new property. Do NOT create a new array, simply loop over the array. Forumla: recommendedFood = weight ** 0.75 * 28. (The result is in grams of food, and the weight needs to be in kg)
// 2. Find Sarah's dog and log to the console whether it's eating too much or too little. HINT: Some dogs have multiple owners, so you first need to find Sarah in the owners array, and so this one is a bit tricky (on purpose) 🤓
// 3. Create an array containing all owners of dogs who eat too much ('ownersEatTooMuch') and an array with all owners of dogs who eat too little ('ownersEatTooLittle').
// 4. Log a string to the console for each array created in 3., like this: "Matilda and Alice and Bob's dogs eat too much!" and "Sarah and John and Michael's dogs eat too little!"
// 5. Log to the console whether there is any dog eating EXACTLY the amount of food that is recommended (just true or false)
// 6. Log to the console whether there is any dog eating an OKAY amount of food (just true or false)
// 7. Create an array containing the dogs that are eating an OKAY amount of food (try to reuse the condition used in 6.)
// 8. Create a shallow copy of the dogs array and sort it by recommended food portion in an ascending order (keep in mind that the portions are inside the array's objects)

// HINT 1: Use many different tools to solve these challenges, you can use the summary lecture to choose between them 😉
// HINT 2: Being within a range 10% above and below the recommended portion means: current > (recommended * 0.90) && current < (recommended * 1.10). Basically, the current portion should be between 90% and 110% of the recommended portion.

// TEST DATA:
// const dogs = [
//   { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
//   { weight: 8, curFood: 200, owners: ['Matilda'] },
//   { weight: 13, curFood: 275, owners: ['Sarah', 'John'] },
//   { weight: 32, curFood: 340, owners: ['Michael'] }
// ];

// GOOD LUCK 😀
// */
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
// //1. Loop over the array containing dog objects, and for each dog, calculate the recommended food portion and add it to the object as a new property. Do NOT create a new array, simply loop over the array. Forumla: recommendedFood = weight ** 0.75 * 28. (The result is in grams of food, and the weight needs to be in kg)
// // TEST DATA:
// const dogs = [
//   { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
//   { weight: 8, curFood: 200, owners: ['Matilda'] },
//   { weight: 13, curFood: 275, owners: ['Sarah', 'John'] },
//   { weight: 32, curFood: 340, owners: ['Michael'] },
// ];
// //
// //
// //
// //
// dogs.forEach(function (curr, i, arr) {
//   const recommendedFood = (curr.weight ** 0.75 * 28).toFixed(3);
//   arr[i].recommendedFood = recommendedFood;
//   console.log(curr);
// });
// //
// //
// //
// //
// // 2. Find Sarah's dog and log to the console whether it's eating too much or too little. HINT: Some dogs have multiple owners, so you first need to find Sarah in the owners array, and so this one is a bit tricky (on purpose) 🤓

// const sarahsDogOnly = dogs.find(function (curr, i, arr) {
//   if (curr.owners.flat().includes('Sarah')) {
//     return curr;
//   }
// });

// console.log(sarahsDogOnly);
// // const answer2 = sarahsDogOnly.reduce((acc, curr, i, arr) => {
// //   if (curr.recommendedFood * 0.9 > curr.curFood) {
// //     return (acc = 'kam khata hai kutta');
// //   } else if (curr.recommendedFood < curr.recommendedFood * 1.1) {
// //     return (acc = 'bohot khata hai motu kutta');
// //   }
// // }, '');

// const dogEatingAnswer = function (curr) {
//   if (curr.recommendedFood * 0.9 > curr.curFood) {
//     return console.log('kam khata hai kutta');
//   } else if (curr.curFood > curr.recommendedFood * 1.1) {
//     return console.log('bohot khata hai motu kutta');
//   }
// };
// dogEatingAnswer(sarahsDogOnly);
// //
// //
// //
// //
// // 3. Create an array containing all owners of dogs who eat too much ('ownersEatTooMuch') and an array with all owners of dogs who eat too little ('ownersEatTooLittle').
// // 4. Log a string to the console for each array created in 3., like this: "Matilda and Alice and Bob's dogs eat too much!" and "Sarah and John and Michael's dogs eat too little!"
// //
// const ownersEatTooMuch = [];
// const ownersEatTooLittle = [];

// const answer3 = function (acc) {
//   acc.filter(function (curr, i, arr) {
//     if (curr.recommendedFood * 0.9 > curr.curFood) {
//       console.log(
//         `${curr.owners.join(' and ')} ke kutte eat too fucking little gandus`
//       );
//       return ownersEatTooLittle.push(curr.owners);
//     } else if (curr.curFood > curr.recommendedFood * 1.1) {
//       console.log(
//         `${curr.owners.join(' and ')} ke kutte eat too fucking MUCH bhosidike`
//       );
//       return ownersEatTooMuch.push(curr.owners);
//     } else if (
//       curr.recommendedFood * 0.9 < curr.curFood &&
//       curr.curFood < curr.recommendedFood * 1.1
//     ) {
//       console.log(
//         `${curr.owners.join(' and ')} ke kutte SAHI khate hai behenchod`
//       );
//       //return ownersEatTooMuch.push(curr.owners);
//     }
//   });
// };
// answer3(dogs);
// console.log(ownersEatTooLittle.flat());
// console.log(ownersEatTooMuch.flat());
// //
// //
// //
// //
// // 5. Log to the console whether there is any dog eating EXACTLY the amount of food that is recommended (just true or false)
// dogs.reduce(
//   (acc, curr, i, arr) =>
//     curr.recommendedFood === curr.curFood
//       ? console.log('TRUE')
//       : console.log('FALSE'),
//   ''
// );
// //
// // another way to do this - using the method SOME
// console.log(dogs.some(dog => dog.recommendedFood === dog.curFood));
// //
// //
// //
// //
// // 6. Log to the console whether there is any dog eating an OKAY amount of food (just true or false)
// //
// dogs.forEach((curr, i, arr) =>
//   curr.recommendedFood * 0.9 < curr.curFood &&
//   curr.curFood < curr.recommendedFood * 1.1
//     ? console.log('TRUE')
//     : console.log('FALSE')
// );
// //
// //another way to do this
// console.log(
//   dogs.some(
//     curr =>
//       curr.recommendedFood * 0.9 < curr.curFood &&
//       curr.curFood < curr.recommendedFood * 1.1
//   )
// );
// //
// //
// //
// // 7. Create an array containing the dogs that are eating an OKAY amount of food (try to reuse the condition used in 6.
// //
// const okayFoodDoggie = dogs.filter(
//   curr =>
//     curr.recommendedFood * 0.9 < curr.curFood &&
//     curr.curFood < curr.recommendedFood * 1.1
// );
// console.log(okayFoodDoggie);
// //console.log();
// //
// //
// //
// //
// // 8. Create a shallow copy of the dogs array and sort it by recommended food portion in an ascending order (keep in mind that the portions are inside the array's objects)
// //
// const dogsSorted = dogs
//   .slice()
//   .sort((a, b) => a.recommendedFood - b.recommendedFood);
// console.log(dogsSorted);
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
// //
// //
// //
// //
// //
// //
/////////////////////////////////////////////// FINISH /////////////////////////////////////////////////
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
//
//
/////////////////////       Lecture 167 - CODING CHALLENGE
