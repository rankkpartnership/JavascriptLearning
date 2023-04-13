'use strict';

// function calcAge(birthYear) {
//   const age = 2023 - birthYear;

//   function printAge() {
//     let output = `You are ${age} born in the year ${birthYear}`;
//     console.log(output);

//     if (birthYear >= 1986 && birthYear <= 1996) {
//       // Creating new varialble name with same variable as outside scope
//       const firstName = 'SASTI MASTI';
//       var millenial = true;

//       // Reassigning an outside scope's variable
//       output = 'NAYA OUTPUT GAANDU';
//       const str = `You are a millienial, BITCH cause you are born in ${birthYear} and your name is ${firstName}`;
//       console.log(str);

//       function add(a, b) {
//         return a + b;
//       }
//     }
//     //  console.log(str);
//     console.log(millenial);
//     console.log(output);
//     // add(2, 3);
//   }
//   printAge();
//   console.log('tera naam gaandu hai');
//   return age;
// }

// const firstName = 'Abhishek';
// calcAge(1991);

// console.log(fistName);
// console.log(job);
// console.log(birthYear);

// var fistName = 'Abhishek';
// let job = 'coder';
// const birthYear = 1991;

// // functions - explanation using HOISTING

// console.log(addDecl(2, 3));
// console.log(addAddrow);
// // console.log(addExpres(3, 4));
// // console.log(addAddrow(4, 5));

// function addDecl(a, b) {
//   return a + b;
// }

// const addExpres = function (a, b) {
//   return a + b;
// };

// var addAddrow = (a, b) => a + b;

// // example for Hoisting problems using VAR

// console.log(numProducts);
// if (!numProducts) deleteShoppingCart();

// var numProducts = 10;

// function deleteShoppingCart() {
//   console.log('All products Deleted!');
// }

// /// another difference between let const and var

// var x = 1;
// let y = 2;
// const z = 3;

// console.log(x === window.x);
// console.log(y === window.y);
// console.log(z === window.z);

/// THIS KEY WORD

// console.log(this);

// const calcAge = function (birthYear) {
//   console.log(2023 - birthYear);
//   console.log(this);
// };

// calcAge(1991);

// // THIS KEYWORD for ARROW FUNCTION
// const calcAgeArrow = birthYear => {
//   console.log(2023 - birthYear);
//   console.log(this);
// };

// calcAgeArrow(1991);

// const abhishek = {
//   fistName: 'abhishek',
//   birthYear: 1991,
//   calcAge: function () {
//     console.log(2023 - this.birthYear);
//     console.log(this);
//   },
// };

// abhishek.calcAge();

// const matilda = {
//   birthYear: 1992,
// };

// //we can copy a function from one object to another
// matilda.calcAge = abhishek.calcAge;

// // here we can copy a function from an aobject and store it in a variable
// // but the THIS  keyword not becomes undefined and hence will give an error cause it cant track birthYear anymore
// const f = abhishek.calcAge;
// f();
// console.log(f);

// const abhishek = {
//   fistName: 'abhishek',
//   birthYear: 1991,
//   calcAge: function () {
//     console.log(2023 - this.birthYear);
//     console.log(this);
//   },

//   // an arrow function does not get THIS keyword, the parent scope of tHIS keyword is GLOBAL scope
//   greet: () => `Hey ${this.firstName} sup`,
// };

// PRIMITIVE OBJECTS STORE THE VALUE IN THE MEMORY HEAP AND HENCE CAN BE RE-ASSIGNED AND MUTATED
let lastName = 'Das';
let oldLastName = lastName;
lastName = 'Kumari';

console.log(lastName, oldLastName);

// HOW IT WORKS IN OBJECTS / REFERENCE

const nilu = {
  firstName: 'nilu',
  lastName: ' Das',
  age: 18,
};

const marriedNilu = nilu;
marriedNilu.lastName = 'Kumari';

console.log('before marriage', nilu);
console.log('after marriage', marriedNilu);
// HERE YOU CAN SEE THAT A NEW OBJECT WASNT CREATED, ONLY A REFERENCE WAS CREATED TO THE SAME OBJECT

/// COPYING AN OBJECT - SHALLOW COPY AND NOT DEEP CLONE
// SHALLOW copy means that only first level is copied,
// so inside an object if there is a property which holds multiple values then it is called a nested property like an array, or another object inside and object
// in that case, THAT particular property exists only in one place in the HEAP memory and so there are just two references to the same place
// hence if you change the property from one object, then both objects will have changed the same property as viisble in the example below

const nilu2 = {
  firstName: 'nilu',
  lastName: ' Das',
  age: 18,
  family: ['Kritu', 'Ravi'],
};

const marriedNilu2 = Object.assign({}, nilu2);
marriedNilu2.lastName = 'Kumari';
marriedNilu2.family.push('bob');
marriedNilu2.family.push('bob2');

console.log('before marriage', nilu2);
console.log('after marraige', marriedNilu2);
