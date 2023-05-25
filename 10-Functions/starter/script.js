'use strict';
//
//
//
//
//
//
//
//
/////////////////////       Lecture 129 ------ Functions ------  How passing arguements works - values vs references
const flight = 'BOEING737';
const abhishekPrasad = {
  name: 'Abhishek Prasad',
  passportNumber: 111777,
};
const checkIn = function (flightNum, passenger) {
  flightNum = 'boeing777';
  passenger.name = 'Mr.' + passenger.name;

  if (passenger.passportNumber === 111777) {
    alert('Check In Confirmed');
  } else {
    alert('Nakli passport hai bhosidike');
  }
  //console.log(flight, passenger);
};
checkIn(flight, abhishekPrasad);
console.log(flight);
console.log(abhishekPrasad);
// when you run this code, you will notice that flight is a primitive STRING so when we try to reassign it inside the function
// a copy is created with a different name ie flightNum but the original primitive is not changed
//
// however when we pass an oject into the function
// essentially the this is a REFERENCE, so in the memory heap, only the reference is changed, and both references point to the same object
// so when we use PASSENGER.NAME to modify values of the object abhishekPrasad then the CHANGE IS SUCCESSFUL because the refernce in pointint to the original object
//
// to demonstrate lets create a function which changes the passport number
const newPassport = function (person) {
  person.passportNumber = Math.trunc(Math.random() * 1000000);
};
newPassport(abhishekPrasad);
console.log(abhishekPrasad);
checkIn(flight, abhishekPrasad);
newPassport(abhishekPrasad);
console.log(abhishekPrasad);
//
//
// IT IS IMPORTANT TO UNDERSTAND THAT JAVASCRIPT DOES NOT HAVE PASSING BY REFERNEC
// IN JAVASCRIPT WHEN IT COMES TO FUNCTIONS WE CAN ONLY BY VALUE
// so like in the object, we arent really passing a reference, the reference holds the value which shows where in the memory heap the object is therefore we are still passing a value into the function and NOT A REFERENCE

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
