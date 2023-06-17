'use strict';
//
//
//
//
//
//
//
// /////////////////////       Lecture 139 ------ Coding Challenege 2
//
//
//
//
//
//
//
//
/* 
This is more of a thinking challenge than a coding challenge 🤓

Take the IIFE below and at the end of the function, attach an event listener that changes the color of the selected h1 element ('header') to blue, each time the BODY element is clicked. Do NOT select the h1 element again!

And now explain to YOURSELF (or someone around you) WHY this worked! Take all the time you need. Think about WHEN exactly the callback function is executed, and what that means for the variables involved in this example.
GOOD LUCK 😀
*/

(function () {
  const header = document.querySelector('h1');
  header.style.color = 'red';
  document.querySelector('body').addEventListener('click', function () {
    header.style.color = 'blue';
  });
})();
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
// // /////////////////////       Lecture 138 ------ Examples with closure
// //
// //
// //
// //
// //
// //
// //
// //
// // we need to understand that we do not need to return a function from a function to CREATE A CLOSURE
// let f;
// // we declare a variable f,
// const g = function () {
//   const a = 23;
//   f = function () {
//     // here the the variable is re-assigned to become a function
//     console.log(a * 2);
//   };
// };
// g();
// // when this function is called, the reassigning of f happens,
// f();
// console.dir(f);
// // but when this function is called, you can see that function g has already finished execution,
// // and hence it is no longer in the execution stack
// // but the function f still has access to the variable a because of closure
// // as we know the function has access to all its parents scope at the time of the function's birth
// // we can see that the console logg shows = a * 2 = 23 * 2 = 46
// const h = function () {
//   const b = 10;
//   f = function () {
//     // here the the variable is re-assigned to become a function
//     console.log(b * 2);
//   };
// };
// g();
// f();
// h();
// f();
// console.dir(f);
// //
// //
// // example2
// // we SHOULD remember that CLOSURE also includes the arguements of the parent function, which is retained by the child function, even after
// // the parent function has exited from the execution stack
// const boardPassengers = function (n, wait) {
//   const perGroup = n / 3;
//   setTimeout(function () {
//     // this is a new function, which basically sets a timer, and is executed when the timer is completed
//     // syntax of timer function
//     // setTimeout((function to be called), (after this amount of time is completed in miliseconds))
//     console.log(
//       `We request all the ${n} passengers, to start moving towards boardings`
//     );
//     console.log(
//       `We will start boarding in total 3, groups of ${perGroup} passngers`
//     );
//   }, wait * 1000);
//   console.log(`We  will start boarding in ${wait} seconds`);
// };
// boardPassengers(180, 10);
// const perGroup = 2000;
// // this line of code is to SHOW PRIORITY of CLOSURE over the scope chain
// // as you can see in the console, this value of 2000 remains completely unused and untouched
// // because closure has priority over the scope chain
// setTimeout(function () {
//   console.dir(boardPassengers);
// }, 15000);
// setTimeout(function () {
//   console.log(setTimeout);
// }, 20000);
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
// //
// // /////////////////////       Lecture 137 ------ Closures
// //
// //
// //
// //
// //
// //
// //
// //
// const passengerCount = 10;
// // this above line makes this variable present in GLOBAL SCOPE
// const secureBooking = function () {
//   let passengerCount = 0;
//   // this function after returning a function is REMOVED from the execution stack
//   return function () {
//     passengerCount++;
//     console.log(`No of passengers is ${passengerCount}`);
//   };
// };
// const booker = secureBooking();
// // as you can see booker is also a function but it does not have any variables inside
// booker();
// // so when this function is called, how will it get access to the variables it needs
// // the booker function has access to this variable because of CLOSURE
// // you can see that passenger count is present in the GLOBAL scope as 10, but when booker is RUN, the CLOSURE SCOPE gets PRIORITY over it
// // and therefore the passenger count is increased from 0 to 1, and the global scopre variable where passengerCount is 10, is left completely untouched
// booker();
// // definition of CLOSURE - a closure is the closed over variable enivronment of the execution context in which a function was created, even after that execution context is gone
// // definition of CLOSURE -a closure gives a function access to all the variables of its parent function, even after that parent function has returned. The function keeps a reference to its outer scope, which preserves the scope chain throughout time
// // definition of CLOSURE -a closure makes sure that  a function doesnt loose connection to variables that existed at the functions birth place
// console.dir(booker);
// // this is the only way we can see the cloure variables
// // without this function, we cannot even access the variable
// //console.log(passengerCount);
// // if there was NO passengerCount variable in the global scope then this line would give an error saying passengerCount is not defined
// //
// //
// //
// //
// //
// //
//
//
//
//
//
//
// /////////////////////       Lecture 136 ------ Immediately invoked function expressions
//
//
//
//
//
//
// // SOMETIMES IN JAVA SCRIPT WE NEED TO WRITE A FUNCTION WHICH GETS CALLED ONLY ONCE
// // and then NEVER gets called again
// //
// //
// //
// //
// //
// const runOnce = function () {
//   console.log(' this function will never run again!!');
// };
// runOnce();
// /*
// function(){
//   console.log(' this function will never run again!!');
// }
// */
// // to make the above error function working, we trick javascript to thinking it is an expression by wrapping it in (),
// // and then after the expression we add () to basically call the function
// // IIFE
// (function () {
//   console.log(' this function will never run again!!');
// })();
// // the above concept will also work for arrow functions
// (() => console.log(' this function will ALSO never run again!!'))();
// // one important thing to remember is that the variables declared inside the scope of the function are NOT accessible by the GLOBAL scope
// // hence we use it for data privacy
// // hence scooping is important
// // we also know that CONST also creates its own scope
// // but VAR even when used inside a block scope IS accessible by GLOBAL scope
// {
//   const isPrivate = 23;
//   var notPrivate = 46;
// }
// console.log(notPrivate);
// console.log(isPrivate);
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
// /////////////////////       Lecture 135 ------ Coding Challenge 1 //////////////////////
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
// // Coding Challenge #1

// /*
// Let's build a simple poll app!

// A poll has a question, an array of options from which people can choose, and an array with the number of replies for each option. This data is stored in the starter object below.

// Here are your tasks:

// 1. Create a method called 'registerNewAnswer' on the 'poll' object. The method does 2 things:
//   1.1. Display a prompt window for the user to input the number of the selected option. The prompt should look like this:
//         What is your favourite programming language?
//         0: JavaScript
//         1: Python
//         2: Rust
//         3: C++
//         (Write option number)

//   1.2. Based on the input number, update the answers array. For example, if the option is 3, increase the value AT POSITION 3 of the array by 1. Make sure to check if the input is a number and if the number makes sense (e.g answer 52 wouldn't make sense, right?)
// 2. Call this method whenever the user clicks the "Answer poll" button.
// 3. Create a method 'displayResults' which displays the poll results. The method takes a string as an input (called 'type'), which can be either 'string' or 'array'. If type is 'array', simply display the results array as it is, using console.log(). This should be the default option. If type is 'string', display a string like "Poll results are 13, 2, 4, 1".
// 4. Run the 'displayResults' method at the end of each 'registerNewAnswer' method call.

// HINT: Use many of the tools you learned about in this and the last section 😉

// BONUS: Use the 'displayResults' method to display the 2 arrays in the test data. Use both the 'array' and the 'string' option. Do NOT put the arrays in the poll object! So what shoud the this keyword look like in this situation?

// BONUS TEST DATA 1: [5, 2, 3]
// BONUS TEST DATA 2: [1, 5, 3, 9, 6, 1]

// GOOD LUCK 😀
// */

// const poll = {
//   question: 'What is your favourite programming language?',
//   options: ['0: JavaScript', '1: Python', '2: Rust', '3: C++'],
//   // This generates [0, 0, 0, 0]. More in the next section 😃
//   answers: new Array(4).fill(0),
//   displayNewResults() {
//     const type = prompt('What TYPE of answer do you want? \n STRING \n ARRAY');
//     if (type.toUpperCase() === 'STRING') {
//       console.log(`Poll results are ${this.answers.join(', ')}`);
//     } else if (type.toUpperCase() === 'ARRAY') {
//       console.log(this.answers);
//     } else {
//       console.log('INCORRECT INPUT hence DEFAULT is array');
//       console.log(this.answers);
//     }
//   },
//   registerNewAnswer() {
//     const userAnswer = Number(
//       prompt(
//         `${this.question}\n ${this.options.join('\n')}\n(Write option number)`
//       )
//     );
//     if (userAnswer < this.answers.length) {
//       this.answers[userAnswer] = this.answers[userAnswer] + 1;
//       console.log('answer is manageable');
//     } else {
//       console.log('gandu galat hai');
//     }
//     //console.log(typeof userAnswer);

//     console.log(userAnswer);
//     poll.displayNewResults();
//     //console.log(this.answers);
//   },
// };
// //
// //
// //
// const buttonBinding = poll.registerNewAnswer.bind(poll);
// document.querySelector('.poll').addEventListener('click', buttonBinding);
// //
// //
// //BONUS
// const bonuss = poll.displayNewResults.call({ answers: [5, 2, 3] });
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

/*
//
//
//
//
//
//
/////////////////////       Lecture 134 ------ Functions ------  Functions - BIND METHOD
// just like the CALL method , the BIND method also allows us to set the THIS keyword for ANY function call
// now the difference between BIND and CALL is that , BIND does not immediately call the function
// instead it calls a NEW FUNCTION  in which the THIS keyword is BOUND, so its set to whatever value we set into BIND
const abhiAirways = {
  flightName: 'abhiAirways',
  flightCode: 'FU',
  flightNumber: 'airbusFuckYou',
  bookings: [],
  // old syntax to write a function as one of the properties of the object
  // earlier we used to do this
  // book: function(){}
  book(passengerName, flightCode) {
    //this is the new syntax in ES6
    console.log(
      `${passengerName} has booking a flight on ${flightCode} with this airline: ${this.flightName}`
      // here you can see this. method  sooooo this. method here will refer to abhiAirwats object because
      // book method was called on the abhiAirwats object
    );
    this.bookings.push({
      flightDetails: ` ${flightCode} with this airline: ${this.flightName}`,
      passengerName,
    });
  },
};
abhiAirways.book('funkyMaster', 'coolSHIT');
console.log(abhiAirways.bookings);
abhiAirways.book('poppyFizz', 'coolAir');
console.log(abhiAirways);
//
const abhiUdan = {
  flightName: 'abhiUdan',
  flightCode: 'JaaNaaBae',
  flightNumber: '777',
  bookings: [],
};

// BIND METHOD
abhiAirways.book('funkyMaster', 'coolSHIT');
const abhiUdanBK = abhiAirways.book.bind(abhiUdan);
abhiUdanBK('Lalu PARSAAAD', 'TATTU767');
console.log(abhiUdan);
// so in CALL method we can pass multiple arguements when calling a function
// we can do the same thing in BIND method
// we can chose very particularly which off the arguement should be passed into he function
const abhiUdanBK666 = abhiAirways.book.bind(abhiUdan, 'ma ka ladla', 23);
abhiUdanBK666();
//console.log(abhiUdan);
//
//
//
// another good place to use BIND method is when we use objects with EVENT LISTENERS
abhiAirways.planes = 300;
abhiAirways.buyPlane = function () {
  console.log(this);
  abhiAirways.planes++;
  console.log(this.planes);
};
console.log(abhiAirways);
abhiAirways.buyPlane();
console.log(abhiAirways);
// now we add eVENT LISTENER to the button on the HTML
// we see the class of the button
// in an event handler function, the THIS keyword always points to the handler function
document
  .querySelector('.buy')
  .addEventListener('click', abhiAirways.buyPlane.bind(abhiAirways));
//
//
//
// so bind method is called PARTIAL APPLICATION
// what happens using the bind method is that, we partially have applied some values into the function before calling it
// PARTIAL APPLICATION MEANS WE CAN PRESET PARAMETERS
const addTax = (rate, value) => value + value * rate;
const addVAT = addTax.bind(null, 0.23);
// in the above line of code the first parameter is set to null because we do not have a THIS keyword in the function anyway
console.log(addVAT(23));
//
//
//
//old method to call function from another function
const addTax1 = function (rate1, value1) {
  const ans = value1 + value1 * rate1;
  console.log(ans);
};
const addVat1 = function (value2) {
  addTax1(0.23, value2);
};
addVat1(10);
//
//
// using function to return functions
const addTax2 = function (rate3) {
  return function (value3) {
    return value3 + value3 * rate3;
  };
};
const addVat2 = addTax2(0.23);
console.log(addVat2(10));
//
//
//
//
//
//
//
//
//
*/
// //
// //
// //
// //
// //
// //
// //
// //
// //
// /////////////////////       Lecture 133 ------ Functions ------  Functions - the CALL and APPLY method
// // we will learn about this. keyword and how to use it
// // and how we can set how we want to use this. keyword

// const abhiAirways = {
//   flightName: 'abhiAirways',
//   flightCode: 'FU',
//   flightNumber: 'airbusFuckYou',
//   bookings: [],
//   // old syntax to write a function as one of the properties of the object
//   // earlier we used to do this
//   // book: function(){}
//   book(passengerName, flightCode) {
//     //this is the new syntax in ES6
//     console.log(
//       `${passengerName} has booking a flight on ${flightCode} with this airline: ${this.flightName}`
//       // here you can see this. method  sooooo this. method here will refer to abhiAirwats object because
//       // book method was called on the abhiAirwats object
//     );
//     this.bookings.push({
//       flightDetails: ` ${flightCode} with this airline: ${this.flightName}`,
//       passengerName,
//     });
//   },
// };
// abhiAirways.book('funkyMaster', 'coolSHIT');
// console.log(abhiAirways.bookings);
// abhiAirways.book('poppyFizz', 'coolAir');
// console.log(abhiAirways);
// //
// // so since javascript has higher order functions we can store the book method into a variable
// // and then we can call that function in all our flight object
// const book = abhiAirways.book;
// //
// const abhiHawai = {
//   flightName: 'abhiHawai',
//   flightCode: 'FutreFU',
//   flightNumber: '666',
//   bookings: [],
//   book,
// };
// abhiHawai.book('funk', 'theSHIT');
// // here book is just a regular function call
// // hence the bydefault the THIS keyword points at UNDEFINED
// // therefore we have to specify the object we want to do the function call on
// console.log(abhiHawai.bookings);
// abhiHawai.book('prop', 'jhakaasAir');
// console.log(abhiAirways, abhiHawai);
// //
// //
// const abhiUdan = {
//   flightName: 'abhiUdan',
//   flightCode: 'JaaNaaBae',
//   flightNumber: '777',
//   bookings: [],
// };
// // but how can we call the book method on abhiUdan airlines?
// //does not work
// // book('prop', 'jhakaasAir');
// //
// //
// //
// // --------- USINGN THE CALL METHOD ON FUNCTION
// //
// //
// // FUNCTIONS ARE OBJECTS AND WE CAN CALL METHODS ON IT
// // so for the function book, to be used on abhiUdan airline
// // we can use the METHOD .call(objectOnWhichFunctionToBeCalled, arguementToPass)
// book.call(abhiUdan, 'loduChands', 'timepass1');
// // we called the CALL method which then calls the book function on the abhiUdan OBJECT
// console.log(abhiUdan);
// book.call(abhiHawai, 'badaLowda', 'chotuPlan');
// console.log(abhiHawai);
// //
// //
// // -------- USING THE APPLY METHOD
// // the APPLY method does the same thing as CALL method
// // but the APPLY method DOES NOT take any arguements, it ONLY takes an ARRAY which then it uses as arguements
// // example
// const flightData = ['naya Naam', 'badalandabad'];
// book.apply(abhiUdan, flightData);
// console.log(abhiUdan);
// // but the apply method is not used that much
// // because we can use the CALL method and just use the spread operator ... to open the array and pass the data of the array as arguements
// book.call(abhiHawai, ...flightData);
// console.log(abhiHawai);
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
// /////////////////////       Lecture 132 ------ Functions ------  Functions ACCEPTING CALLBACK FUNCTIONS
// //
// const greet = function (greeting) {
//   //so  the greet function does nothing other than pass the arguements and call another function
//   return function (name) {
//     console.log(`${greeting} ${name}`);
//   };
// };
// const greeterHey = greet('haan bhotnike');
// // here since greet functions returns a function call, we can store it in a variable
// // so we store it in a variable called greeterHey
// greeterHey('Abhishek');
// // we can as you can see greeterHey looks like a variable but can be used as a function
// greeterHey('prasad');
// //
// greet('bhosidike')('kambhaktISQ');
// // here you can see greet('bhosidike') is itself a function so we can call it and place the arguement for that function
// // so ('khambhaktISQ') is the arguement for the function which does the final console log
// //
// // there is a type of programming called FUNCTIONAL PARADIGM
// // SO USING FUNCTIONS WHICH RETURN FUNCTIONS ARE A WAY OF USING THAT KIND OF PROGRAMMING
// //
// // chllenge to write the above function as an ARROW function
// const greetArr = greetings => name1 => console.log(`${greetings}${name1}`);
// // arrow function syntax  ----- const nameOfVariable = (parameter 1 , parameter 2 ) =>  parameter1*parameter2 ;
// greetArr('asd')('poloroid');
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
// /////////////////////       Lecture 131 ------ Functions ------  Functions ACCEPTING CALLBACK FUNCTIONS

// const oneWord = function (str) {
//   return str.replaceAll(' ', '').toLowerCase();
//   //console.log(str);
// };
// oneWord('gandu mujhe sikhyega');
// //
// //
// const upperFirstWord = function (str) {
//   const [firstWord, ...others] = str.split(' ');
//   return [firstWord.toUpperCase(), ...others].join(' ');
// };
// //
// //
// //HIGHER ORDER FUNCTION
// const transformer = function (str, fn) {
//   // you can see in the arguements, the second argument is a function
//   // our transformer function doesnt care about how the string is transformed, becasue that is in someway delegated to another function
//   // so our transformer function is using ABSTRACTION
//   console.log(str);
//   console.log(`this is the original string bhosidiwale : ${str}`);
//   console.log(`The string has been transformed madarchod : ye le : ${fn(str)}`);
//   console.log(`this was transformed by ${fn.name}`);
//   // if you can see above, fn.name - WE said the functions are like objects so .name is one of the methods that can be applied to FUNCTIONS
// };
// transformer('gandu timepass nahi karne ka bhosidike', upperFirstWord);
// // when we want to call a function in then we ONLY write the name of the function we DO NOT call it

// transformer('mc bc saari gaaliya yaad hai', oneWord);
// // another example is using addEvenetListener when we use it, we cal pass a function to what we want it to do
// const high5 = function () {
//   console.log('🖕🏿');
// };
// document.body.addEventListener('click', high5);
// //
// //
// // like using high order functions and call back functions
// // we can do similar things on arrays too
// ['abhishek', 'prasad', 'table'].forEach(high5);
// //we will learn about the forEach method later
// //
// //
// // JAVASCRIPT USES CALL BACK FUNCTIONS ALLLLLL THE TIME
// // IN JAVASCRIPT WE USE ABSTRACTION, THIS BASICALLY MEANS USING CALL BACK FUNCTIONS WE HIDE THE CODE WHICH WE ARE NOT SERIOUS ABOUT USING FUNCTIONS AND PROBLEM SOLVE ON A HIGHER LEVEL
// //
// //
// //
// //
// //
// //
// //

//
//
//
//
//
//
/////////////////////       Lecture 130 ------ Functions ------  First class and high order functions
// javascript treats functions like FIRST CLASS CITIZENS, simply put javasript treats functions like simple VALUES, functions are just another "TYPE" of object
//since functions are basically values hence we can store them in VARIABLES and also as OBJECT PROPERTIES
//
// we can also pass functions as ARGUEMENTS to other FUNCTIONS
// also understand that we can RETURN a function from a FUNCTION
// so since basiclaly functions are type of objects, and like in arrays we can call methods on an object,, the same way their are FUNCTION METHODS TOO
//
// since javascript treats functions like basically an object
// this enables us to write HIGH ORDER FUNCTIONS - which basically means that it is a type of functions - where a functions is passed as arguements into a function OR a function is returned as the output of a function
// example ADDEVENTLISTENING function is a HIGH order FUNCTION because it can receive a functions as an INPUT
//
// the terminology is that the functions being passed as arguements into another function is called a CALLBACK FUNCTION
// the CALLBACK FUNCTION will be called later by the HIGH ORDER FUNCTION
// a first class function basically means that ALL FUNCTIONS ARE VALUES
//
//
//
//
//
//
//
//
//

// /////////////////////       Lecture 129 ------ Functions ------  How passing arguements works - values vs references
// const flight = 'BOEING737';
// const abhishekPrasad = {
//   name: 'Abhishek Prasad',
//   passportNumber: 111777,
// };
// const checkIn = function (flightNum, passenger) {
//   flightNum = 'boeing777';
//   passenger.name = 'Mr.' + passenger.name;

//   if (passenger.passportNumber === 111777) {
//     alert('Check In Confirmed');
//   } else {
//     alert('Nakli passport hai bhosidike');
//   }
//   //console.log(flight, passenger);
// };
// checkIn(flight, abhishekPrasad);
// console.log(flight);
// console.log(abhishekPrasad);
// // when you run this code, you will notice that flight is a primitive STRING so when we try to reassign it inside the function
// // a copy is created with a different name ie flightNum but the original primitive is not changed
// //
// // however when we pass an oject into the function
// // essentially the this is a REFERENCE, so in the memory heap, only the reference is changed, and both references point to the same object
// // so when we use PASSENGER.NAME to modify values of the object abhishekPrasad then the CHANGE IS SUCCESSFUL because the refernce in pointint to the original object
// //
// // to demonstrate lets create a function which changes the passport number
// const newPassport = function (person) {
//   person.passportNumber = Math.trunc(Math.random() * 1000000);
// };
// newPassport(abhishekPrasad);
// console.log(abhishekPrasad);
// checkIn(flight, abhishekPrasad);
// newPassport(abhishekPrasad);
// console.log(abhishekPrasad);
// //
// //
// // IT IS IMPORTANT TO UNDERSTAND THAT JAVASCRIPT DOES NOT HAVE PASSING BY REFERNEC
// // IN JAVASCRIPT WHEN IT COMES TO FUNCTIONS WE CAN ONLY BY VALUE
// // so like in the object, we arent really passing a reference, the reference holds the value which shows where in the memory heap the object is therefore we are still passing a value into the function and NOT A REFERENCE

// //
// //
// //
// //
// //
// //
// //
// //

// /////////////////////       Lecture 128 ------ Functions ------  Default Parameters
// //
// //
// //
// //
// //
// //
// //
// //
// const bookings = [];
// const createBooking = function (
//   flightNum = 'ASD)000',
//   NoOfPassengers = 1,
//   price = 199 * NoOfPassengers
// ) {
//   // in the above line using ES6 way, we have already set the default parameters for this function
//   // in the above way of setting default values, we can define how we want to use a parameter,
//   // you can see the price is determined by the number of passengers
//   //
//   //
//   //we can set default values for these parameters using short circuiting, because we know the default value is saved as UNDEFINED
//   // in ES5 we could set the default parameters like shown below
//   //   flightNum = flightNum || 1;
//   //   NoOfPassengers = NoOfPassengers || 1;
//   //   price = price || 1;
//   //
//   //

//   const booking = {
//     flightNum,
//     NoOfPassengers,
//     price,
//   };
//   console.log(booking);
//   bookings.push(booking);
// };
// createBooking('BOEING737');
// createBooking('airbus320', 2, 800);
// // when calling a function, you cannot leave out a parameter and expect it to take default value
// // whatever order is written in the parameters of the function will be specified in that particular order
// createBooking('airbus320', 2);
// createBooking('airbus320', 5);
// createBooking('airbus320', '', 500);
// // a solution to passing an empty parameter in a function is to simply write it as calling UNDEFINED
// createBooking('airbus320', undefined, 1020);
// //
// //
// //
// //
// //
// //
// //
// //
