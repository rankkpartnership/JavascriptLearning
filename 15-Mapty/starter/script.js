'use strict';

// prettier-ignore
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const form = document.querySelector('.form');
const containerWorkouts = document.querySelector('.workouts');
const inputType = document.querySelector('.form__input--type');
const inputDistance = document.querySelector('.form__input--distance');
const inputDuration = document.querySelector('.form__input--duration');
const inputCadence = document.querySelector('.form__input--cadence');
const inputElevation = document.querySelector('.form__input--elevation');

//
//
///////////////////// Lecture 232 - USING GEO LOCATION API
// //
// //
// // the geo location API, is an API because it is given to us via the BROWSER
// // so just like INTERNATIONALIZATION and TIMERS ---- GEO LOCATION is also a browser API
// // this is a very MODERN API - and there are lots of MODERN APIs like this - example 1) to start users camera 2) to make the users phone vibrate
// // the function - getCurrentPosition (firstCallBackFunctionOnSuccess, secondCallBackFunctionOnError)
// // the first call back function is triggered when the browser successfully receives the location
// // this first call back function is called with a PARAMETER - called the POSITION parameter
// // when you look at this object, it will contain the longitude, latitude and other stuff
// // so we extract is using DESTRUCTURING,
// // const {latitude} = position.coords ========== doing this it means, we will go through the entire POSITION object, and take out the value which has the name latitude

// // the second call back function is triggered when the function receives an error when getting the location
// //
// // syntax
// // navigator.geolocation.getCurrentPosition(
// //   firstCallBackFunctionCalledOnSuccess(){},
// //   secondCallBackFunctionCalledOnError(){}
// // );
// // we should test if its an old browser and see if geo location exists
// if (navigator.geolocation) {
//   navigator.geolocation.getCurrentPosition(
//     function (position) {
//       const { latitude } = position.coords;
//       const { longitude } = position.coords;
//       console.log(position, latitude, longitude);
//       console.log(`https://www.google.com/maps/@${latitude},${longitude}`);
//       console.log('ho gaya');
//     },
//     function () {
//       alert('could not get POSITION chomu');
//     }
//   );
// }
// //
// //
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 233 - USNING A THIRD PARTY LIBRARY - LEAFLET
//
//
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    function (position) {
      const { latitude } = position.coords;
      const { longitude } = position.coords;
      console.log(position, latitude, longitude);
      console.log(`https://www.google.com/maps/@${latitude},${longitude}`);
      console.log('ho gaya');
    },
    function () {
      alert('could not get POSITION chomu');
    }
  );
}
//
//
/////////////////// lecture finish bsdk
//
//
