'use strict';

// // prettier - ignore;
// const months = [
//   'January',
//   'February',
//   'March',
//   'April',
//   'May',
//   'June',
//   'July',
//   'August',
//   'September',
//   'October',
//   'November',
//   'December',
// ];

// // const form = document.querySelector('.form');
// // const containerWorkouts = document.querySelector('.workouts');
// // const inputType = document.querySelector('.form__input--type');
// // const inputDistance = document.querySelector('.form__input--distance');
// // const inputDuration = document.querySelector('.form__input--duration');
// // const inputCadence = document.querySelector('.form__input--cadence');
// // const inputElevation = document.querySelector('.form__input--elevation');

// //
// //
// ///////////////////// Lecture 232 - USING GEO LOCATION API
// // //
// // //
// // // the geo location API, is an API because it is given to us via the BROWSER
// // // so just like INTERNATIONALIZATION and TIMERS ---- GEO LOCATION is also a browser API
// // // this is a very MODERN API - and there are lots of MODERN APIs like this - example 1) to start users camera 2) to make the users phone vibrate
// // // the function - getCurrentPosition (firstCallBackFunctionOnSuccess, secondCallBackFunctionOnError)
// // // the first call back function is triggered when the browser successfully receives the location
// // // this first call back function is called with a PARAMETER - called the POSITION parameter
// // // when you look at this object, it will contain the longitude, latitude and other stuff
// // // so we extract is using DESTRUCTURING,
// // // const {latitude} = position.coords ========== doing this it means, we will go through the entire POSITION object, and take out the value which has the name latitude

// // // the second call back function is triggered when the function receives an error when getting the location
// // //
// // // syntax
// // // navigator.geolocation.getCurrentPosition(
// // //   firstCallBackFunctionCalledOnSuccess(){},
// // //   secondCallBackFunctionCalledOnError(){}
// // // );
// // // we should test if its an old browser and see if geo location exists
// // if (navigator.geolocation) {
// //   navigator.geolocation.getCurrentPosition(
// //     function (position) {
// //       const { latitude } = position.coords;
// //       const { longitude } = position.coords;
// //       console.log(position, latitude, longitude);
// //       console.log(`https://www.google.com/maps/@${latitude},${longitude}`);
// //       console.log('ho gaya');
// //     },
// //     function () {
// //       alert('could not get POSITION chomu');
// //     }
// //   );
// // }
// // //
// // //
// /////////////////// lecture finish bsdk
// //
// //
// //
// //
// ///////////////////// Lecture 233 - USNING A THIRD PARTY LIBRARY - LEAFLET
// // //
// // // a third party library is something which is developped by other developpers, and they allow us to use it
// // // leaflet is a third party library which allows us to display maps
// // // so when we go to any THIRD party library, we can either download the whole library and store it on our computer
// // // or we can look for a HOSTED library, this means this is hosted somewhere by someone and we only access it
// // // or we can use a PACKAGE manager, and use NPM and directly install the library into our application (we will do this later)
// // // the EASIEST way is to use something that is already hosted using CDN (content delivery network) - and when we use this - we will NEED a CSS FILE AND A JAVASCRIPT FILE
// // // so when we paste a hosted third party library, and we need the JAVASCRIPT file, we need to copy paste the link in out HTML file HEAD
// // // and we need to ensure to paste it before the line of code which links our OWN JAVASCRIPT (script) file
// // // so before our JAVASCRIPT file loads, the browser would have already downloaded the LEAFLET library, otherwise our code will NOT be able to work with that library
// // // DEFER attribute is important to add when adding a third party library, cause it is important that we specify in our HEAD - whether we want DEFER, ASYNCHORNUS etc
// // //
// // if (navigator.geolocation) {
// //   navigator.geolocation.getCurrentPosition(
// //     function (position) {
// //       const { latitude } = position.coords;
// //       const { longitude } = position.coords;
// //       console.log(position, latitude, longitude);
// //       console.log(`https://www.google.com/maps/@${latitude},${longitude}`);
// //       console.log('ho gaya');
// //       const coords = [latitude, longitude];
// //       // over here, L.map('map') the second map is the HTML ELEMENT ID name,
// //       // so this tells the library, that ON THIS HTML ELEMENT ID, we want to display the map
// //       // so the L is the nameSpace that the LEAFLET library gives us
// //       // now, imagine, like INTERNATIONALIZATION  we had Intl. and then we could use methods on that
// //       // so lesson is different APIs can have DIFFERENT NAMESPACES and we can use it to call different methods
// //       // the L is similar for the MAPS, and we have a few methods we can call on it
// //       // methods of L - 1)map 2)tileLayer 3)marker
// //       // so the L variable that is created by this API, we can see it is available in the SCRIPT file
// //       // as well as L variable is available on BROWSER
// //       // this means L is a global variable
// //       // PIMP PIMP PIMP PIMP PIMP
// //       //
// //       // PIMP PIMP PIMP PIMP PIMP
// //       //
// //       // PIMP PIMP PIMP PIMP PIMP
// //       //  ALWYAS REMEMBER, A GOBAL VAIRABLE IS AVAILABLE TO ANY OF THE SCRIPS PRESENT IN OUR APPLICATION
// //       // so we have to see in which ORDER at the SCRIPT files writtne because, if there is a global variable in ANY of the scripts,
// //       // then that GLOBAL VARIABLE is available to all the other scripts that come after it
// //       // hence the second SCRIPT FILE MUST come after the first script in the HEADER section

// //       // map TRAINING AND DETAILS

// //       //   const map = L.map('htmlElementID').setView(
// //       // // setView  - we pass in an ARRAY with the latitude and longitude co ordinates
// //       //     [Lattitude, Longitude],
// //       // // so the next number is a the zoom we want from our position
// //       //     ZoomLevelNumber
// //       //   );
// //       // //  so the map that we see on the page, is basically made up of SMALL tiles
// //       // // so these tiles from the URL written below
// //       // // so we can see below we are using OPENSTREETMAP but LEAFLET works with all maps
// //       // // so we can use google maps here also, if we want
// //       // //
// //       //   L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
// //       //     attribution:
// //       //       '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// //       //   }).addTo('htmlElementID');
// //       //   L.marker([Lattitude, Longitude])
// //       //     .addTo('htmlElementID')
// //       //     .bindPopup('A pretty CSS popup.<br> Easily customizable.')
// //       //     .openPopup();

// //       const map = L.map('map').setView(coords, 17);

// //       L.tileLayer('https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
// //         attribution:
// //           '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// //       }).addTo(map);

// //       L.marker(coords)
// //         .addTo(map)
// //         .bindPopup('A pretty CSS popup.<br> Easily customizable.')
// //         .openPopup();
// //     },
// //     function () {
// //       alert('could not get POSITION chomu');
// //     }
// //   );
// // }
// // //
// // //
// /////////////////// lecture finish bsdk
// //
// //
// //
// //
// ///////////////////// Lecture 234 - displaying a marker on MAP
// // //
// // // so now we want a marker and a workout to be placed on the map, every time a user clicks on it
// // // but we cannot use our traditional addEventListner on the entire map ELEMENT becasue, it will tell us there was a click, but wont tell us the GPS coordinates of that clicked point
// // // so this LEAFLET library, and from the MAP we will get the CoOrdinates and not from the ELEMENT
// // // so when we get the map, you can see we have stored it in a variable called MAP
// // // LEAFLET Library has a method called ON - this is like an addEventListener, but its called by the LEAFLET library
// // // go and read the DOCS section of LEAFLET  library
// // //
// // if (navigator.geolocation) {
// //   navigator.geolocation.getCurrentPosition(
// //     function (position) {
// //       const { latitude } = position.coords;
// //       const { longitude } = position.coords;
// //       console.log(position, latitude, longitude);
// //       console.log(`https://www.google.com/maps/@${latitude},${longitude}`);
// //       console.log('ho gaya');
// //       const coords = [latitude, longitude];

// //       const map = L.map('map').setView(coords, 17);
// //       console.log(map);
// //       // here below, see the methods - .ON - bascially is like looking for a click on the map, like an addEventListener
// //       // L.marker - this is METHOD which creates a marker
// //       // .addTo - this is another METHOD which adds the marker to the UI of the map
// //       // .bindPopup - this method binds a Pop Up to the marker with a string text
// //       //
// //       //
// //       map.on('click', function (mapEvent) {
// //         console.log(mapEvent);
// //         const { lat, lng } = mapEvent.latlng;
// //         console.log(lat, lng);

// //         L.marker([lat, lng], {
// //           zIndexOffSet: 10,
// //           riseOffset: 200,
// //           riseOnHover: true,
// //           shadowPane: 'shadowPane',
// //           pane: 'markerPane',
// //           opacity: 0.75,
// //         })
// //           .addTo(map)
// //           // .bindPopup('Exercise KIYA')
// //           // first we used to do this because we only knew to pass string into pop up
// //           // but INSTEAD OF SPECIFYING A STRING, WE CAN ALSO SPECIFY A BRAND NEW POPUP OBJECT which will then contain a couple of options
// //           // so when we say options - it means that, we can tell the function quite a few details of how we want it to behave
// //           // so like the popup that is created, we do the following by placing all these things inside the object which we pass to the method as OPTIONS
// //           // read the documentation
// //           // last is class name, here we can specify the class name, we want the pop up to take
// //           // so here we can make the pop up designed in CSS just how we want it
// //           //
// //           .bindPopup(
// //             L.popup({
// //               maxWidth: 250,
// //               minWidth: 100,
// //               keepInView: true,
// //               autoClose: false,
// //               closeOnClick: false,
// //               className: 'running-popup',
// //             })
// //           )
// //           .setPopupContent('workout BC')
// //           .openPopup();
// //       });

// //       L.tileLayer('https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
// //         attribution:
// //           '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// //       }).addTo(map);
// //     },
// //     function () {
// //       alert('could not get POSITION chomu');
// //     }
// //   );
// // }
// // //
// // //
// /////////////////// lecture finish bsdk
// //
// //
// //
// //
// //
// ///////////////////// Lecture 235 Rendering a WORKOUT FORM
// // //
// // //
// // // so what we did till now, was when you clicked on the map, we imiediately put the marker on the map
// // // but we want to show a workout form when someone clicks, only after he loggs the workout, we want the marker to be displayed
// // // there is HTML section called SIDEBAR
// // // and there is already an HTML FORM - which has been selected by document.querySelector('.form')
// // // so now on this selected item there is already a class called HIDDEN so we just remove it
// // let map, mapEvent;
// // // this is important to define a global variable, becasue we GET all the details of the LOCATION and the MAPEVENT  from inside an EVENTLISTNEER
// // // but we do not NEED it inside THAT event, we need it in a different event,
// // // so we define it as a global variable, and then just re-assign it inside the first EVENTLISTNER
// // // so we can use it AGAIN in the next EVENT LISTENER
// // if (navigator.geolocation) {
// //   navigator.geolocation.getCurrentPosition(
// //     function (position) {
// //       const { latitude } = position.coords;
// //       const { longitude } = position.coords;
// //       console.log(position, latitude, longitude);
// //       console.log(`https://www.google.com/maps/@${latitude},${longitude}`);
// //       console.log('ho gaya');
// //       const coords = [latitude, longitude];

// //       map = L.map('map').setView(coords, 17);
// //       console.log(map);
// //       map.on('click', function (mapE) {
// //         mapEvent = mapE;
// //         form.classList.remove('hidden');
// //         // inputDistance is already selected using document.querySelector
// //         // the focus method just makes sure that the cursor is in this particular input field of the form
// //         inputDistance.focus();
// //         // console.log(mapEvent);
// //         // const { lat, lng } = mapEvent.latlng;
// //         // console.log(lat, lng);

// //         // L.marker([lat, lng], {
// //         //   zIndexOffSet: 10,
// //         //   riseOffset: 200,
// //         //   riseOnHover: true,
// //         //   shadowPane: 'shadowPane',
// //         //   pane: 'markerPane',
// //         //   opacity: 0.75,
// //         // })
// //         //   .addTo(map)
// //         //   .bindPopup(
// //         //     L.popup({
// //         //       maxWidth: 250,
// //         //       minWidth: 100,
// //         //       keepInView: true,
// //         //       autoClose: false,
// //         //       closeOnClick: false,
// //         //       className: 'running-popup',
// //         //     })
// //         //   )
// //         //   .setPopupContent('workout BC')
// //         //   .openPopup();
// //       });

// //       L.tileLayer('https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
// //         attribution:
// //           '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// //       }).addTo(map);
// //     },
// //     function () {
// //       alert('could not get POSITION chomu');
// //     }
// //   );
// // }
// // form.addEventListener('submit', function (e) {
// //   // the default BEHAVIOUR of form is that, when form is submitted, page is reloaded
// //   // but we want to prevent default so the marker can be rendered on the map
// //   e.preventDefault();
// //   //clearing all input fields
// //   // we need to speccify value, cause we dont want to clear the HTML element, we want to clear the value it has
// //   inputDistance.value =
// //     inputCadence.value =
// //     inputDuration.value =
// //     inputElevation.value =
// //       '';

// //   // displaying marker after form submission
// //   console.log(mapEvent);
// //   const { lat, lng } = mapEvent.latlng;
// //   console.log(lat, lng);

// //   L.marker([lat, lng], {
// //     zIndexOffSet: 10,
// //     riseOffset: 200,
// //     riseOnHover: true,
// //     // shadowPane: 'shadowPane',
// //     // pane: 'markerPane',
// //     opacity: 0.75,
// //   })
// //     .addTo(map)
// //     .bindPopup(
// //       L.popup({
// //         maxWidth: 250,
// //         minWidth: 100,
// //         keepInView: true,
// //         autoClose: false,
// //         closeOnClick: false,
// //         className: 'running-popup',
// //       })
// //     )
// //     .setPopupContent('workout BC')
// //     .openPopup();
// // });

// // // so on the form, there is a drop down selection - RUNNING OR CYCLINg
// // // so whichever is selected, an event is created, so we should listen for this event
// // // go up and see all the elements selected
// // // see this element is called --- const inputType = document.querySelector('.form__input--type');
// // // so now the closest parent to this form__input--type is ------ form__row

// // // think one by one
// // // we have an event generated when the selection is made
// // // when the selection is made, a call back function is called
// // // when the selection is made, we want the form to have a particular field which is based on the selection made
// // // so if person is cycling, then show this
// // // if person is running, the show this
// // // so based on the selection, we want to TOGGLE the hidden class on both of them, so one will hide and the other will show
// // // but did you understand why we went to CLOSEST to select its parent
// // //
// // inputType.addEventListener('change', function () {
// //   inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
// //   inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
// // });
// // //
// // //
// /////////////////// lecture finish bsdk
// //
// //
// //
// //
// ///////////////////// Lecture 236 Project Archietecture
// //
// //
// // so in project archietecture
// // it is the first time we are working on ana application and want to use CLASSES and OBJECTS
// // so lets look at our project
// // we have work outs, and there are two kinds of work outs- 1) running 2) cycling
// // but they both are workouts, so we can be SMART, we create an object called workout, and then add 2 children to the class - RUNNING and CYCLING
// //
// // so there are 4/5 different functionalities, we want to execute- loading a page, loading the map, clicking on the map, adding a workout, storing a workout , placing marker on makeout
// // so we can create a CLASS called APP - and we can write all these functions as METHODS of that CLASS
// // here we can use the UNDERSCORE convention to protect our methods, so other people cannot access it
// //
// //
// /////////////////// lecture finish bsdk
// //
// //
// //
// //
// ///////////////////// Lecture 237 - RE FACTORING CODE - FOR PROJECT ARCHIETECTURE
// // //
// // //
// // //let map, mapEvent;
// // // now that the entire code is RE FACTORED into a CLASS
// // // we no longer need this global variables
// // class App {
// //   // we need to make a CLASS - APP
// //   // and it should have all the methods which are its planned functions
// //   // now think logically, you re factor all the code and make it a class
// //   // but like the example, think - the CLASS creates a BLUEPRINT but it does not create an actual object
// //   // so we can to CREATE the objet using the NEW keyword
// //   #map;
// //   #mapEvent;
// //   // we need the map and mapEvent variables, but we want them to be global variables,
// //   // the reason they are global is because, they need to get used by different methods,
// //   // but THINK
// //   // these are two variables, which we dont want to show lots of people, just need it to be used by methods inside the CLASS
// //   // that is the reason we make them private
// //   // and since they are always used ONLY by the CLASS, we can use both of these are PRIVATE INSTANCE PROPERTIES of the class
// //   // now when we define these two as PROPERTIES, we need to call them inside the CLASS also like PROPERTIES and not a REGULAR variable
// //   constructor() {
// //     // also once object is created, we need the method, _getPosition to get triggered so it can fetch the location from the user
// //     // REMEMBER whenever an object is created using a class, the CONSTRUCTOR method/function inside the CLASS is ALWAYS triggered first
// //     // so like INITIALIZATION, we can call the required methods in the CONSTRUCTOR function
// //     // but inside the CONSTRUCTOR function, if we need to call a method which is inside the class, we can call it using the THIS keyword
// //     //
// //     this._getPosition();
// //     //
// //     //
// //     form.addEventListener('submit', this._newWorkout.bind(this));
// //     // PIMP PIMP PIMP PIMP PIMP PIMP
// //     // PIMP PIMP PIMP PIMP PIMP PIMP
// //     // PIMP PIMP PIMP PIMP PIMP PIMP

// //     // now this is an EVENTHANDLER
// //     // the this._newWorkout is a function call of an EVENT HANDLER
// //     // do you know what the THIS keyword points to inside of an EVENT HANDLER function?
// //     // the THIS keyword in an EVENTHANDLER function, always points to the DOM ELEMENT on which it is attached
// //     // so here in this case, the DOM ELEMENT === FORM
// //     // so this is a REAL PAIN POINT of working with EVENT HANDLERS inside CLASSES
// //     // so the solution to this is again .BIND()
// //     // so we bind the THIS keyword to the OBJECT calling it, and also REMEMBER, the THIS keyword returns a new function

// //     inputType.addEventListener('change', this._toggleElevationField);
// //     // in this one, we do not use the THIS keyword at all
// //     // so it doesnt matter to use the .BIND() method
// //     //
// //   }
// //   _getPosition() {
// //     if (navigator.geolocation) {
// //       navigator.geolocation.getCurrentPosition(
// //         // when this is called above, it is a callBACK function so its a regular function call
// //         // and when we have a regular function call, the THIS keyword inside the FUNCTION is set to UNDEFINED
// //         // and we use the .BIND() method, which points the THIS keyword to the object calling it
// //         // REMEMBER BIND METHOD, REUTNS A NEW FUNCTION, THATS WHY WE CAN USE IT, CAUSE IN THAT SPOT, WE NEED A FUNCTION CALL AND NOT A FUNCTION EXPRESSION
// //         this._loadMap.bind(this),
// //         function () {
// //           alert('could not get POSITION chomu');
// //         }
// //       );
// //     }
// //   }
// //   _loadMap(position) {
// //     const { latitude } = position.coords;
// //     const { longitude } = position.coords;
// //     console.log(position, latitude, longitude);
// //     console.log(`https://www.google.com/maps/@${latitude},${longitude}`);
// //     console.log('ho gaya');
// //     const coords = [latitude, longitude];
// //     this.#map = L.map('map').setView(coords, 17);
// //     this.#map.on('click', this._showForm.bind(this));

// //     L.tileLayer('https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
// //       attribution:
// //         '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// //     }).addTo(this.#map);
// //   }
// //   _showForm(mapE) {
// //     // this function is being called by .ON method on the LEAFLET library
// //     // which is basically like an EVENTHANDLER function
// //     // and again, the same problem, the THIS keyword, will be set on the DOM ELEMENT calling it
// //     // the way to correct this would be again .BIND() method
// //     // so we bind the THIS keyword to the FUNCTION
// //     // so this is a REAL PAIN POINT of working with EVENT HANDLERS inside CLASSES
// //     this.#mapEvent = mapE;
// //     form.classList.remove('hidden');
// //     inputDistance.focus();
// //   }
// //   _toggleElevationField() {
// //     inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
// //     inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
// //   }
// //   _newWorkout(e) {
// //     e.preventDefault();
// //     console.log(this);
// //     //clearing all input fields
// //     inputDistance.value =
// //       inputCadence.value =
// //       inputDuration.value =
// //       inputElevation.value =
// //         '';

// //     // displaying marker after form submission
// //     console.log(this.#mapEvent);
// //     const { lat, lng } = this.#mapEvent.latlng;
// //     console.log(lat, lng);

// //     L.marker([lat, lng], {
// //       zIndexOffSet: 10,
// //       riseOffset: 200,
// //       riseOnHover: true,
// //       // shadowPane: 'shadowPane',
// //       // pane: 'markerPane',
// //       opacity: 0.75,
// //     })
// //       .addTo(this.#map)
// //       .bindPopup(
// //         L.popup({
// //           maxWidth: 250,
// //           minWidth: 100,
// //           keepInView: true,
// //           autoClose: false,
// //           closeOnClick: false,
// //           className: 'running-popup',
// //         })
// //       )
// //       .setPopupContent('workout BC')
// //       .openPopup();
// //   }
// // }
// // const app = new App();
// // //
// // //
// // //
// /////////////////// lecture finish bsdk
// //
// //
// //
// ///////////////////// Lecture 238 - MANAGING WORKOUT DATA, SO RUNNING AND CYCLING CLASS STRUCTURE
// // //
// // //
// // // so now that we have re factored the code for the app using classes
// // // we want to make the workout - running and cycling both with classes too
// // // so workout will be the parent class, and running + cycling will be the child classes
// // // so we can use prototype inheritance
// // class Workout {
// //   date = new Date();
// //   //creating a UNIQUE id for every object CREATED is SUPER SUPER IMP
// //   // mostly we use THIRD PARTY LIBRARY to create ID
// //   // but jugad we will do here,
// //   // so we take a date, then convert it to a string, and take the last 10 charaters of that
// //   id = (Date.now() + '').slice(-20);
// // // we use Date.now() because it gives us a time stamp
// // // but think long term, if there are many user, it is possible that two uer might create a workout at the exact same tim
// // // hence this logic wont work for bigger applications, we should consider a third party library to create this UNIQUE id
// //   constructor(distance, duration, coords) {
// //     this.coords = coords; // so this has to be an array of latitude and longtitude [lat,lng]
// //     this.distance = distance; // this should be in KM
// //     this.duration = duration; // this should be in MINUTES
// //   }
// // }

// // class Running extends Workout {
// //   constructor(distance, duration, coords, cadence, pace) {
// //     super(distance, duration, coords);
// //     this.cadence = cadence;
// //     // so this is the consturctor function, and inside it, we call the method pace, so that at the very start, the pace is calculated and stored
// //     // we can just be smart and call the method in the CONSTRUCTOR,
// //     // so again, every time an INSTANCE of this class is CREATED, the new OBJECT is returned and the CONSTRUCTOR function is called
// //     this.calcPace();
// //   }
// //   calcPace() {
// //     // unit of this is MINUTES PER KM
// //     this.pace = this.duration / this.distance;
// //     return this.pace;
// //   }
// // }
// // class Cycling extends Workout {
// //   constructor(distance, duration, coords, elevationGain, speed) {
// //     super(distance, duration, coords);

// //     this.elevationGain = elevationGain;
// //     this.calcSpeed();
// //     // so this is the consturctor function, and inside it, we call the method speed, so that at the very start, the speed is calculated and stored
// //     // we can just be smart and call the method in the CONSTRUCTOR,
// //     // so again, every time an INSTANCE of this class is CREATED, the new OBJECT is returned and the CONSTRUCTOR function is called
// //   }
// //   calcSpeed() {
// //     // unit of this is KM PER HOUR
// //     this.speed = this.distance / (this.duration / 60);
// //     return this.speed;
// //   }
// // }

// // const run1 = new Running(10, 65, [74, 15], 'running', 2);
// // console.log(run1);
// // const cycling1 = new Cycling(10, 65, [74, 15], 'cycling', 2);
// // console.log(cycling1);

// // //
// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // APPLICATION - ARCHIETECTURE USING CLASSES
// // class App {
// //   #map;
// //   #mapEvent;
// //   constructor() {
// //     this._getPosition();
// //     form.addEventListener('submit', this._newWorkout.bind(this));
// //     inputType.addEventListener('change', this._toggleElevationField);
// //   }
// //   _getPosition() {
// //     if (navigator.geolocation) {
// //       navigator.geolocation.getCurrentPosition(
// //         this._loadMap.bind(this),
// //         function () {
// //           alert('could not get POSITION chomu');
// //         }
// //       );
// //     }
// //   }
// //   _loadMap(position) {
// //     const { latitude } = position.coords;
// //     const { longitude } = position.coords;
// //     console.log(position, latitude, longitude);
// //     console.log(`https://www.google.com/maps/@${latitude},${longitude}`);
// //     console.log('ho gaya');
// //     const coords = [latitude, longitude];
// //     this.#map = L.map('map').setView(coords, 17);
// //     this.#map.on('click', this._showForm.bind(this));

// //     L.tileLayer('https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
// //       attribution:
// //         '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// //     }).addTo(this.#map);
// //   }
// //   _showForm(mapE) {
// //     this.#mapEvent = mapE;
// //     form.classList.remove('hidden');
// //     inputDistance.focus();
// //   }
// //   _toggleElevationField() {
// //     inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
// //     inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
// //   }
// //   _newWorkout(e) {
// //     e.preventDefault();
// //     console.log(this);
// //     //clearing all input fields
// //     inputDistance.value =
// //       inputCadence.value =
// //       inputDuration.value =
// //       inputElevation.value =
// //         '';

// //     // displaying marker after form submission
// //     console.log(this.#mapEvent);
// //     const { lat, lng } = this.#mapEvent.latlng;
// //     console.log(lat, lng);

// //     L.marker([lat, lng], {
// //       zIndexOffSet: 10,
// //       riseOffset: 200,
// //       riseOnHover: true,
// //       // shadowPane: 'shadowPane',
// //       // pane: 'markerPane',
// //       opacity: 0.75,
// //     })
// //       .addTo(this.#map)
// //       .bindPopup(
// //         L.popup({
// //           maxWidth: 250,
// //           minWidth: 100,
// //           keepInView: true,
// //           autoClose: false,
// //           closeOnClick: false,
// //           className: 'running-popup',
// //         })
// //       )
// //       .setPopupContent('workout BC')
// //       .openPopup();
// //   }
// // }
// // const app = new App();
// // //
// // //
// /////////////////// lecture finish bsdk
// //
// //
// //
// ///////////////////// Lecture 239 - Creating a NEW WORKOUT
// // //
// // // so the CLASSES flow chart is the HOW to implement a part of the project
// // // and the NOWMAL FLOWCHART is the WHAT to implement next in the project
// // // here we project  to what to build when the workout form is submitted
// // // so what happens -
// // // 1) the input fields are validated 2) form is hidden 3) new workout rendered in list 4) new workout rendered on MAP
// // // the first point is also called DATA VALIDATION, this is SUPER PIMP
// // //
// // //
// // class Workout {
// //   date = new Date();
// //   id = (Date.now() + '').slice(-20);
// //   constructor(distance, duration, coords) {
// //     this.coords = coords; // so this has to be an array of latitude and longtitude [lat,lng]
// //     this.distance = distance; // this should be in KM
// //     this.duration = duration; // this should be in MINUTES
// //   }
// // }

// // class Running extends Workout {
// //   type = 'running';
// //   constructor(distance, duration, coords, cadence, pace) {
// //     super(distance, duration, coords);
// //     this.cadence = cadence;
// //     this.calcPace();
// //   }
// //   calcPace() {
// //     // unit of this is MINUTES PER KM
// //     this.pace = this.duration / this.distance;
// //     return this.pace;
// //   }
// // }
// // class Cycling extends Workout {
// //   type = 'cycling';
// //   constructor(distance, duration, coords, elevationGain, speed) {
// //     super(distance, duration, coords);

// //     this.elevationGain = elevationGain;
// //     this.calcSpeed();
// //   }
// //   calcSpeed() {
// //     // unit of this is KM PER HOUR
// //     this.speed = this.distance / (this.duration / 60);
// //     return this.speed;
// //   }
// // }

// // // const run1 = new Running(10, 65, [74, 15], 'running', 2);
// // // console.log(run1);
// // // const cycling1 = new Cycling(10, 65, [74, 15], 'cycling', 2);
// // // console.log(cycling1);

// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // Selectors
// // // so when we have selectos, why can be not put them in the CLASS of APPLICATION?
// // // but if we do this, we will have to always using THIS and BIND
// // //
// // const form = document.querySelector('.form');
// // const containerWorkouts = document.querySelector('.workouts');
// // const inputType = document.querySelector('.form__input--type');
// // const inputDistance = document.querySelector('.form__input--distance');
// // const inputDuration = document.querySelector('.form__input--duration');
// // const inputCadence = document.querySelector('.form__input--cadence');
// // const inputElevation = document.querySelector('.form__input--elevation');

// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // APPLICATION - ARCHIETECTURE USING CLASSES
// // class App {
// //   #map;
// //   #mapEvent;
// //   #workouts = [];
// //   constructor() {
// //     this._getPosition();
// //     form.addEventListener('submit', this._newWorkout.bind(this));
// //     inputType.addEventListener('change', this._toggleElevationField);
// //   }
// //   _getPosition() {
// //     if (navigator.geolocation) {
// //       navigator.geolocation.getCurrentPosition(
// //         this._loadMap.bind(this),
// //         function () {
// //           alert('could not get POSITION chomu');
// //         }
// //       );
// //     }
// //   }
// //   _loadMap(position) {
// //     const { latitude } = position.coords;
// //     const { longitude } = position.coords;
// //     // console.log(position, latitude, longitude);
// //     // console.log(`https://www.google.com/maps/@${latitude},${longitude}`);
// //     console.log('ho gaya');
// //     const coords = [latitude, longitude];
// //     this.#map = L.map('map').setView(coords, 17);
// //     this.#map.on('click', this._showForm.bind(this));

// //     L.tileLayer('https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
// //       attribution:
// //         '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// //     }).addTo(this.#map);
// //   }
// //   _showForm(mapE) {
// //     this.#mapEvent = mapE;
// //     form.classList.remove('hidden');
// //     inputDistance.focus();
// //   }
// //   _toggleElevationField() {
// //     inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
// //     inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
// //   }
// //   _newWorkout(e) {
// //     e.preventDefault();
// //     //
// //     // HELPER FUNCTION 1 - to check if all form field inputs are FINITE NUMBERS
// //     // helper function to check if ALL data is valid
// //     // in the below line, see the (...inputs) that is using the REST parameter and it RETURNS an ARRAY
// //     // so inputs is an ARRAY and we want to loop over the array and see if all the numbers are positive or ACUTAL numbers or not
// //     // there  is a PRE DEFINED method in JS for that
// //     // the method - .every()
// //     // this method, loops over all the individual elements of the array and checks for a condition and ONLY if all elements of the ARRAY satisfy the condition it will return TRUE
// //     // the .every() method RETURNS a BOOLEAN Value
// //     const validInputs = (...inputs) =>
// //       inputs.every(inp => Number.isFinite(inp));
// //     // the above line was soo confusing, it is 2 arrow functions,
// //     // first function puts all inputs into an array,
// //     // second arrow function, LOOPs over this array using .EVERY()
// //     // and then it checks for the data validation
// //     //
// //     // HELPER FUNCTION 2 - to check if all form field inputs are POSITIVE numbers EXCEPT ELEVATION GAIN
// //     const allPositive = (...inputs) => inputs.every(inp => inp > 0);

// //     //
// //     // 1) get data from form
// //     // so now to get the data from the form, we see the HTML and which elements are receiving data from the USER
// //     // and do you remember, from our before application, we can use HTML elements - to get VALUE of the ELEMENT or set TEXT CONTENT of the element
// //     // so while we get the data, be smart
// //     // whenever you get the value from an ELEMENT, it is always returned as a STRING
// //     // so as yo ucan see we add the plus sign to convert it to a NUMBER
// //     //
// //     // but now think again, depending on the input type, we will get to know where it is cadence or elevation gain
// //     // so we should use IF statement to see what the TYPE is
// //     //
// //     // to check if if field of the form the data needs to be validated
// //     // the way to validate the data is to check if user is gandu and entering bull shit
// //     // so GUARD CLAUSE - what we actually want, we check for the opposite
// //     const type = inputType.value;
// //     const duration = +inputDuration.value;
// //     const distance = +inputDistance.value;
// //     // when create an array which will contain all the workouts registered, we need the co ordinates
// //     // hence we get it from the mapEvent
// //     const { lat, lng } = this.#mapEvent.latlng;
// //     // we need an array to be defined outside, becasue we want CYCLING workout to be able to push objects in it
// //     // and we also want RUNNING workout to be able to push objects in it
// //     //
// //     let workout;
// //     // we define workout herem because it is a variable that we RUNNING & CYCLING TO USE inside their BLOCKS

// //     // 2) check if data is valid
// //     // 3) if WORKOUT is RUNNING, create RUNNING object
// //     // so this is a big step, cause as you READ THE LINE ABOVE, this part is suppose to create the object,
// //     // so inside this IF statement, we should check if ALL the data in the FORM is VALID, before creating the object
// //     if (type === 'running') {
// //       const cadence = +inputCadence.value;
// //       if (
// //         // !Number.isFinite(distance) ||
// //         // !Number.isFinite(duration) ||
// //         // !Number.isFinite(cadence)
// //         // but this is the OLD WAY to do shit,
// //         // casue we can RE FACTOR the code, and put this bull shit of data validation inside a FUNCTION
// //         // now we have a new function we have defined uptop, so we just call the function and pass in the arguments
// //         !validInputs(distance, duration, cadence) ||
// //         !allPositive(distance, duration, cadence)
// //       )
// //         return alert('BSDK inputs have to be Positive Number');
// //       workout = new Running(
// //         inputDistance.value,
// //         inputDuration.value,
// //         [lat, lng],
// //         inputCadence.value
// //       );

// //       console.log(workout);
// //     }
// //     // 4) if WORKOUT is CYCLING, create CYCLING object
// //     if (type === 'cycling') {
// //       const elevationGain = +inputElevation.value;
// //       // so elevationgain is the ONLY field which should be allowed to have negative values, cause poeple may go down hill while cycling
// //       if (
// //         !validInputs(distance, duration, elevationGain) ||
// //         !allPositive(distance, duration)
// //       )
// //         return alert('BSDK inputs have to be Positive Number');
// //       workout = new Cycling(
// //         inputDistance.value,
// //         inputDuration.value,
// //         [lat, lng],
// //         elevationGain.value
// //       );
// //       console.log(workout);
// //     }
// //     //
// //     // 5) add new OBJECT to WORKOUT ARRAYYYYYYYYYY
// //     // now either of the two - running or cycling, will write into the variable WORKOUT, and each time it is submitted, as OBJECT will be created
// //     // now this object is pushed into an ARRAY -
// //     // so #workouts is an ARRAY of OBJECTS
// //     this.#workouts.push(workout);
// //     //
// //     //
// //     //
// //     //

// //     // 7) render WORKOUT on the LIST
// //     // here you can see, that we use the THIS keyword
// //     // but this is NOT a callBackFunction, it is a REGULAR METHOD CALL
// //     // and hence if you look at the method on the INSIDE, you will realize
// //     // the THIS keyword present inside the method also will point to the WORKOUT object that is created
// //     this._renderWorkoutMarker(workout);

// //     // 8) HIDE FORM + clear INPUT FIELDS

// //     //clearing all input fields
// //     inputDistance.value =
// //       inputCadence.value =
// //       inputDuration.value =
// //       inputElevation.value =
// //         '';
// //     // 6) render WOROKOUT as MARKER on the MAP
// //     // displaying marker after form submission
// //     // rendering workout on MAP - MARKER
// //   }
// //   _renderWorkoutMarker(workout) {
// //     console.log(this.#mapEvent);

// //     L.marker(workout.coords, {
// //       zIndexOffSet: 10,
// //       riseOffset: 200,
// //       riseOnHover: true,
// //       // shadowPane: 'shadowPane',
// //       // pane: 'markerPane',
// //       opacity: 0.75,
// //     })
// //       .addTo(this.#map)
// //       .bindPopup(
// //         L.popup({
// //           maxWidth: 250,
// //           minWidth: 100,
// //           keepInView: true,
// //           autoClose: false,
// //           closeOnClick: false,
// //           className: `${workout.type}-popup`,
// //         })
// //       )
// //       .setPopupContent(
// //         'workout'
// //         //  `${inputType.value} on ${workout.date}\n Distance: ${inputDistance.value} kms,  Duration: ${inputDuration.value} mins, Pace: ${workout.pace}`
// //       )
// //       .openPopup();
// //   }
// // }
// // const app = new App();
// // //
// // //
// /////////////////// lecture finish bsdk
// //
// //
// //
// ///////////////////// Lecture 240 - Rendering Workout in SIDEBAR
// // //
// // //
// // class Workout {
// //   date = new Date();
// //   id = (Date.now() + '').slice(-20);
// //   constructor(distance, duration, coords) {
// //     this.coords = coords; // so this has to be an array of latitude and longtitude [lat,lng]
// //     this.distance = distance; // this should be in KM
// //     this.duration = duration; // this should be in MINUTES
// //   }
// //   _setDescription() {
// //     // prettier-ignore;
// //     // this method even though defined on this WORKOUT Class
// //     // it cannot be called on WORKOUT
// //     // because it will not have access to the variable workout.TYPE
// //     // and that is NOT A PROBLEM, cause do NOT create any new WORKOUT objects

// //     const months = [
// //       'January',
// //       'February',
// //       'March',
// //       'April',
// //       'May',
// //       'June',
// //       'July',
// //       'August',
// //       'September',
// //       'October',
// //       'November',
// //       'December',
// //     ];
// //     this.description = `${this.type[0].toUpperCase()}${this.type.slice(1)} on ${
// //       months[this.date.getMonth()]
// //     } on ${this.date.getDate()}`;
// //     console.log(this.description);
// //   }
// // }

// // class Running extends Workout {
// //   type = 'running';
// //   constructor(distance, duration, coords, cadence, pace) {
// //     super(distance, duration, coords);
// //     this.cadence = cadence;
// //     this.calcPace();
// //     this._setDescription();
// //   }
// //   calcPace() {
// //     // unit of this is MINUTES PER KM
// //     this.pace = this.duration / this.distance;
// //     return this.pace;
// //   }
// // }
// // class Cycling extends Workout {
// //   type = 'cycling';
// //   constructor(distance, duration, coords, elevationGain, speed) {
// //     super(distance, duration, coords);

// //     this.elevationGain = elevationGain;
// //     this.calcSpeed();
// //     this._setDescription();
// //   }
// //   calcSpeed() {
// //     // unit of this is KM PER HOUR
// //     this.speed = this.distance / (this.duration / 60);
// //     return this.speed;
// //   }
// // }

// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // Selectors
// // //
// // const form = document.querySelector('.form');
// // const containerWorkouts = document.querySelector('.workouts');
// // const inputType = document.querySelector('.form__input--type');
// // const inputDistance = document.querySelector('.form__input--distance');
// // const inputDuration = document.querySelector('.form__input--duration');
// // const inputCadence = document.querySelector('.form__input--cadence');
// // const inputElevation = document.querySelector('.form__input--elevation');

// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // APPLICATION - ARCHIETECTURE USING CLASSES
// // class App {
// //   #map;
// //   #mapEvent;
// //   #workouts = [];
// //   constructor() {
// //     this._getPosition();
// //     form.addEventListener('submit', this._newWorkout.bind(this));
// //     inputType.addEventListener('change', this._toggleElevationField);
// //   }
// //   _getPosition() {
// //     if (navigator.geolocation) {
// //       navigator.geolocation.getCurrentPosition(
// //         this._loadMap.bind(this),
// //         function () {
// //           alert('could not get POSITION chomu');
// //         }
// //       );
// //     }
// //   }
// //   _loadMap(position) {
// //     const { latitude } = position.coords;
// //     const { longitude } = position.coords;
// //     console.log('ho gaya');
// //     const coords = [latitude, longitude];
// //     this.#map = L.map('map').setView(coords, 17);
// //     this.#map.on('click', this._showForm.bind(this));

// //     L.tileLayer('https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
// //       attribution:
// //         '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// //     }).addTo(this.#map);
// //   }
// //   _showForm(mapE) {
// //     this.#mapEvent = mapE;
// //     form.classList.remove('hidden');
// //     inputDistance.focus();
// //   }
// //   _hideForm(workout) {
// //     //clearing all input fields
// //     inputDistance.value =
// //       inputCadence.value =
// //       inputDuration.value =
// //       inputElevation.value =
// //         '';
// //     // adding the HIDDEN class to the form again
// //     // but there is a hidden classs ANIMATION which happens
// //     // so you have to go the CSS file and see
// //     // the form CSS has a property called DISPLAY
// //     // so we need to make display=== none, then add the HIDDEN class, then again make display===grid
// //     // so we do the last STEP using a TIMEOUT
// //     form.style.display === 'none';
// //     form.classList.add('hidden');
// //     setTimeout(() => (form.style.display = 'grid'), 1000);
// //   }
// //   _toggleElevationField() {
// //     inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
// //     inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
// //   }
// //   _newWorkout(e) {
// //     e.preventDefault();
// //     //
// //     // HELPER FUNCTION 1 - to check if all form field inputs are FINITE NUMBERS
// //     const validInputs = (...inputs) =>
// //       inputs.every(inp => Number.isFinite(inp));
// //     // HELPER FUNCTION 2 - to check if all form field inputs are POSITIVE numbers EXCEPT ELEVATION GAIN
// //     const allPositive = (...inputs) => inputs.every(inp => inp > 0);
// //     //
// //     // 1) get data from form
// //     // so GUARD CLAUSE - what we actually want, we check for the opposite
// //     const type = inputType.value;
// //     const duration = +inputDuration.value;
// //     const distance = +inputDistance.value;
// //     const { lat, lng } = this.#mapEvent.latlng;
// //     //
// //     let workout;

// //     // 2) check if data is valid
// //     if (type === 'running') {
// //       const cadence = +inputCadence.value;
// //       if (
// //         // !Number.isFinite(distance) ||
// //         // !Number.isFinite(duration) ||
// //         // !Number.isFinite(cadence)
// //         !validInputs(distance, duration, cadence) ||
// //         !allPositive(distance, duration, cadence)
// //       )
// //         return alert('BSDK inputs have to be Positive Number');
// //       // 3) if WORKOUT is RUNNING, create RUNNING object
// //       workout = new Running(
// //         inputDistance.value,
// //         inputDuration.value,
// //         [lat, lng],
// //         inputCadence.value
// //       );

// //       console.log(workout);
// //     }
// //     // 4) if WORKOUT is CYCLING, create CYCLING object
// //     if (type === 'cycling') {
// //       const elevationGain = +inputElevation.value;
// //       // so elevationgain is the ONLY field which should be allowed to have negative values, cause poeple may go down hill while cycling
// //       if (
// //         !validInputs(distance, duration, elevationGain) ||
// //         !allPositive(distance, duration)
// //       )
// //         return alert('BSDK inputs have to be Positive Number');
// //       workout = new Cycling(
// //         inputDistance.value,
// //         inputDuration.value,
// //         [lat, lng],
// //         elevationGain.value
// //       );
// //       console.log(workout);
// //     }
// //     //
// //     // 5) add new OBJECT to WORKOUT ARRAYYYYYYYYYY
// //     this.#workouts.push(workout);
// //     //

// //     // 6) render WOROKOUT as MARKER on the MAP

// //     this._renderWorkoutMarker(workout);

// //     // 7) render WORKOUT on the LIST
// //     this._renderWorkout(workout);
// //   }
// //   // 6) render WOROKOUT as MARKER on the MAP
// //   _renderWorkoutMarker(workout) {
// //     console.log(this.#mapEvent);

// //     L.marker(workout.coords, {
// //       zIndexOffSet: 10,
// //       riseOffset: 200,
// //       riseOnHover: true,
// //       // shadowPane: 'shadowPane',
// //       // pane: 'markerPane',
// //       opacity: 0.75,
// //     })
// //       .addTo(this.#map)
// //       .bindPopup(
// //         L.popup({
// //           maxWidth: 250,
// //           minWidth: 100,
// //           keepInView: true,
// //           autoClose: false,
// //           closeOnClick: false,
// //           className: `${workout.type}-popup`,
// //         })
// //       )
// //       .setPopupContent(
// //         `${workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'}${workout.description}`
// //         //'workout'
// //         //  `${inputType.value} on ${workout.date}\n Distance: ${inputDistance.value} kms,  Duration: ${inputDuration.value} mins, Pace: ${workout.pace}`
// //       )
// //       .openPopup();
// //   }
// //   _renderWorkout(workout) {
// //     // so in this, we are going to do DOM MANIPULATION
// //     // we are now creating workout objects, which have all the data we need to display
// //     // hence we will create an HTML element and ask the ELEMENT to get their data from the OBJECT
// //     // as you can see below, there is a DESCRIPTION
// //     // so in our WORKOUT CLASS we create a method called _SETDESCRIPTION
// //     // no because WORKOUT has that METHOD, both running and cycling can call that method whenever an object is created,
// //     // the description for that object is set
// //     // but even tho the method is in WORKOUT class, its RUNNING AND CYCLING both can call it because of PROTOTYPAL INHERTIANCE
// //     //
// //     // the reason we call the _setDescription method in the CHILD classes of  - RUNNING AND CYCling
// //     // becasue the workout.type - VARIABLE is present inside them, and that VALUE is needed for important calculations
// //     //
// //     let html = `
// //         <li class="workout workout--${workout.type} " data-id="${workout.id}">
// //         <h2 class="workout__title">${workout.description}</h2>
// //         <div class="workout__details">
// //         <span class="workout__icon">${
// //           workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'
// //         }</span>
// //         <span class="workout__value">${workout.distance}</span>
// //         <span class="workout__unit">km</span>
// //         </div>
// //         <div class="workout__details">
// //         <span class="workout__icon">⏱</span>
// //         <span class="workout__value">${workout.duration}</span>
// //         <span class="workout__unit">min</span>
// //         </div>`;
// //     if (workout.type === 'running') {
// //       html += `<div class="workout__details">
// //           <span class="workout__icon">⚡️</span>
// //           <span class="workout__value">${workout.pace.toFixed(1)}</span>
// //           <span class="workout__unit">min/km</span>
// //           </div>
// //           <div class="workout__details">
// //           <span class="workout__icon">🦶🏼</span>
// //           <span class="workout__value">${workout.cadence}</span>
// //           <span class="workout__unit">spm</span>
// //           </div>
// //           </li>`;
// //     }
// //     if (workout.type === 'cycling') {
// //       html += `<div class="workout__details">
// //           <span class="workout__icon">⚡️</span>
// //           <span class="workout__value">${workout.speed.toFixed(1)}</span>
// //           <span class="workout__unit">km/h</span>
// //           </div>
// //           <div class="workout__details">
// //           <span class="workout__icon">⛰</span>
// //           <span class="workout__value">${workout.elevationGain}</span>
// //           <span class="workout__unit">m</span>
// //           </div>
// //           </li>`;
// //     }
// //     form.insertAdjacentHTML('afterend', html);
// //     this._hideForm();
// //   }
// //   // 8) HIDE FORM + clear INPUT FIELDS
// // }
// // const app = new App();
// // //
// // //
// /////////////////// lecture finish bsdk
// //
// //
// //
// //
// ///////////////////// Lecture 241 - MOVE marker on CLICK
// // //
// // //
// // class Workout {
// //   date = new Date();
// //   id = (Date.now() + '').slice(-20);
// //   clicks = 0;
// //   constructor(distance, duration, coords) {
// //     this.coords = coords; // so this has to be an array of latitude and longtitude [lat,lng]
// //     this.distance = distance; // this should be in KM
// //     this.duration = duration; // this should be in MINUTES
// //   }
// //   click() {
// //     // this is to show USER INTERFACE
// //     this.clicks++;
// //   }
// //   _setDescription() {
// //     // prettier-ignore;

// //     const months = [
// //       'January',
// //       'February',
// //       'March',
// //       'April',
// //       'May',
// //       'June',
// //       'July',
// //       'August',
// //       'September',
// //       'October',
// //       'November',
// //       'December',
// //     ];
// //     this.description = `${this.type[0].toUpperCase()}${this.type.slice(1)} on ${
// //       months[this.date.getMonth()]
// //     } on ${this.date.getDate()}`;
// //     console.log(this.description);
// //   }
// // }

// // class Running extends Workout {
// //   type = 'running';
// //   constructor(distance, duration, coords, cadence, pace) {
// //     super(distance, duration, coords);
// //     this.cadence = cadence;
// //     this.calcPace();
// //     this._setDescription();
// //   }
// //   calcPace() {
// //     // unit of this is MINUTES PER KM
// //     this.pace = this.duration / this.distance;
// //     return this.pace;
// //   }
// // }
// // class Cycling extends Workout {
// //   type = 'cycling';
// //   constructor(distance, duration, coords, elevationGain, speed) {
// //     super(distance, duration, coords);

// //     this.elevationGain = elevationGain;
// //     this.calcSpeed();
// //     this._setDescription();
// //   }
// //   calcSpeed() {
// //     // unit of this is KM PER HOUR
// //     this.speed = this.distance / (this.duration / 60);
// //     return this.speed;
// //   }
// // }

// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // Selectors
// // //
// // const form = document.querySelector('.form');
// // const containerWorkouts = document.querySelector('.workouts');
// // const inputType = document.querySelector('.form__input--type');
// // const inputDistance = document.querySelector('.form__input--distance');
// // const inputDuration = document.querySelector('.form__input--duration');
// // const inputCadence = document.querySelector('.form__input--cadence');
// // const inputElevation = document.querySelector('.form__input--elevation');

// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // API
// // // so till now we have made all the methods that are being USED ONLY by the APP object
// // // we want to count the number of clicks that will happen on the workout, now we will not display the number anywhere
// // // ESSENTIALLY IT IS TO MAKE THE PUBLIC INTERFACE OF THESE CLASSES A LITTLE BIT MORE COMPLETE
// // // BECAUSE WE ARE NOT CALLING ANY OF THE METHODS, OUTSIDE OF THE CLASSES THEMSELVES
// // // SO WE ARE NOT USING ANY PUBLIC INTERFACE HERE ON ANY OF THESE OBJECTS
// // // HENCE WE CHANGE IT, TO SEE HOW IT WOULD WORK
// // // Sooooooooooooooooo
// // // in the WORKOUT class we define a property called CLICK and set it to zero 0
// // // and then in the workout method, we just increase the counter
// // //
// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // APPLICATION - ARCHIETECTURE USING CLASSES
// // class App {
// //   #map;
// //   #mapEvent;
// //   #workouts = [];
// //   #mapZoomLevel = 15;
// //   constructor() {
// //     this._getPosition();
// //     form.addEventListener('submit', this._newWorkout.bind(this));
// //     inputType.addEventListener('change', this._toggleElevationField);
// //     // implementing move to marker on click
// //     // so here we want that the MAP moves to the location of the workout
// //     // but when we first load the page, there are zero workouts
// //     // SITUATION - we want to ATTACH the EVENTHANDLER on the ELEMENT WHICH HAS NOT BEEN CREATED YET
// //     // so where can we attach the EVENTHANDLER?
// //     // we use EVENT DELEGATION - and attach it to its PARENT ELEMENT
// //     // so now you go to the HTML file, and see THE PARENT ELEMENT of cycling/running is WORKOUT ELEMENT
// //     // you can also go to the website, and do inspect, and select console, and see the element which will CONTAIN the RUNNING/CYCLING
// //     // also we have already selected the element with document.querySelector()
// //     // so now that we are in the WORKOUT CLASS, where do we attach the EVENT HANDLER???
// //     // ALWAYS - in the CONSTRUCTOR function, so it is called as soon as the object is created
// //     containerWorkouts.addEventListener('click', this._moveToPopup.bind(this));
// //     // now remember, we called the ADDEVENTLISTENER on an ELEMENT which is returning to a METHOD/CALLbackFUNCTION
// //     // hence we need the THIS keywork to access the WORKOUT DATA,
// //     // the WORKOUT data is PRIVATE using #
// //     // therefore we have to BIND the THIS Keyword to the method
// //   }
// //   _moveToPopup(e) {
// //     const workoutEl = e.target.closest('.workout');
// //     //console.log(workoutEl);
// //     if (!workoutEl) return;
// //     // .find() - this is a method that can be called on an array, and it goes through the array and checks and returns the FIRST ELEMENT that satisfies the CONDITION
// //     const workout = this.#workouts.find(
// //       work => work.id === workoutEl.dataset.id
// //     );
// //     //console.log(workout);
// //     // so we are able to get all the data from that WORKOUT object
// //     // we now want to move the map to that location
// //     // so we have an MAP element
// //     // and using the LEAFLET library, they have a method which can already do this - SET VIEW
// //     this.#map.setView(workout.coords, this.#mapZoomLevel, {
// //       animate: true,
// //       pan: { duration: 5 },
// //     });
// //     workout.click();
// //     //console.log(workout);
// //   }

// //   _getPosition() {
// //     if (navigator.geolocation) {
// //       navigator.geolocation.getCurrentPosition(
// //         this._loadMap.bind(this),
// //         function () {
// //           alert('could not get POSITION chomu');
// //         }
// //       );
// //     }
// //   }
// //   _loadMap(position) {
// //     const { latitude } = position.coords;
// //     const { longitude } = position.coords;
// //     console.log('ho gaya');
// //     const coords = [latitude, longitude];
// //     this.#map = L.map('map').setView(coords, this.#mapZoomLevel);
// //     this.#map.on('click', this._showForm.bind(this));

// //     L.tileLayer('https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
// //       attribution:
// //         '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// //     }).addTo(this.#map);
// //   }
// //   _showForm(mapE) {
// //     this.#mapEvent = mapE;
// //     form.classList.remove('hidden');
// //     inputDistance.focus();
// //   }
// //   _hideForm(workout) {
// //     //clearing all input fields
// //     inputDistance.value =
// //       inputCadence.value =
// //       inputDuration.value =
// //       inputElevation.value =
// //         '';
// //     form.style.display === 'none';
// //     form.classList.add('hidden');
// //     setTimeout(() => (form.style.display = 'grid'), 1000);
// //   }
// //   _toggleElevationField() {
// //     inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
// //     inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
// //   }
// //   _newWorkout(e) {
// //     e.preventDefault();
// //     //
// //     // HELPER FUNCTION 1 - to check if all form field inputs are FINITE NUMBERS
// //     const validInputs = (...inputs) =>
// //       inputs.every(inp => Number.isFinite(inp));
// //     // HELPER FUNCTION 2 - to check if all form field inputs are POSITIVE numbers EXCEPT ELEVATION GAIN
// //     const allPositive = (...inputs) => inputs.every(inp => inp > 0);
// //     //
// //     // 1) get data from form
// //     // so GUARD CLAUSE - what we actually want, we check for the opposite
// //     const type = inputType.value;
// //     const duration = +inputDuration.value;
// //     const distance = +inputDistance.value;
// //     const { lat, lng } = this.#mapEvent.latlng;
// //     //
// //     let workout;

// //     // 2) check if data is valid
// //     if (type === 'running') {
// //       const cadence = +inputCadence.value;
// //       if (
// //         // !Number.isFinite(distance) ||
// //         // !Number.isFinite(duration) ||
// //         // !Number.isFinite(cadence)
// //         !validInputs(distance, duration, cadence) ||
// //         !allPositive(distance, duration, cadence)
// //       )
// //         return alert('BSDK inputs have to be Positive Number');
// //       // 3) if WORKOUT is RUNNING, create RUNNING object
// //       workout = new Running(
// //         inputDistance.value,
// //         inputDuration.value,
// //         [lat, lng],
// //         inputCadence.value
// //       );

// //       //console.log(workout);
// //     }
// //     // 4) if WORKOUT is CYCLING, create CYCLING object
// //     if (type === 'cycling') {
// //       const elevationGain = +inputElevation.value;
// //       // so elevationgain is the ONLY field which should be allowed to have negative values, cause poeple may go down hill while cycling
// //       if (
// //         !validInputs(distance, duration, elevationGain) ||
// //         !allPositive(distance, duration)
// //       )
// //         return alert('BSDK inputs have to be Positive Number');
// //       workout = new Cycling(
// //         inputDistance.value,
// //         inputDuration.value,
// //         [lat, lng],
// //         elevationGain.value
// //       );
// //       console.log(workout);
// //     }
// //     //
// //     // 5) add new OBJECT to WORKOUT ARRAYYYYYYYYYY
// //     this.#workouts.push(workout);
// //     //

// //     // 6) render WOROKOUT as MARKER on the MAP

// //     this._renderWorkoutMarker(workout);

// //     // 7) render WORKOUT on the LIST
// //     this._renderWorkout(workout);
// //   }
// //   // 6) render WOROKOUT as MARKER on the MAP
// //   _renderWorkoutMarker(workout) {
// //     //console.log(this.#mapEvent);

// //     L.marker(workout.coords, {
// //       zIndexOffSet: 10,
// //       riseOffset: 200,
// //       riseOnHover: true,
// //       // shadowPane: 'shadowPane',
// //       // pane: 'markerPane',
// //       opacity: 0.75,
// //     })
// //       .addTo(this.#map)
// //       .bindPopup(
// //         L.popup({
// //           maxWidth: 250,
// //           minWidth: 100,
// //           //keepInView: true,
// //           autoClose: false,
// //           closeOnClick: false,
// //           className: `${workout.type}-popup`,
// //         })
// //       )
// //       .setPopupContent(
// //         `${workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'}${workout.description}`
// //         //'workout'
// //       )
// //       .openPopup();
// //   }
// //   _renderWorkout(workout) {
// //     // so in this, we are going to do DOM MANIPULATION
// //     let html = `
// //         <li class="workout workout--${workout.type} " data-id="${workout.id}">
// //         <h2 class="workout__title">${workout.description}</h2>
// //         <div class="workout__details">
// //         <span class="workout__icon">${
// //           workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'
// //         }</span>
// //         <span class="workout__value">${workout.distance}</span>
// //         <span class="workout__unit">km</span>
// //         </div>
// //         <div class="workout__details">
// //         <span class="workout__icon">⏱</span>
// //         <span class="workout__value">${workout.duration}</span>
// //         <span class="workout__unit">min</span>
// //         </div>`;
// //     if (workout.type === 'running') {
// //       html += `<div class="workout__details">
// //           <span class="workout__icon">⚡️</span>
// //           <span class="workout__value">${workout.pace.toFixed(1)}</span>
// //           <span class="workout__unit">min/km</span>
// //           </div>
// //           <div class="workout__details">
// //           <span class="workout__icon">🦶🏼</span>
// //           <span class="workout__value">${workout.cadence}</span>
// //           <span class="workout__unit">spm</span>
// //           </div>
// //           </li>`;
// //     }
// //     if (workout.type === 'cycling') {
// //       html += `<div class="workout__details">
// //           <span class="workout__icon">⚡️</span>
// //           <span class="workout__value">${workout.speed.toFixed(1)}</span>
// //           <span class="workout__unit">km/h</span>
// //           </div>
// //           <div class="workout__details">
// //           <span class="workout__icon">⛰</span>
// //           <span class="workout__value">${workout.elevationGain}</span>
// //           <span class="workout__unit">m</span>
// //           </div>
// //           </li>`;
// //     }
// //     form.insertAdjacentHTML('afterend', html);
// //     this._hideForm();
// //   }
// // }
// // const app = new App();
// // //
// // //
// /////////////////// lecture finish bsdk
// //
// //
// //
// //
// ///////////////////// Lecture 242 - working with LOCAL STORAGE
// // //
// // //
// // class Workout {
// //   date = new Date();
// //   id = (Date.now() + '').slice(-20);
// //   clicks = 0;
// //   constructor(distance, duration, coords) {
// //     this.coords = coords; // so this has to be an array of latitude and longtitude [lat,lng]
// //     this.distance = distance; // this should be in KM
// //     this.duration = duration; // this should be in MINUTES
// //   }
// //   click() {
// //     // this is to show USER INTERFACE
// //     this.clicks++;
// //   }
// //   _setDescription() {
// //     // prettier-ignore;

// //     const months = [
// //       'January',
// //       'February',
// //       'March',
// //       'April',
// //       'May',
// //       'June',
// //       'July',
// //       'August',
// //       'September',
// //       'October',
// //       'November',
// //       'December',
// //     ];
// //     this.description = `${this.type[0].toUpperCase()}${this.type.slice(1)} on ${
// //       months[this.date.getMonth()]
// //     } on ${this.date.getDate()}`;
// //     console.log(this.description);
// //   }
// // }

// // class Running extends Workout {
// //   type = 'running';
// //   constructor(distance, duration, coords, cadence, pace) {
// //     super(distance, duration, coords);
// //     this.cadence = cadence;
// //     this.calcPace();
// //     this._setDescription();
// //   }
// //   calcPace() {
// //     // unit of this is MINUTES PER KM
// //     this.pace = this.duration / this.distance;
// //     return this.pace;
// //   }
// // }
// // class Cycling extends Workout {
// //   type = 'cycling';
// //   constructor(distance, duration, coords, elevationGain, speed) {
// //     super(distance, duration, coords);

// //     this.elevationGain = elevationGain;
// //     this.calcSpeed();
// //     this._setDescription();
// //   }
// //   calcSpeed() {
// //     // unit of this is KM PER HOUR
// //     this.speed = this.distance / (this.duration / 60);
// //     return this.speed;
// //   }
// // }

// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // Selectors
// // //
// // const form = document.querySelector('.form');
// // const containerWorkouts = document.querySelector('.workouts');
// // const inputType = document.querySelector('.form__input--type');
// // const inputDistance = document.querySelector('.form__input--distance');
// // const inputDuration = document.querySelector('.form__input--duration');
// // const inputCadence = document.querySelector('.form__input--cadence');
// // const inputElevation = document.querySelector('.form__input--elevation');

// // /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // // APPLICATION - ARCHIETECTURE USING CLASSES
// // class App {
// //   #map;
// //   #mapEvent;
// //   #workouts = [];
// //   #mapZoomLevel = 13;
// //   constructor() {
// //     // Get Users Position
// //     this._getPosition();

// //     // Get Data from Local Storage
// //     this._getLocalStorage();

// //     // Attach Event Handlers
// //     form.addEventListener('submit', this._newWorkout.bind(this));
// //     inputType.addEventListener('change', this._toggleElevationField);
// //     // implementing move to marker on click
// //     containerWorkouts.addEventListener('click', this._moveToPopup.bind(this));
// //   }

// //   _getLocalStorage() {
// //     // so we know that we always store information in the form of STRINGs, even if it is an object, we convert it and store it as string
// //     // but now we are GETTING the data from LOAL STORAGE
// //     // so this data also comes as STRING
// //     // but we can use this METHOD called JSON.PARSE()
// //     // this method takes in a string, and converts it back to an OBJECT
// //     const data = JSON.parse(localStorage.getItem('workouts'));
// //     //console.log(data);

// //     //Guard Clause, that if there is no data then simply return
// //     if (!data) return;
// //     this.#workouts = data;
// //     // console.log(this.#workouts);
// //     this.#workouts.forEach(work => this._renderWorkout(work));
// //     //
// //     // the reason we cannot use the line below, because of ASYNCHORNUS javascript
// //     // so constructor is called first, and all these methods will be executed
// //     // but the map takes time to load, as you have seen, so we cannot render markers on the map before it is loaded, therefore it gives error
// //     // what would the CORRECT place to render markers on the map?
// //     // in the load map method, cause once the map is loaded, then we can render the WORKOUTS from local storage
// //     // this.#workouts.forEach(work => this._renderWorkoutMarker(work));
// //   }
// //   _moveToPopup(e) {
// //     const workoutEl = e.target.closest('.workout');

// //     if (!workoutEl) return;
// //     // .find() - this is a method that can be called on an array, and it goes through the array and checks and returns the FIRST ELEMENT that satisfies the CONDITION
// //     const workout = this.#workouts.find(
// //       work => work.id === workoutEl.dataset.id
// //     );
// //     // and using the LEAFLET library, they have a method which can already do this - SET VIEW
// //     this.#map.setView(workout.coords, this.#mapZoomLevel, {
// //       animate: true,
// //       pan: { duration: 5 },
// //     });
// //     //workout.click();
// //     //console.log(workout);
// //   }

// //   _getPosition() {
// //     if (navigator.geolocation) {
// //       navigator.geolocation.getCurrentPosition(
// //         this._loadMap.bind(this),
// //         function () {
// //           alert('could not get POSITION chomu');
// //         }
// //       );
// //     }
// //   }
// //   //
// //   //
// //   _loadMap(position) {
// //     const { latitude } = position.coords;
// //     const { longitude } = position.coords;
// //     console.log('ho gaya');
// //     const coords = [latitude, longitude];
// //     this.#map = L.map('map').setView(coords, this.#mapZoomLevel);
// //     this.#map.on('click', this._showForm.bind(this));

// //     L.tileLayer('https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
// //       attribution:
// //         '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
// //     }).addTo(this.#map);
// //     //
// //     this.#workouts.forEach(work => this._renderWorkoutMarker(work));
// //   }
// //   //
// //   //
// //   _showForm(mapE) {
// //     this.#mapEvent = mapE;
// //     form.classList.remove('hidden');
// //     inputDistance.focus();
// //   }
// //   //
// //   //
// //   _hideForm(workout) {
// //     //clearing all input fields
// //     inputDistance.value =
// //       inputCadence.value =
// //       inputDuration.value =
// //       inputElevation.value =
// //         '';
// //     form.style.display === 'none';
// //     form.classList.add('hidden');
// //     setTimeout(() => (form.style.display = 'grid'), 1000);
// //   }
// //   //
// //   //
// //   _toggleElevationField() {
// //     inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
// //     inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
// //   }
// //   //
// //   //
// //   _newWorkout(e) {
// //     // so LOCAL STORAGE
// //     // everytime, the user CREATES a NEW WORKOUT, we want to store it in local storage
// //     // everytime, the user reloads the page - we load, the list of previous workout,
// //     // everytime, the user reloads the page - we render the workout list on the MAP
// //     // since everytime, a new workout is created, we need to save the workout in local storage
// //     // hence we do this shit in this method
// //     //
// //     // LOCAL STORAGE IS VERY HEAVY, AND WE SHOULD NOT USE IT TO STORE LARGE AMOUNTS OF DATA
// //     // BECAUSE IT WILL MASSIVELY SLOW DOWN YOUR APPLICATION
// //     //
// //     // LOCAL STORAGE IS AN API THAT THE BROWSER PROVIDES FOR US
// //     // AND WE CAN USE IT
// //     //
// //     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
// //     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
// //     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
// //     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
// //     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
// //     // so when we are working with LOCAL STORAGE
// //     // all the objects are that are stored in local storage, are stored as strings and then again converted to objects
// //     // PROTOTYPAL inheritance, the objects are able to inherit methods and functionality which are created from their PARENT object or via EXTENDS keyword from classes
// //     // and since these are just objects, converted, THEY DONT INERIHIT SHIT
// //     // so when using local storage you loose all this
// //     // a solution would be - to re create all of these objects using the DATA that is fetched
// //     // but its a lot of work
// //     // therefore we remove the CLICK method so that the APPLICATION can run without errors
// //     //
// //     // IN SHORT, OBJECTS COMING FROM LOCAL STORAGE, WILL NOT INHERIT ALL THE METHODS AS THEY DID PREVIOUSLY WHEN BEING CREATED
// //     //

// //     //     // READ LOCAL STORAGE API DOCUMENTATION
// //     //     The localStorage read-only property of the window interface allows you to access a Storage object for the Document's origin; the stored data is saved across browser sessions.
// //     //   localStorage is similar to sessionStorage, except that while localStorage data has no expiration time, sessionStorage data gets cleared when the page session ends — that is, when the page is closed. (localStorage data for a document loaded in a "private browsing" or "incognito" session is cleared when the last "private" tab is closed.)

// //     // Value
// //     // A Storage object which can be used to access the current origin's local storage space.

// //     // Exceptions
// //     // SecurityError
// //     // Thrown in one of the following cases:

// //     // The origin is not a valid scheme/host/port tuple. This can happen if the origin uses the file: or data: schemes, for example.
// //     // The request violates a policy decision. For example, the user has configured the browsers to prevent the page from persisting data.
// //     // Note that if the user blocks cookies, browsers will probably interpret this as an instruction to prevent the page from persisting data.

// //     // Description
// //     // The keys and the values stored with localStorage are always in the UTF-16 string format, which uses two bytes per character. As with objects, integer keys are automatically converted to strings.

// //     // localStorage data is specific to the protocol of the document. In particular, for a site loaded over HTTP (e.g., http://example.com), localStorage returns a different object than localStorage for the corresponding site loaded over HTTPS (e.g., https://example.com).

// //     // For documents loaded from file: URLs (that is, files opened in the browser directly from the user's local filesystem, rather than being served from a web server) the requirements for localStorage behavior are undefined and may vary among different browsers.

// //     // In all current browsers, localStorage seems to return a different object for each file: URL. In other words, each file: URL seems to have its own unique local-storage area. But there are no guarantees about that behavior, so you shouldn't rely on it because, as mentioned above, the requirements for file: URLs remain undefined. So it's possible that browsers may change their file: URL handling for localStorage at any time. In fact some browsers have changed their handling for it over time.

// //     // Examples
// //     // The following snippet accesses the current domain's local Storage object and adds a data item to it using Storage.setItem().

// //     // JS
// //     // localStorage.setItem("myCat", "Tom");
// //     // The syntax for reading the localStorage item is as follows:

// //     // JS
// //     // const cat = localStorage.getItem("myCat");
// //     // The syntax for removing the localStorage item is as follows:

// //     // JS
// //     // localStorage.removeItem("myCat");
// //     // The syntax for removing all the localStorage items is as follows:

// //     // JS
// //     // localStorage.clear();

// //     e.preventDefault();
// //     //
// //     // HELPER FUNCTION 1 - to check if all form field inputs are FINITE NUMBERS
// //     const validInputs = (...inputs) =>
// //       inputs.every(inp => Number.isFinite(inp));
// //     // HELPER FUNCTION 2 - to check if all form field inputs are POSITIVE numbers EXCEPT ELEVATION GAIN
// //     const allPositive = (...inputs) => inputs.every(inp => inp > 0);
// //     //
// //     // 1) get data from form
// //     // so GUARD CLAUSE - what we actually want, we check for the opposite
// //     const type = inputType.value;
// //     const duration = +inputDuration.value;
// //     const distance = +inputDistance.value;
// //     const { lat, lng } = this.#mapEvent.latlng;
// //     //
// //     let workout;

// //     // 2) check if data is valid
// //     if (type === 'running') {
// //       const cadence = +inputCadence.value;
// //       if (
// //         // !Number.isFinite(distance) ||
// //         // !Number.isFinite(duration) ||
// //         // !Number.isFinite(cadence)
// //         !validInputs(distance, duration, cadence) ||
// //         !allPositive(distance, duration, cadence)
// //       )
// //         return alert('BSDK inputs have to be Positive Number');
// //       // 3) if WORKOUT is RUNNING, create RUNNING object
// //       workout = new Running(
// //         inputDistance.value,
// //         inputDuration.value,
// //         [lat, lng],
// //         inputCadence.value
// //       );
// //       //console.log(workout);
// //     }
// //     // 4) if WORKOUT is CYCLING, create CYCLING object
// //     if (type === 'cycling') {
// //       const elevationGain = +inputElevation.value;
// //       // so elevationgain is the ONLY field which should be allowed to have negative values, cause poeple may go down hill while cycling
// //       if (
// //         !validInputs(distance, duration, elevationGain) ||
// //         !allPositive(distance, duration)
// //       )
// //         return alert('BSDK inputs have to be Positive Number');
// //       workout = new Cycling(
// //         inputDistance.value,
// //         inputDuration.value,
// //         [lat, lng],
// //         elevationGain.value
// //       );
// //       console.log(workout);
// //     }
// //     //
// //     // 5) add new OBJECT to WORKOUT ARRAYYYYYYYYYY
// //     this.#workouts.push(workout);
// //     //

// //     // 6) render WOROKOUT as MARKER on the MAP

// //     this._renderWorkoutMarker(workout);

// //     // 7) render WORKOUT on the LIST
// //     this._renderWorkout(workout);

// //     // Store WORKOUT in local STORAGE
// //     this._setLocalStorage();
// //   }
// //   _setLocalStorage() {
// //     //console.log(this.#workouts);
// //     localStorage.setItem('workouts', JSON.stringify(this.#workouts));
// //     //console.log(localStorage);
// //     //
// //   }
// //   // 6) render WOROKOUT as MARKER on the MAP
// //   _renderWorkoutMarker(workout) {
// //     //console.log(this.#mapEvent);

// //     L.marker(workout.coords, {
// //       zIndexOffSet: 10,
// //       riseOffset: 200,
// //       riseOnHover: true,
// //       // shadowPane: 'shadowPane',
// //       // pane: 'markerPane',
// //       opacity: 0.75,
// //     })
// //       .addTo(this.#map)
// //       .bindPopup(
// //         L.popup({
// //           maxWidth: 250,
// //           minWidth: 100,
// //           //keepInView: true,
// //           autoClose: false,
// //           closeOnClick: false,
// //           className: `${workout.type}-popup`,
// //         })
// //       )
// //       .setPopupContent(
// //         `${workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'}${workout.description}`
// //         //'workout'
// //       )
// //       .openPopup();
// //   }
// //   _renderWorkout(workout) {
// //     // so in this, we are going to do DOM MANIPULATION
// //     let html = `
// //         <li class="workout workout--${workout.type} " data-id="${workout.id}">
// //         <h2 class="workout__title">${workout.description}</h2>
// //         <div class="workout__details">
// //         <span class="workout__icon">${
// //           workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'
// //         }</span>
// //         <span class="workout__value">${workout.distance}</span>
// //         <span class="workout__unit">km</span>
// //         </div>
// //         <div class="workout__details">
// //         <span class="workout__icon">⏱</span>
// //         <span class="workout__value">${workout.duration}</span>
// //         <span class="workout__unit">min</span>
// //         </div>`;
// //     if (workout.type === 'running') {
// //       html += `<div class="workout__details">
// //           <span class="workout__icon">⚡️</span>
// //           <span class="workout__value">${workout.pace.toFixed(1)}</span>
// //           <span class="workout__unit">min/km</span>
// //           </div>
// //           <div class="workout__details">
// //           <span class="workout__icon">🦶🏼</span>
// //           <span class="workout__value">${workout.cadence}</span>
// //           <span class="workout__unit">spm</span>
// //           </div>
// //           </li>`;
// //     }
// //     if (workout.type === 'cycling') {
// //       html += `<div class="workout__details">
// //           <span class="workout__icon">⚡️</span>
// //           <span class="workout__value">${workout.speed.toFixed(1)}</span>
// //           <span class="workout__unit">km/h</span>
// //           </div>
// //           <div class="workout__details">
// //           <span class="workout__icon">⛰</span>
// //           <span class="workout__value">${workout.elevationGain}</span>
// //           <span class="workout__unit">m</span>
// //           </div>
// //           </li>`;
// //     }
// //     form.insertAdjacentHTML('afterend', html);
// //     this._hideForm();
// //   }
// //   reset() {
// //     localStorage.removeItem('workouts');
// //     // location is basically, a LARGE object on the BROWSER
// //     // it contains a LOT of METHODS
// //     // and we can use one of them to RELOAD the page
// //     location.reload();
// //   }
// // }
// // const app = new App();
// // //
// // //
// /////////////////// lecture finish bsdk
// //
// //
// //
// //
// ///////////////////// Lecture 24
// //
// //
// class Workout {
//   date = new Date();
//   id = (Date.now() + '').slice(-20);
//   clicks = 0;
//   constructor(distance, duration, coords) {
//     this.coords = coords; // so this has to be an array of latitude and longtitude [lat,lng]
//     this.distance = distance; // this should be in KM
//     this.duration = duration; // this should be in MINUTES
//   }
//   click() {
//     // this is to show USER INTERFACE
//     this.clicks++;
//   }
//   _setDescription() {
//     // prettier-ignore;
//     // this place has ignored prettier for a reason

//     const months = [
//       'January',
//       'February',
//       'March',
//       'April',
//       'May',
//       'June',
//       'July',
//       'August',
//       'September',
//       'October',
//       'November',
//       'December',
//     ];
//     this.description = `${this.type[0].toUpperCase()}${this.type.slice(1)} on ${
//       months[this.date.getMonth()]
//     } on ${this.date.getDate()}`;
//     console.log(this.description);
//   }
// }

// class Running extends Workout {
//   type = 'running';
//   constructor(distance, duration, coords, cadence, pace) {
//     super(distance, duration, coords);
//     this.cadence = cadence;
//     this.calcPace();
//     this._setDescription();
//   }
//   calcPace() {
//     // unit of this is MINUTES PER KM
//     this.pace = this.duration / this.distance;
//     return this.pace;
//   }
// }
// class Cycling extends Workout {
//   type = 'cycling';
//   constructor(distance, duration, coords, elevationGain, speed) {
//     super(distance, duration, coords);

//     this.elevationGain = elevationGain;
//     this.calcSpeed();
//     this._setDescription();
//   }
//   calcSpeed() {
//     // unit of this is KM PER HOUR
//     this.speed = this.distance / (this.duration / 60);
//     return this.speed;
//   }
// }

// /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // Selectors
// //
// const form = document.querySelector('.form');
// const containerWorkouts = document.querySelector('.workouts');
// const inputType = document.querySelector('.form__input--type');
// const inputDistance = document.querySelector('.form__input--distance');
// const inputDuration = document.querySelector('.form__input--duration');
// const inputCadence = document.querySelector('.form__input--cadence');
// const inputElevation = document.querySelector('.form__input--elevation');

// /////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
// // APPLICATION - ARCHIETECTURE USING CLASSES
// class App {
//   #map;
//   #mapEvent;
//   #workouts = [];
//   #mapZoomLevel = 13;
//   constructor() {
//     // Get Users Position
//     this._getPosition();

//     // Get Data from Local Storage
//     this._getLocalStorage();

//     // Attach Event Handlers
//     form.addEventListener('submit', this._newWorkout.bind(this));
//     inputType.addEventListener('change', this._toggleElevationField);
//     // implementing move to marker on click
//     containerWorkouts.addEventListener('click', this._moveToPopup.bind(this));
//   }

//   _getLocalStorage() {
//     // but now we are GETTING the data from LOAL STORAGE

//     const data = JSON.parse(localStorage.getItem('workouts'));
//     //console.log(data);

//     //Guard Clause, that if there is no data then simply return
//     if (!data) return;
//     this.#workouts = data;
//     // console.log(this.#workouts);
//     this.#workouts.forEach(work => this._renderWorkout(work));
//     //
//     // the reason we cannot use the line below, because of ASYNCHORNUS javascript

//     // this.#workouts.forEach(work => this._renderWorkoutMarker(work));
//   }
//   _moveToPopup(e) {
//     const workoutEl = e.target.closest('.workout');

//     if (!workoutEl) return;
//     // .find() - this is a method that can be called on an array, and it goes through the array and checks and returns the FIRST ELEMENT that satisfies the CONDITION
//     const workout = this.#workouts.find(
//       work => work.id === workoutEl.dataset.id,
//     );
//     // and using the LEAFLET library, they have a method which can already do this - SET VIEW
//     this.#map.setView(workout.coords, this.#mapZoomLevel, {
//       animate: true,
//       pan: { duration: 5 },
//     });
//     //workout.click();
//     //console.log(workout);
//   }

//   _getPosition() {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         this._loadMap.bind(this),
//         function () {
//           alert('could not get POSITION chomu');
//         },
//       );
//     }
//   }
//   //
//   //
//   _loadMap(position) {
//     const { latitude } = position.coords;
//     const { longitude } = position.coords;
//     console.log('ho gaya');
//     const coords = [latitude, longitude];
//     this.#map = L.map('map').setView(coords, this.#mapZoomLevel);
//     this.#map.on('click', this._showForm.bind(this));

//     L.tileLayer('https://tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
//       attribution:
//         '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
//     }).addTo(this.#map);
//     //
//     this.#workouts.forEach(work => this._renderWorkoutMarker(work));
//   }
//   //
//   //
//   _showForm(mapE) {
//     this.#mapEvent = mapE;
//     form.classList.remove('hidden');
//     inputDistance.focus();
//   }
//   //
//   //
//   _hideForm(workout) {
//     //clearing all input fields
//     inputDistance.value =
//       inputCadence.value =
//       inputDuration.value =
//       inputElevation.value =
//         '';
//     form.style.display === 'none';
//     form.classList.add('hidden');
//     setTimeout(() => (form.style.display = 'grid'), 1000);
//   }
//   //
//   //
//   _toggleElevationField() {
//     inputElevation.closest('.form__row').classList.toggle('form__row--hidden');
//     inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
//   }
//   //
//   //
//   _newWorkout(e) {
//     e.preventDefault();
//     //
//     // HELPER FUNCTION 1 - to check if all form field inputs are FINITE NUMBERS
//     const validInputs = (...inputs) =>
//       inputs.every(inp => Number.isFinite(inp));
//     // HELPER FUNCTION 2 - to check if all form field inputs are POSITIVE numbers EXCEPT ELEVATION GAIN
//     const allPositive = (...inputs) => inputs.every(inp => inp > 0);
//     //
//     // 1) get data from form
//     // so GUARD CLAUSE - what we actually want, we check for the opposite
//     const type = inputType.value;
//     const duration = +inputDuration.value;
//     const distance = +inputDistance.value;
//     const { lat, lng } = this.#mapEvent.latlng;
//     //
//     let workout;

//     // 2) check if data is valid
//     if (type === 'running') {
//       const cadence = +inputCadence.value;
//       if (
//         // !Number.isFinite(distance) ||
//         // !Number.isFinite(duration) ||
//         // !Number.isFinite(cadence)
//         !validInputs(distance, duration, cadence) ||
//         !allPositive(distance, duration, cadence)
//       )
//         return alert('BSDK inputs have to be Positive Number');
//       // 3) if WORKOUT is RUNNING, create RUNNING object
//       workout = new Running(
//         inputDistance.value,
//         inputDuration.value,
//         [lat, lng],
//         inputCadence.value,
//       );
//       //console.log(workout);
//     }
//     // 4) if WORKOUT is CYCLING, create CYCLING object
//     if (type === 'cycling') {
//       const elevationGain = +inputElevation.value;
//       // so elevationgain is the ONLY field which should be allowed to have negative values, cause poeple may go down hill while cycling
//       if (
//         !validInputs(distance, duration, elevationGain) ||
//         !allPositive(distance, duration)
//       )
//         return alert('BSDK inputs have to be Positive Number');
//       workout = new Cycling(
//         inputDistance.value,
//         inputDuration.value,
//         [lat, lng],
//         elevationGain.value,
//       );
//       console.log(workout);
//     }
//     //
//     // 5) add new OBJECT to WORKOUT ARRAYYYYYYYYYY
//     this.#workouts.push(workout);
//     //

//     // 6) render WOROKOUT as MARKER on the MAP

//     this._renderWorkoutMarker(workout);

//     // 7) render WORKOUT on the LIST
//     this._renderWorkout(workout);

//     // Store WORKOUT in local STORAGE
//     this._setLocalStorage();
//   }
//   _setLocalStorage() {
//     //console.log(this.#workouts);
//     localStorage.setItem('workouts', JSON.stringify(this.#workouts));
//     //console.log(localStorage);
//     //
//   }
//   // 6) render WOROKOUT as MARKER on the MAP
//   _renderWorkoutMarker(workout) {
//     //console.log(this.#mapEvent);

//     L.marker(workout.coords, {
//       zIndexOffSet: 10,
//       riseOffset: 200,
//       riseOnHover: true,
//       // shadowPane: 'shadowPane',
//       // pane: 'markerPane',
//       opacity: 0.75,
//     })
//       .addTo(this.#map)
//       .bindPopup(
//         L.popup({
//           maxWidth: 250,
//           minWidth: 100,
//           //keepInView: true,
//           autoClose: false,
//           closeOnClick: false,
//           className: `${workout.type}-popup`,
//         }),
//       )
//       .setPopupContent(
//         `${workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'}${workout.description}`,
//         //'workout'
//       )
//       .openPopup();
//   }
//   _renderWorkout(workout) {
//     // so in this, we are going to do DOM MANIPULATION
//     let html = `
//         <li class="workout workout--${workout.type} " data-id="${workout.id}">
//         <h2 class="workout__title">${workout.description}</h2>
//         <div class="workout__details">
//         <span class="workout__icon">${
//           workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'
//         }</span>
//         <span class="workout__value">${workout.distance}</span>
//         <span class="workout__unit">km</span>
//         </div>
//         <div class="workout__details">
//         <span class="workout__icon">⏱</span>
//         <span class="workout__value">${workout.duration}</span>
//         <span class="workout__unit">min</span>
//         </div>`;
//     if (workout.type === 'running') {
//       html += `<div class="workout__details">
//           <span class="workout__icon">⚡️</span>
//           <span class="workout__value">${workout.pace.toFixed(1)}</span>
//           <span class="workout__unit">min/km</span>
//           </div>
//           <div class="workout__details">
//           <span class="workout__icon">🦶🏼</span>
//           <span class="workout__value">${workout.cadence}</span>
//           <span class="workout__unit">spm</span>
//           </div>
//           </li>`;
//     }
//     if (workout.type === 'cycling') {
//       html += `<div class="workout__details">
//           <span class="workout__icon">⚡️</span>
//           <span class="workout__value">${workout.speed.toFixed(1)}</span>
//           <span class="workout__unit">km/h</span>
//           </div>
//           <div class="workout__details">
//           <span class="workout__icon">⛰</span>
//           <span class="workout__value">${workout.elevationGain}</span>
//           <span class="workout__unit">m</span>
//           </div>
//           </li>`;
//     }
//     form.insertAdjacentHTML('afterend', html);
//     this._hideForm();
//   }
//   reset() {
//     localStorage.removeItem('workouts');
//     // location is basically, a LARGE object on the BROWSER
//     // it contains a LOT of METHODS
//     // and we can use one of them to RELOAD the page
//     location.reload();
//   }
// }
// const app = new App();
//
//
/////////////////// lecture finish bsdk
//
//
// lecture mapty restarting //
// restarting on 18th october 2026, compound affect//
//
// const abcdeghijk = 123;
// console.log(abcdeghijk);
//
console.log('motherfucking going to build rankk finally, you got this');
//
// // //
// // //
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
// //    secondCallBackFunctionCalledOnError(){}
//  );
// we should test if its an old browser and see if geo location exists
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
//     },
//   );
// }
//

class Workout {
  date = new Date();
  id = (Date.now() + '').slice(-10);
  clicks = 0;

  constructor(coords, duration, distance) {
    this.coords = coords;
    this.duration = duration;
    this.distance = distance;
  }
  _click() {
    this.clicks++;
  }
  _setDescription() {
    //    prettier - ignore;
    const months = [
      'january',
      'february',
      'march',
      'april',
      'may',
      'june',
      'july',
      'august',
      'september,',
      'october',
      'november',
      'december',
    ];
    this.description = `${this.type[0].toUpperCase()}${this.type.slice(1)} on ${months[this.date.getMonth()]} ${this.date.getDate()} `;
  }
}

class Running extends Workout {
  type = 'running';
  constructor(coords, duration, distance, cadence) {
    super(coords, duration, distance);
    this.cadence = cadence;
    this.calPace();
    this._setDescription();
  }
  calPace() {
    this.pace = this.duration / this.distance;
    return this.pace;
  }
}
class Cycling extends Workout {
  type = 'cycling';
  constructor(coords, duration, distance, elevationGain) {
    super(coords, duration, distance);
    this.elevationGain = elevationGain;
    this.calSpeed();
    this._setDescription();
  }
  calSpeed() {
    this.speed = this.distance / (this.duration / 60);
    return this.speed;
  }
}

// const run1 = new Running([39, -12], 23, 32, 12);
// const cycling1 = new Cycling([37, -13], 24, 32, 232);

// console.log(run1);
// console.log(cycling1);

const form = document.querySelector('.form');
const containerWorkouts = document.querySelector('.workouts');
const inputType = document.querySelector('.form__input--type');
const inputDistance = document.querySelector('.form__input--distance');
const inputDuration = document.querySelector('.form__input--duration');
const inputCadence = document.querySelector('.form__input--cadence');
const inputElevation = document.querySelector('.form__input--elevation');
let map;
let mapEvent;

class App {
  // setting up global variables as properties of the App Class
  #map;
  #mapEvent;
  #mapZoomLevel = 16;
  #workouts = [];

  constructor() {
    //get users position
    this._getPosition();

    //get data from local storage
    this._getLocalStorage();

    //attach event handlers
    form.addEventListener('submit', this._newWorkout.bind(this));
    inputType.addEventListener('change', this._toggleElevationFeild.bind(this));
    containerWorkouts.addEventListener('click', this._moveToPopup.bind(this));
  }
  _getPosition() {
    if (navigator.geolocation)
      navigator.geolocation.getCurrentPosition(
        this._loadMap.bind(this),
        function () {
          alert('could not get your position');
        },
      );
  }

  _loadMap(position) {
    //  console.log(position);
    const { latitude } = position.coords;
    const { longitude } = position.coords;
    const coords = [latitude, longitude];

    // console.log(latitude);
    // console.log(longitude);
    // console.log(coords);
    // console.log(`https://www.google.com/maps/@${latitude},${longitude}`);
    // console.log(playerFirstName);
    // console.log(this);

    this.#map = L.map('map').setView(coords, this.#mapZoomLevel);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(this.#map);

    this.#map.on('click', this._showForm.bind(this));

    this.#workouts.forEach(work => {
      this._renderWorkoutMarker(work);
    });
  }
  _showForm(mapE) {
    console.log(mapE);
    this.#mapEvent = mapE;
    form.classList.remove('hidden');
    inputDistance.focus();
  }

  _hideForm() {
    inputCadence.value =
      inputDistance.value =
      inputDuration.value =
      inputElevation.value =
        '';
    form.style.display = 'none';
    form.classList.add('hidden');
    setTimeout(() => (form.style.display = 'grid'), 1000);
  }

  _toggleElevationFeild() {
    {
      inputElevation
        .closest('.form__row')
        .classList.toggle('form__row--hidden');
      inputCadence.closest('.form__row').classList.toggle('form__row--hidden');
    }
  }
  _newWorkout(e) {
    const validInputs = (...inputs) =>
      inputs.every(inp => Number.isFinite(inp));
    const allPositive = (...inputs) => inputs.every(inps => inps > 0);

    e.preventDefault();
    const { lat, lng } = this.#mapEvent.latlng;
    let workout;
    console.log(this);
    console.log(mapEvent);

    // get data from form
    const type = inputType.value;
    console.log(type);
    const duration = +inputDuration.value;
    const distance = +inputDistance.value;
    // check id data entered is valid

    // create a workout , check if running
    if (type === 'running') {
      const cadence = +inputCadence.value;
      if (
        // !Number.isFinite(distance) ||
        // !Number.isFinite(duration) ||
        // !Number.isFinite(cadence)
        !validInputs(distance, duration, cadence) ||
        !allPositive(distance, duration, cadence)
      )
        return alert('Input numbers have to be Finite Numbers');

      workout = new Running([lat, lng], distance, duration, cadence);
    }

    // create a workout, check if cycling
    if (type === 'cycling') {
      const elevationGain = +inputElevation.value;
      if (
        !validInputs(distance, duration, elevationGain) ||
        !allPositive(distance, duration)
      )
        return alert('Input numbers have to be Finite Numbers');
      workout = new Cycling([lat, lng], distance, duration, elevationGain);
    }

    // add new object to workouts array
    this.#workouts.push(workout);
    console.log(this.#workouts);

    // render workout marker
    this._renderWorkoutMarker(workout);

    // render workout
    this._renderWorkout(workout);

    // clear input feilds AND hide form
    this._hideForm();

    // increasing click to use pblic interface
    this._setLocalStorage();
  }
  _renderWorkoutMarker(workout) {
    L.marker(workout.coords)
      .addTo(this.#map)
      .bindPopup(
        L.popup({
          maxWidth: 250,
          miWidth: 10,
          //maxheight: 20,
          autoClose: false,
          closeOnClick: false,
          className: `${workout.type}-popup`,
        }),
      )
      .setPopupContent(
        `${workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'} ${workout.description}`,
      )
      .openPopup();
  }
  _renderWorkout(workout) {
    let html = `
    <li class="workout workout--${workout.type}" data-id="${workout.id}">
    <h2 class="workout__title">${workout.description}</h2>
    <div class="workout__details">
    <span class="workout__icon">${workout.type === 'running' ? '🏃‍♂️' : '🚴‍♀️'}</span>
    <span class="workout__value">${workout.distance}</span>
    <span class="workout__unit">km</span>
    </div>
    <div class="workout__details">
    <span class="workout__icon">⏱</span>
    <span class="workout__value">${workout.duration}</span>
    <span class="workout__unit">min</span>
    </div>
    `;
    if (workout.type === 'running')
      html += `
    <div class="workout__details">
    <span class="workout__icon">⚡️</span>
    <span class="workout__value">${workout.pace.toFixed(1)}</span>
    <span class="workout__unit">min/km</span>
    </div>
    <div class="workout__details">
    <span class="workout__icon">🦶🏼</span>
    <span class="workout__value">${workout.cadence}</span>
    <span class="workout__unit">spm</span>
    </div>
    </li> 
    `;
    if (workout.type === 'cycling')
      html += `
    <div class="workout__details">
    <span class="workout__icon">⚡️</span>
    <span class="workout__value">${workout.speed.toFixed(1)}</span>
    <span class="workout__unit">km/h</span>
    </div>
    <div class="workout__details">
    <span class="workout__icon">⛰</span>
    <span class="workout__value">${workout.elevationGain}</span>
    <span class="workout__unit">m</span>
    </div>
    </li>
    `;
    form.insertAdjacentHTML('afterend', html);
  }
  _moveToPopup(e) {
    const workoutEl = e.target.closest('.workout');
    // console.log(workoutEl);
    if (!workoutEl) return;
    const workout = this.#workouts.find(
      work => work.id === workoutEl.dataset.id,
    );
    // console.log(workout);
    this.#map.setView(workout.coords, this.#mapZoomLevel, {
      animate: true,
      pan: {
        duration: 5,
      },
    });
    // workout._click();
  }
  _setLocalStorage() {
    localStorage.setItem('workouts', JSON.stringify(this.#workouts));
  }
  _getLocalStorage() {
    const data = JSON.parse(localStorage.getItem('workouts'));
    console.log(data);
    if (!data) return;
    this.#workouts = data;
    this.#workouts.forEach(work => {
      this._renderWorkout(work);
    });
    //console.log(this.#workouts);
  }
  reset() {
    localStorage.removeItem('workouts');
    location.reload();
  }
}

const app = new App();
