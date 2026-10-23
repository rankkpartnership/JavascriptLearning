'use strict';

///////////////////////////////////////
//
//
///////////////////// Lecture 247 - ASYNCHRONOUS JAVASCRIPT , AJAX AND API
//
// what asyncchronous javascript is?
// which is basically AJAX calls to APIs
// to really understand what asynchronous JS is, we need to know what synchronous JS is
// most of the code we have written till now is synchronous JS, this means -
// 1) code is executed line by line
// 2) each line of code, waits for the previous line to finish EXECUTION
// this has some problems, like if we have an alert window, all code execution will stop till the OKAY button is clicked on the alert popup
// so SYNCHRONOUS JS is BLOCKING
// this is BAD
// so like a TIMEOUT, it is ASYNCHRONOUS JS, because while the timer is running in the background, the code will not be stopped
// the callBack function of the TIMEOUT will only be called when the timer is complete
//
// soooooooooooooooooooooooooooooo
// ASYNCHRONOUS javascript -
// 1) does not WAIT for asynchronous js tasks to finish, it simply initiates, then moves to the next line of code
// 2) ASYNCHRONOUS JS is NON BLOCKING
//
// in the CASE OF A TIMER FUNCTION, the callBACK function is ASYNCHRONOUS
// when the TIMER finally RUNS out, the callBACK function will be executed
//
// ASYNCHRONOUS PROGRAMMING IS ALL ABOUT CO-ORDINATING THE BEHAVIOR OF OUR PROGRAM OVER A CERTAIN PERIOD OF TIME
//
// PLEASE UNDERSTAND THAT A CALLBACK FUNCTION DOES NOT SIMPLY MEAN IT IS ASYNCHRONOUS
// for example - the .map() this is  a METHOD on an array but this HAPPENS immediately and IS NOT asynchronous
//
// PLEASE UNDERSTAND THAT A addEVENTLISTNER  DOES NOT SIMPLY MEAN IT IS ASYNCHRONOUS
//
//
//
//
// AJAX CALLS ARE THE MOST IMPORTANT USE CASE OF ASYNCHRONOUS JAVASCRIPT
//
// definition - ASYNCHRONOUS JAVASCRIPT
// ASYNCHRONOUS JAVASCRIPT AND XML: Allow us to communicate with remote web servers in an ASYNCHRONOUS way. with AJAX calls we can request data from web servers DYNAMICALLY
//
// definition - API - Application Programming Interface
// Piece of software that can be used by another peice of software, in order to allow applications to talk to each other
// in JS there are countless typyes of APIs, like
// 1) DOM API
// 2) GEOLOCATION API
// 3)  OWN CLASS APIs  etc.
// so objects made from a CLASS can be seen as SELF CONTAINED, ENCAPSULATED peices of software, that other pieces of sofrware can interact with
//
//
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
// 4) ONLINE APIs
// THIS IS ALSO KNOWN AS WEB APIs
// THIS IS ALSO KNOWN SIMPLY AS APIs
// - ESSENTIALLY AN APPLICATION RUNNING ON A WEB SERVER, WHICH RECEIVES REQUESTS FOR DATA, THEN RETRIEVES THIS DATA FROM SOME DATABASE AND SENDS IT BACK TO THE CLIENT
//
// we can also make our own APIs, but for that we will need NODE JS
// which will create databases on ther web server
//
// or - THIRD PARTY APIs
// we can also use the APIs other JS developpers have made, and receive data from them
//
//
// so when we USE javascript,
// using APIs we can use AJAX calls to request the WEBSERVER for some data
// and the server also accepts the request and sends the DATA
// earlier, AJAX calls would be returned with XML data
// but thats OLD NOW,
// the NEW way to receive DATA from web serves is JASON
// JASON is basically an object converted to a STRING
// JASON is the MOST Popular API data format
//
//
//
// API URL change - new URL === https://countries-api-836d.onrender.com/countries/
//
//
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 249 - FIRST AJAX call: XML HTTP request
// //
// //
// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');
// //
// //
// const getCountryData = function (country) {
//   // the oldest way to do AJAX call in JAVASCRIPT - XML HTTP request FUNCTION,
//   // and then you can store it in a variable
//   //
//   const request = new XMLHttpRequest();
//   //
//   // we want to see how AJAX calls used to HANDLED with EVENTS and CALLBACK functions
//   // when you see public APIs on GITHUB you need to see these 3 things
//   // 1) AUTH 2) HTTPS 3) CORS- Cross Origin Resource Sharing
//   // API ENDPOINT - is basically another name that we will need
//   //
//   // syntax
//   // nameOfVariableWithXMLRequest.open('TypeOfRequest','StringContainingURL_ToWhichRequestIsToBeMAde')
//   // TypeOfRequest - this could be 'GET' (this is the request to get data) or other shit like that
//   request.open(
//     'GET',
//     `https://countries-api-836d.onrender.com/countries/name/${country}`
//   );
//   // now the way we open the request, we also need to send the request
//   //
//   // data = request.send();
//   // when we send the request, you have to keep in mind, we cannot store it in a variable because, we havent received the data from the request yet
//   // so this is the ASYNCHRONOUS + NON BLOCKING - javascript
//   //let data1;
//   request.send();
//   // console.log(request.responseText);
//   //
//   request.addEventListener('load', function () {
//     console.log(this.responseText);
//     // the THIS keyword here points to the REQUEST variable
//     // so we can also do request.responseText
//     //
//     // the data we are receiving from the API
//     // this DATA is in the form of JSON
//     // and we need it in JAVASCRIPT OBJECTS
//     // so we have to CONVERT it
//     // that is done by JSON.parse()
//     //
//     //   const data = JSON.parse(this.responseText);
//     // so this data we are receving and when we see it, it is an array which has one object
//     // so we just DE-STRUCTURE the array
//     //
//     const [data] = JSON.parse(this.responseText);
//     console.log(data);
//     const html = `
//                 <article class="country">
//                     <img class="country__img" src="${data.flag}" />
//                     <div class="country__data">
//                     <h3 class="country__name">${data.name}</h3>
//                     <h4 class="country__region">${data.region}</h4>
//                     <p class="country__row"><span>👫</span>${(
//                       Number(data.population) / 1000000
//                     ).toFixed(2)} m people</p>
//                     <p class="country__row"><span>🗣️</span>${
//                       data.languages[0].name
//                     }</p>
//                     <p class="country__row"><span>💰</span>${
//                       data.currencies[0].name
//                     }</p>
//                     </div>
//                 </article>`;
//     countriesContainer.insertAdjacentHTML('beforeend', html);
//     countriesContainer.style.opacity = 1;
//     console.log(html);
//   });
// };
// getCountryData('portugal');
// getCountryData('bharat');
// getCountryData('usa');
// getCountryData('portugal');
// getCountryData('thailand');
// // so now when we keep reloading the page
// // you will see that the countries order keeps changing
// // because we are receiving the data from the API at different times
// // so this is all working ASYNCHRONOUSLY
// //
// // this means - 2 AJAX calls happening at the same time ---- like it is happening PARALLELY
// //
// // if we want the AJAX calls to HAPPEN only ONE AFTER ANOTHER
// // we can do something called CHAINING, so the second AJAX call would happen only after FIRST ONE has completed its work
// //
// //
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 250 - how the web - REQUESTS AND RESPONSES
//
//
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP

// TCP / IP Socket CONNECTION
//
// tcp = transmission control protocol
// ip = internet protocol
// together they are COMMUNICATION PROTOCOL, that define EXACTLY how DATA TRAVELS across the WEB
// they are essentially the INTERNETS FUNDAMENTAL CONTROL SYSTEM
// because they are the ones who set the rules about how data moves on the internet
//
//
// TCP - transmission control protocol -----HOW IT WORKS
// FIRST --------- the JOB OF TCP IS TO BREAK THE REQUESTS AND RESPONSES, DOWN INTO THOUSANDS OF SMALL CHUNKS CALLED PACKETS BEFORE THEY ARE SENT
//  -------------- ONCE THE PACKETS ARRIVE AT THEIR FINAL DESTINATION
//  -------------- TCP WILL RE-ASSEMBLE ALL THE PACKETS INTO THE ORIGINAL REQUEST OR RESPONSE, (this is necessary, so that each packet can take a different route through the internet, because this way, the message arrives at the desitnal as quick as possible)
//
//
// IP - INTERNET PROTOCAL ------
//  SECOND --------- the JOB of the IP is to actually SEND and ROUTE the packets through the INTERNET
//  -------------- so it ensures that they  arrive at the destination, they should go using IP ADDRESS on each PACKET
//
//
//
// HTTP Request - Hyper Text Transfer Protocol
// so after TCP/IP, HTTP is another TRANSFER PROTOCOL
//
// and BTW - a COMMUNICATION PROTOCOL is simply a system of RULES, that allows TWO or MORE parties to COMMUNICATE
// in the case of HTTP - its just a PROTOCOL that allows CLIENTS and WEB SERVERS to COMMUNICATE
// that works by sending REQUESTS and RESPONSE messages FROM CLIENT ,,,,, TO SERVER ,,,,,, AND BACK
//
//
// request will look something like this
//
//      GET/rest/v2/alpha/PT HTTP/1.1           //START LINE --------- HTTP Method + Request TARGET + HTTP VERSION ------ THIS IS THE MOST IMPORTANT PART
//      Host: www.google.com
//      USer-Agent:Mozillla/5.0
//      Accept-Language: en-US
//      <body>
//
// HTTP METHOD
//
// there are lots of HTTP METHODS -
// the most important ones are -
// 1) GET - for REQUESTING DATA
// 2) POST  - for SENDING DATA
// 3) PUT - for MODIFYING DATA
// 4) PATCH - for MODIFYING DATA
//
// so you can see HTTP request is NOT ONLY for requesting data BUT ALSO for sending data
//
//
//
// REQUEST TARGET
// this is where, the WEB SERVER is told, that we need the ACESSS the------ rest/v2/alpha/PT-------- RESOURCE
// say the target is EMPTY, this means we are accessing the ROOT of the WEBSITE
//
//
//
// REQUEST HEADERS -
//      Host: www.google.com
//      USer-Agent:Mozillla/5.0
//      Accept-Language: en-US
//
// all this crap is is additional information we can send from the client to the webserver when we send a REQUEST
// what time is it? what browser is being used? which device its being used on?
//
//
//      <body>
// REQUEST BODY
// this is used ONLY when SENDING DATA to a SERVER
// say something, like we are sending the DATA from an HTML form to our server
//
//
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//
// WE DEVELOPPERS DO NOT WRITE HTTP REQUESTS OR RESPONSES
// WHO WRITES IT?
// BUT IT IS IMPORTANT TO SEE WHAT A HTTP REQUEST AND RESPONSE LOOK LIKE
//
//
//
// so you have HTTP and HTTPS
// the main difference between HTTP and HTTPS is that HTTPS is encrypted using TLS or SSL which are some more protocols
// but besides that the logic behind HTTP requests and responses still APPLIES to HTTPS
//
//
//
//
// so after we have sent the HTTP REQUEST,
// the server looks for the data that has been requested
// after it finds the data
// it sends a  ----------- HTTP RESPONSE
// an HTTP RESPONSE looks very similar to the request - it also has - 1) START LINE 2) HEADERS 3) BODY
//
// RESPONSE will look something like this
//
//      HTTP/1.1 200 OK                     //START LINE --------- HTTP VERSION + STATUS CODE + STATUS MESSAGE
//      Date: Thurs, 11 Jan 2024
//      Content-Type: text/html
//      Transfer-Encoding: chunked
//      <body>
//
//
// START LINE --------- HTTP VERSION + STATUS CODE + STATUS MESSAGE
// the status code and status message - is to let the client know, whether the REQUEST was successful or failed
// so you can see 200 OK - is the status code for being OKAY
// and we know 404 - is for PAGE NOT FOUND
//
//
// RESPONSE HEADERS
// the response headers are INFORMATION about the RESPONSE ITSELF
// there are a TON available
// and we can MAKE our OWN too
//
// <body>>
// this is present in most RESPONSES
// the body - USUALLY CONTAINS THE JSON DATA COMING BACK FROM AN API, OR THE HTML OF THE WEB PAGE, THAT WE REQUESTED
//
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//     // PIMP PIMP IMP PIMP IMP PIMP IMP PIMP PIMP IMP
//
// in our imaginary example, we did only ONE request to RESTCOUNTRIES.EU and got ONE response back
// and that how it is going to work when we have to access an API
//
// HOWEVER if its a WEBPAGE, that we are accessing then there will be MANY MANY more requests and responses
// and thats because when we do the first request, ALL we get back is just the INITIAL HTLML file
// THAT HTML file will then get scanned by the browser for ALL the ASSETS (example- Javascripts, CSS, imagefiles) it needs in order to build the entire webpage
// thenfor each of them - CSS, JAVASCRIPT, IMAGE FILES, there will be a NEW HTTP Request to the SERVER
//
// however there can be MULTIPLE, requests and responses can be happening at the SAME TIME
// but the amount is limited, because the more number of requests, the server will start to slow down
// this is OPTIMIZATION of the website
// once ALL the files FINALLY arrive, the website can be REDNERED in the browser
//
//
/////////////////// lecture finish bsdk
//
//
//
///////////////////// Lecture 251 - welcome to callBACK hell
// //
// // in the precvious HTTP request lecture,
// // we put an API call into a function and then called it multiple times, and we could not control, which request we received first
// // so in this lecture, we will create a sequence of AJAX calls that the second one will run only after the first one is finished
// //
// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');
// //
// //
// const renderCountry = function (data, className = '') {
//   const html = `
//     <article class="country ${className}">
//       <img class="country__img" src="${data.flag}" />
//       <div class="country__data">
//       <h3 class="country__name">${data.name}</h3>
//       <h4 class="country__region">${data.region}</h4>
//       <p class="country__row"><span>👫</span>${(
//         Number(data.population) / 1000000
//       ).toFixed(2)} m people</p>
//       <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
//       <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
//       </div>
//     </article>`;
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   countriesContainer.style.opacity = 1;
//   //console.log(html);
// };
// const getCountryDataNeighbour = function (country) {
//   // AJAX CALL --- country 1
//   const request = new XMLHttpRequest();
//   request.open(
//     'GET',
//     `https://countries-api-836d.onrender.com/countries/name/${country}`
//   );
//   request.send();
//   // console.log(request.responseText);
//   //
//   request.addEventListener('load', function () {
//     //console.log(this.responseText);
//     //
//     const [data] = JSON.parse(this.responseText);
//     console.log(data);
//     //
//     // RENDER COUNTRY --- 1
//     renderCountry(data);
//     //
//     // GETTING THE NEIGHBOUR COUNTRY --- 2
//     const neighbour1 = data.borders?.[0];
//     // this is using OPTIONAL CHAINING, to account for countries that have no neighbours
//     console.log(neighbour1);
//     //
//     // AJAX CALL --- country 1
//     const request2 = new XMLHttpRequest();
//     request2.open(
//       'GET',
//       `https://countries-api-836d.onrender.com/countries/alpha/${neighbour1}`
//     );

//     request2.send();
//     request2.addEventListener('load', function () {
//       const data2 = JSON.parse(this.responseText);
//       console.log(data2);
//       renderCountry(data2, 'neighbour');
//     });

//     //

//     //
//   });
// };
// getCountryDataNeighbour('portugal');
// getCountryDataNeighbour('bharat');
// // getCountryDataNeighbour('bharat');
// // getCountryDataNeighbour('usa');
// // getCountryDataNeighbour('portugal');
// // getCountryDataNeighbour('thailand');
// setTimeout(() => {
//   console.log('2 seconds passed');
//   setTimeout(() => {
//     console.log('4 seconds passed');
//     setTimeout(() => {
//       console.log('6 seconds passed');
//       setTimeout(() => {
//         console.log('8 seconds passed');
//       }, 2000);
//     }, 2000);
//   }, 2000);
// }, 2000);
// //
// // so when we have a callBACK function inside of a callBACK function and the it can keep getting NESTED
// // THIS is called CALLBACK HELL
// // keep in mind, this EXISTS for ALL ASYNCHRONOUS JAVASCRIPT
// // so we should be able to indentify it very easily
// // an example of CALLBACK HELL is also show with TIMEOUT FUNCTINO ABOVE
// //
// // RULE - CODE THAT IS HARD TO UNDERSTAND, IS BASICALLY BAD CODE BECAUSE IT WILL HAVE MORE BUGS
// // BECASUE THE HARDER IT IS TO UNDERSTAND CODE AND TO REASON ABOUT THE CODE, THE MORE DIFFICULT IT WILL BE TO ADD NEW FEATURES AND FUNCTIONALITY TO THE APPLICATION
// // THE SOLUTION TO CALLBACK HELL IS JAVASCRIPT ES6 RELEASE CALLED PROMISES
// //
// //
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 252 - Promises and FETCH API
// //
// //
// // PROMISES - THIS IS AN ES6 FEATURE
// // so earlier we say when we are making requests, if they want them to happen sequentially, then it leads to CALLBACK hell
// // therefore there is a modern javascript feature called PROMISES, which tries to solve this problem
// // earlier we did the old way to do AJAX calls,
// // now we learn the modern way - that is by using the FETCH API
// //
// //
// // old way of MAKING AJAX REQUEST
// // const request = new XMLHttpRequest();
// //   request.open(
// //     'GET',
// //     `https://countries-api-836d.onrender.com/countries/name/${country}`
// //   );
// //   request.send();
// //
// // so syntax
// // fetch('url_for_the_API',{we can take an object of options into the FETCH function})
// // and we can directly store it in a variable too
// // const nameOfVariableToStoreData = fetch('url_for_the_API',{we can take an object of options into the FETCH function})
// //
// //
// const request3 = fetch(
//   'https://countries-api-836d.onrender.com/countries/name/portugal'
// );
// console.log(request3);
// // so as soon as we start a REQUEST with FETCH function , it RETURNS a PROMISE
// // and currently this PROMISE is stored in the request3 variable
// //
// // what is a PROMISE? what can we do with it?
// // PROMISE - formal definition - It is an OBJECT that is used as a PLACEHOLDER for the future result of an ASYNCHRONOUS operation
// //         - less formal - It is like a container for an ASYNCHRONOUSLY delivered value
// // the perfect example of a future respone is - the response of an AJAX call
// // like we saw that india and portugal were loading at different times
// //
// // what are the advantages of using PROMISES -
// // 1) by using PROMISES we no longer need to rely on EVENTS and CALLBACK FUNCTIONS to handle ASYNCHRONOUS results,
// //    events and callback functions can sometimes produce unexpected results so, PROMISES is a lot better
// // 2) the MOST IMPORTANT, so instead of NESTING EVENTS and CALLBCK FUNCTIONS, we can CHAIN PROMISES
// //    this means we can chain PROMISES for a sequence of ASYNCHRONOUS OPERATIONS
// //
// // since promises work with ASYNCHRONOUS operations they are TIME SENSITIVE,
// // this means they change over time,
// // LITERALLY - this means PROMISES can be in DIFFERENT STATES
// // this is called LIFE CYCLE OF A PROMISE
// //
// // LIFECYCLE OF THE PRMOSE
// // 1) PENDING
// // so in the very begnining we say, the PROMISE is PENDING, so this is before ANY VALUE resulting fromthe ASYNCHRONOUS task is available.
// // keep in mind, during this time, the ASYNCHRONOUS task is still doing its work in the BACKGROUND
// //
// // 2) SETTLED
// //    so when the TASK finally FINISHES, we say the PROMISE is SETTLED
// //    and there are 2 different types of settled promises ------ 1) FULLFILLED PROMISES 2) REJECTED PROMISES
// //    i) FULLFILLED PROMISES - a fullfilled promise is a promise that has successfully resulted in a VALUE, for example when we use a promise, to fetch data from an API, a FULLFILLED PROMISE successfully got that DATA
// //      and then we can store it in a variable and use it
// //    ii) REJECTED PROMISE - this means there has been an ERROR during the ASYNCHRONOUS TASK - an example, the user trying to use the API is offline, and hence cannot connect to the aPI, hence resulting in ERROR
// //
// // now these different states are VERY IMPORTANT to understand because, when we use promises in our code, we will be able to handle these different states.
// //
// // another important thing about promises, is that a PROMISE is ONLY SETTLES ONCE
// // and so from there, the STATE will remain UNCHANGED forever
// // sOOOOOO the promise was fullfilled or rejected, but its impossible to change that state
// //
// // 3) CONSUMT PROMISE
// // pimp - NOW these different states, that we saw above, are RELEVANT and USEFUL, when we use a PROMISE to get a result --- this is called to CONSUME PROMISE
// // so we consume a promise, when we already have a promise,
// // so when we use the FETCH method, the API returns the PROMISE,
// // so mostly we CONSUME a promise
// // but sometimes we need to BUILD a PROMISE, and we can ,but we will learn that later
// //
// //
/////////////////// lecture finish bsdk
//
//
//
///////////////////// Lecture 253 - Consuming Promises
// //
// // always remember - the FETCH FUNCTION will always return a PROMISE
// // and on ALL promises - we can call the .then() METHOD
// // in the .then() method we pass in a callBack Function which will be called when the PROMISE is FULLFILED
// // the callBACK function will receive 1 arguement,
// // and that ARGUEMENT is the RESULTING VALUE of the fullfilled PROMISE
// //
// // so now, when we look at the RESPONSE, that is what we RECEIVE from the PROMISE
// // and we see that ALL the data we want, is STORED in the BODY of the RESPONSE
// // but we cannot access the DATA yet
// //
// // and to ACCESS the DATA, we need to CALL the JSON method
// // JSON METHOD is AVAILABLE on all RESPONSES OBJECTS that is coming from the FETCH FUNCTION
// //
// // NOW JSON METHOD - is also ASYNCHRONOUS
// // and that basically means, it will also return a new promise
// // and so we have to RETURN the json promise, so that we can ADD a .then() method and take the data from another callBACK
// //
// // and that means we HAVE to CALL the .then() method again on this PROMISE Too
// //
// //
// // SELECTORS -
// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');
// //
// // REDNER COUNTRY FUNCTION
// const renderCountry = function (data, className = '') {
//   const html = `
//       <article class="country ${className}">
//         <img class="country__img" src="${data.flag}" />
//         <div class="country__data">
//         <h3 class="country__name">${data.name}</h3>
//         <h4 class="country__region">${data.region}</h4>
//         <p class="country__row"><span>👫</span>${(
//           Number(data.population) / 1000000
//         ).toFixed(2)} m people</p>
//         <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
//         <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
//         </div>
//       </article>`;
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   countriesContainer.style.opacity = 1;
//   //console.log(html);
// };

// // using FETCH(), THEN(), .JSON() to call APIs and get DATA  ----- USING ARROW FUNCTIONS
// const request3 = fetch(
//   'https://countries-api-836d.onrender.com/countries/name/portugal'
// );
// const getCountryData = function (country) {
//   fetch(`https://countries-api-836d.onrender.com/countries/name/${country}`)
//     .then(response => response.json())
//     .then(data => renderCountry(data[0]));
// };
// getCountryData('portugal');
// //
// // using FETCH(), THEN(), .JSON() to call APIs and get DATA --------------- VERY DETAILED WAY
// // const request3 = fetch(
// //   'https://countries-api-836d.onrender.com/countries/name/portugal'
// // );
// // console.log(request3);
// // const getCountryData = function (country) {
// //   fetch(`https://countries-api-836d.onrender.com/countries/name/${country}`)
// //     .then(function (response) {
// //       console.log(response);
// //       return response.json();
// //     })
// //     .then(function (data) {
// //       console.log(data);
// //       renderCountry(data[0]);
// //     });
// // };
// //
// //
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 254 - Chaining PROMISES
// //
// //
// // the .then() METHOD, always returns a PROMISE
// // no matter whether we return anything or not
// // BUT BUT BUT if we do return a VALUE, then that value will become the FULLFILLMENT VALUE of the returned PROMISE
// // got it bc?
// //
// //
// // doing shit this way, we ofcourse use CALLBACK FUNCTION,
// // but we AVOID CALLBACK HELL
// //
// // this way of doing stuff is called ------ FLAT CHAIN OF PROMISES
// //
// //
// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');
// //
// // REDNER COUNTRY FUNCTION
// const renderCountry = function (data, className = '') {
//   const html = `
//       <article class="country ${className}">
//         <img class="country__img" src="${data.flag}" />
//         <div class="country__data">
//         <h3 class="country__name">${data.name}</h3>
//         <h4 class="country__region">${data.region}</h4>
//         <p class="country__row"><span>👫</span>${(
//           Number(data.population) / 1000000
//         ).toFixed(2)} m people</p>
//         <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
//         <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
//         </div>
//       </article>`;
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   countriesContainer.style.opacity = 1;
//   //console.log(html);
// };

// // using FETCH(), THEN(), .JSON() to call APIs and get DATA  ----- USING ARROW FUNCTIONS
// const request3 = fetch(
//   'https://countries-api-836d.onrender.com/countries/name/portugal'
// );
// const getCountryData = function (country) {
//   // FETCHING country 1
//   fetch(`https://countries-api-836d.onrender.com/countries/name/${country}`)
//     .then(response => response.json())
//     .then(function (data) {
//       // REDNERING country1
//       renderCountry(data[0]);
//       //console.log(data);
//       // FETCHING neighbouring country
//       const neighbour = data[0].borders?.[0];
//       //console.log(neighbour);
//       return fetch(
//         `https://countries-api-836d.onrender.com/countries/alpha/${neighbour}`
//       );
//       // it is super important to return this here, since we are returning a VALUE, this becomes the response we want to capture and then use CHAINING
//       // the .then() METHOD, always returns a PROMISE
//       // no matter whether we return anything or not
//       // BUT BUT BUT if we do return a VALUE, then that value will become the FULLFILLMENT VALUE of the returned PROMISE
//       // got it bc?
//       //
//       //
//       // doing shit this way, we ofcourse use CALLBACK FUNCTION,
//       // but we AVOID CALLBACK HELL
//       //
//       // this way of doing stuff is called ------ FLAT CHAIN OF PROMISES
//       // keeping this logic -
//     })
//     .then(response => response.json())
//     .then(function (data2, clasList) {
//       // rendering NEIGHBOUR country
//       renderCountry(data2, 'neighbour');
//     });
// };

// getCountryData('portugal');
// getCountryData('spain');
// getCountryData('bharat');
// getCountryData('usa');
// getCountryData('croatia');
// //
// //
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 255 - HANDLING REJECTED PROMISES
// //
// //
// // the only way a .fetch() PROMISE rejects - is when the user loses their INTERNET CONNECTION
// // so for now that will be the only error we will handle here
// // so when a user loses internet, the page is completely lost,
// // but we want to tell him, the page was lost because we lost internet connection,
// //
// // sooooooooooooo in PROMISES
// // there are 2 ways to handle REJECTIONS
// //
// // 1st one - is to pass another callBack FUNCTION in the .then() METHOD
// // the second callBack function that is there in the .then() method is called when the promise is REJECTED
// // keep in mind, handling the error is also called CATCHING THE ERROR
// // so you can see that we can add a callback function to everytime we are expecting a PROMISE,
// // so when we use the CALLBACK FUNCTION, to handle the error, the callBACK function receives the ERROR object as an ARGUEMENT
// // now
// // ERROR is also an object - created by JAVASCRIPT
// // so we know, if it is a TYPE of OBJECT in javascript,
// // can can also use CONSTRUCTOR FUNCTIONS to create ERRRORS
// // this ERROR OBJECT in javascript, has a .message() method
// // and using this, we can get the ERROR MESSAGE
// //
// // so we sorted the error for getting the first country, but when looking for its neighbour, same problem might arise
// // in this way, the way to solve the problem would be to add ANOTHER callBACK to catch the error there
// // but this would become a tedious task
// //
// //
// // 2nd ---- There is another way to handle all the PROMISE REJECTIONS GLOBALLY
// // so we know that we can CHAIN, PROMISES
// // so the way to handle all the REJECTED PROMISES would be to use the .catch() METHOD
// // we HAVE TO add the .CATCH() method at the VERY END of the PROMISES CHAIN
// // so in the .CATCH() method, we can pass in a CALLBACK FUNCTION
// //
// // this CALLBACK function RECEIVES the ERROR OBJECT, as an ARGUEMENT
// // ERROR is also an object - created by JAVASCRIPT
// // so we know, if it is a TYPE of OBJECT in javascript,
// // can can also use CONSTRUCTOR FUNCTIONS to create ERRRORS
// // this ERROR OBJECT in javascript, has a .message() method
// // and using this, we can get the ERROR MESSAGE
// //
// // in other words -
// // this .catch() method here AT THE END OF THE CHAIN, will basically catch ANY ERRORS that occur in ANY place, in this WHOLE PROMISE CHAIN
// // so ERRORS basically propogate DOWN THE CHAIN, till they are CAUGHT using the .catch() METHOD
// //
// //
// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');
// //
// // REDNER COUNTRY FUNCTION
// const renderCountry = function (data, className = '') {
//   const html = `
//       <article class="country ${className}">
//         <img class="country__img" src="${data.flag}" />
//         <div class="country__data">
//         <h3 class="country__name">${data.name}</h3>
//         <h4 class="country__region">${data.region}</h4>
//         <p class="country__row"><span>👫</span>${(
//           Number(data.population) / 1000000
//         ).toFixed(2)} m people</p>
//         <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
//         <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
//         </div>
//       </article>`;
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   // countriesContainer.style.opacity = 1;
//   //console.log(html);
// };
// //
// // RENDER ERRPR
// const renderError = function (msg) {
//   countriesContainer.insertAdjacentText('beforeend', msg);
//   // countriesContainer.style.opacity = 1;
// };

// // using FETCH(), THEN(), .JSON() to call APIs and get DATA  ----- USING ARROW FUNCTIONS
// const request3 = fetch(
//   'https://countries-api-836d.onrender.com/countries/name/portugal'
// );
// const getCountryData = function (country) {
//   // FETCHING country 1
//   fetch(`https://countries-api-836d.onrender.com/countries/name/${country}`)
//     .then(
//       response => response.json()
//       // CALL BACK FUNCTION TO HANDLE REJECTED PROMISE
//       // ,
//       // function (error) {
//       //   console.log('internet gaya bhosidike');
//       //   console.log(error);
//       //   alert(error);
//       // }
//     )
//     .then(function (data) {
//       // REDNERING country1
//       renderCountry(data[0]);
//       //console.log(data);
//       // FETCHING neighbouring country
//       const neighbour = data[0].borders?.[0];
//       //console.log(neighbour);
//       return fetch(
//         `https://countries-api-836d.onrender.com/countries/alpha/${neighbour}`
//       );
//       // this way of doing stuff is called ------ FLAT CHAIN OF PROMISES
//     })
//     .then(response => response.json())
//     .then(function (data2, clasList) {
//       // rendering NEIGHBOUR country
//       renderCountry(data2, 'neighbour');
//     })
//     // in other words -
//     // this .catch() method here AT THE END OF THE CHAIN, will basically catch ANY ERRORS that occur in ANY place, in this WHOLE PROMISE CHAIN
//     .catch(error => {
//       console.error(`internet not working madarchod because --  ${error}`);
//       renderError(
//         `internet not working madarchod 🔥 🔥🔥🔥🔥🔥🔥  🔥🔥🔥 because --  ${error.message}`
//       );
//     })
//     // .finally() is another method that is RELATED to promises
//     // we know that a promise will return - FULLFILLED or REJECTED
//     // but the .finally() method returns a callBACK function irrespective or FULLFILLMENT OR REJECTION at the VERY END OF THE PROMISE CHAIN
//     // so we can use finally for things which need to happen irrespective of the result of the promise
//     // one use CASE ----- when we click on something, and see that circle loading, like bufferring, we can tell the finally function to stop it once the RESULT OF PROMISE has arrived
//     // in our example, we can see that we are changing the opacity of the Countries Countainer, so we can just do that in the .finally() method
//     //
//     // PIMP PIMP, remember the .finally() method can ONLY be chained, if the result of the thing we are chaining it to is a PROMISE
//     // so you can see, that our .catch() method is also RETURNING a PROMISE, and thats why we can call the finally method
//     //
//     .finally(() => {
//       countriesContainer.style.opacity = 1;
//     });
// };
// //
// btn.addEventListener('click', function () {
//   getCountryData('portugal');
//   // getCountryData('spain');
//   // getCountryData('bharat');
//   // getCountryData('usa');
//   // getCountryData('croatia');
// });
// //
// //
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 256 -- THROWING ERRORS MANNUALLY ---- LEARNING
// //
// // so in our application, if we look for a country that does not exist, what happens?
// // we know that the FETCH - returns - 1) FULLFILLED 2) REJECTED
// // so even if the country is not found, fetch still returns FULLFILLED and we spot that there is another ERROR
// // this is shown as a 404 error
// // so we need to learn how to THROW ERRORS MANUALLY
// //
// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');
// //
// // REDNER COUNTRY FUNCTION
// const renderCountry = function (data, className = '') {
//   const html = `
//       <article class="country ${className}">
//         <img class="country__img" src="${data.flag}" />
//         <div class="country__data">
//         <h3 class="country__name">${data.name}</h3>
//         <h4 class="country__region">${data.region}</h4>
//         <p class="country__row"><span>👫</span>${(
//           Number(data.population) / 1000000
//         ).toFixed(2)} m people</p>
//         <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
//         <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
//         </div>
//       </article>`;
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   //console.log(html);
// };
// //
// // RENDER ERRPR
// const renderError = function (msg) {
//   countriesContainer.insertAdjacentText('beforeend', msg);
// };

// // REFACTORING THE CODE
// // HELPER FUNCTION - this function, will fetch the COUNTRY DATA, THROW ERROR if necessary, and ALSO GET JSON
// const getJson = function (url, ErrorMessage = 'Something went wrong') {
//   return fetch(url).then(response => {
//     if (!response.ok) {
//       throw new Error(`${ErrorMessage} 🍅 ${response.status}`);
//     }
//     return response.json();
//   });
// };

// // using FETCH(), THEN(), .JSON() to call APIs and get DATA  ----- USING ARROW FUNCTIONS
// // const request3 = fetch(
// //   'https://countries-api-836d.onrender.com/countries/name/portugal'
// // );
// const getCountryData = function (country) {
//   // FETCHING country 1
//   getJson(
//     `https://countries-api-836d.onrender.com/countries/name/${country}`,
//     'This country doesnt exist lodu chand 🍅'
//   )
//     // fetch(`https://countries-api-836d.onrender.com/countries/name/${country}`)
//     //   .then(response => {
//     //     console.log(response);
//     //     // so whene we look at the response, it is also an OBJECT and it has many properties
//     //     // two important properties are - 1) ok 2) status
//     //     // ok - if ok is TRUE, then we are able to find the country
//     //     // of - if ok is FALSE, then we are NOT able to find the country
//     //     //
//     //     // status - if STATUS - is 200, that means that the page was found, and country was found
//     //     // status - is STATUS - is 404, that means that the page was NOT found, and the country we searched does not exist
//     //     // soooooo
//     //     //
//     //     // since we now know, these two PROPERTIES - OK and STATUS, we can use them to THROW error MANUALLY,
//     //     // ALSO in this place, we added a CODE BLOCK, and hence we HAVE TO EXPLICITLY return the response.json() because we need a promise returned to continue CHAINING
//     //     //
//     //     // syntax
//     //     // throw new Error(errorMessageToBeShown)
//     //     // throw - this is a KEYWORD, which tells the promise, to immediately terminate the promise and show REJECTION
//     //     // then this REJECTED promises, propagates down all the way to the .catch() method and shows the determined error
//     //     //
//     //     // the new KEYWORD is basically a CONSTRUCTOR function, which creates a NEW OBJECT of the type ERROR
//     //     // and therefore we can use all the ERROR properties such as MESSAGE
//     //     //
//     //     if (!response.ok) {
//     //       throw new Error(
//     //         `This country doesnt exist lodu chand 🍅 ${response.status}`
//     //       );
//     //     }
//     //     return response.json();
//     //   })
//     .then(function (data) {
//       // REDNERING country1
//       renderCountry(data[0]);
//       //console.log(data);
//       // FETCHING neighbouring country
//       const neighbour = data[0].borders?.[0];
//       if (!neighbour) {
//         throw new Error('Country has NO neighbours');
//       }

//       //const neighbour = 'asasddadad';
//       //console.log(neighbour);
//       return getJson(
//         `https://countries-api-836d.onrender.com/countries/alpha/${neighbour}`,
//         'This country doesnt exist lodu chand 🍅'
//       );

//       // this way of doing stuff is called ------ FLAT CHAIN OF PROMISES
//     })
//     .then(function (data2, clasList) {
//       // rendering NEIGHBOUR country
//       renderCountry(data2, 'neighbour');
//     })
//     // CATCHING ERRORS for whole PROMISE CHAIN
//     .catch(error => {
//       console.error(`Something went wrong --  ${error}`);
//       renderError(`Error - ${error.message}`);
//     })
//     .finally(() => {
//       countriesContainer.style.opacity = 1;
//     });
// };
// //
// btn.addEventListener('click', function () {
//   getCountryData('portugal');
//   getCountryData('spain');
//   getCountryData('bharat');
//   getCountryData('usa');
//   getCountryData('croatia');
// });
// getCountryData('australia');
// //
// //
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 256 - CLEAN CODE
// //
// //
// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');
// //
// // REDNER COUNTRY FUNCTION
// const renderCountry = function (data, className = '') {
//   const html = `
//       <article class="country ${className}">
//         <img class="country__img" src="${data.flag}" />
//         <div class="country__data">
//         <h3 class="country__name">${data.name}</h3>
//         <h4 class="country__region">${data.region}</h4>
//         <p class="country__row"><span>👫</span>${(
//           Number(data.population) / 1000000
//         ).toFixed(2)} m people</p>
//         <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
//         <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
//         </div>
//       </article>`;
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   //console.log(html);
// };
// //
// // RENDER ERRPR
// const renderError = function (msg) {
//   countriesContainer.insertAdjacentText('beforeend', msg);
// };

// // REFACTORING THE CODE - HELPER FUNCTION
// // this function, will fetch the COUNTRY DATA, THROW ERROR if necessary, and ALSO GET JSON
// const getJson = function (url, ErrorMessage = 'Something went wrong') {
//   return fetch(url).then(response => {
//     if (!response.ok) {
//       throw new Error(`${ErrorMessage} 🍅 ${response.status}`);
//     }
//     return response.json();
//   });
// };

// const getCountryData = function (country) {
//   // FETCHING country 1
//   getJson(
//     `https://countries-api-836d.onrender.com/countries/name/${country}`,
//     'This country doesnt exist lodu chand 🍅'
//   )
//     .then(function (data) {
//       // REDNERING country1
//       renderCountry(data[0]);
//       //console.log(data);
//       const neighbour = data[0].borders?.[0];
//       if (!neighbour) {
//         throw new Error('Country has NO neighbours');
//       }
//       // FETCHING neighbouring country
//       return getJson(
//         `https://countries-api-836d.onrender.com/countries/alpha/${neighbour}`,
//         'This country doesnt exist lodu chand 🍅'
//       );
//       // this way of doing stuff is called ------ FLAT CHAIN OF PROMISES
//     })
//     .then(function (data2, clasList) {
//       // rendering NEIGHBOUR country
//       renderCountry(data2, 'neighbour');
//     })
//     // CATCHING ERRORS for whole PROMISE CHAIN
//     .catch(error => {
//       console.error(`Something went wrong --  ${error}`);
//       renderError(`Error - ${error.message}`);
//     })
//     .finally(() => {
//       countriesContainer.style.opacity = 1;
//     });
// };
// //
// btn.addEventListener('click', function () {
//   getCountryData('portugal');
//   getCountryData('spain');
//   getCountryData('bharat');
//   getCountryData('usa');
//   getCountryData('croatia');
// });
// //getCountryData('australia');
// //
// //
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 257 - Coding Challenge
//
//
//////////////////////////////////////
// Coding Challenge #1

/* 
In this challenge you will build a function 'whereAmI' which renders a country ONLY based on GPS coordinates. For that, you will use a second API to geocode coordinates.

Here are your tasks:

PART 1
1. Create a function 'whereAmI' which takes as inputs a latitude value (lat) and a longitude value (lng) (these are GPS coordinates, examples are below).
2. Do 'reverse geocoding' of the provided coordinates. Reverse geocoding means to convert coordinates to a meaningful location, like a city and country name. Use this API to do reverse geocoding: https://geocode.xyz/api.
The AJAX call will be done to a URL with this format: https://geocode.xyz/52.508,13.381?geoit=json. Use the fetch API and promises to get the data. Do NOT use the getJSON function we created, that is cheating 😉
3. Once you have the data, take a look at it in the console to see all the attributes that you recieved about the provided location. Then, using this data, log a messsage like this to the console: 'You are in Berlin, Germany'
4. Chain a .catch method to the end of the promise chain and log errors to the console
5. This API allows you to make only 3 requests per second. If you reload fast, you will get this error with code 403. This is an error with the request. Remember, fetch() does NOT reject the promise in this case. So create an error to reject the promise yourself, with a meaningful error message.

PART 2
6. Now it's time to use the received data to render a country. So take the relevant attribute from the geocoding API result, and plug it into the countries API that we have been using.
7. Render the country and catch any errors, just like we have done in the last lecture (you can even copy this code, no need to type the same code)

TEST COORDINATES 1: 52.508, 13.381 (Latitude, Longitude)
TEST COORDINATES 2: 19.037, 72.873
TEST COORDINATES 2: -33.933, 18.474

GOOD LUCK 😀
*/

// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');
// //
// // REDNER COUNTRY FUNCTION
// const renderCountry = function (data, className = '') {
//   const html = `
//       <article class="country ${className}">
//         <img class="country__img" src="${data.flag}" />
//         <div class="country__data">
//         <h3 class="country__name">${data.name}</h3>
//         <h4 class="country__region">${data.region}</h4>
//         <p class="country__row"><span>👫</span>${(
//           Number(data.population) / 1000000
//         ).toFixed(2)} m people</p>
//         <p class="country__row"><span>🗣️</span>${data.languages[0].name}</p>
//         <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
//         </div>
//       </article>`;
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   //console.log(html);
// };
// //
// // RENDER ERRPR
// const renderError = function (msg) {
//   countriesContainer.insertAdjacentText('beforeend', msg);
// };

// // REFACTORING THE CODE - HELPER FUNCTION
// // this function, will fetch the COUNTRY DATA, THROW ERROR if necessary, and ALSO GET JSON
// const getJson = function (url, ErrorMessage = 'Something went wrong') {
//   return fetch(url).then(response => {
//     if (!response.ok) {
//       throw new Error(`${ErrorMessage} 🍅 ${response.status}`);
//     }
//     return response.json();
//   });
// };

// const getCountryData = function (country) {
//   // FETCHING country 1
//   getJson(
//     `https://countries-api-836d.onrender.com/countries/name/${country}`,
//     'This country doesnt exist lodu chand 🍅',
//   )
//     .then(function (data) {
//       // REDNERING country1
//       renderCountry(data[0]);
//       //console.log(data);
//       const neighbour = data[0].borders?.[0];
//       if (!neighbour) {
//         throw new Error('Country has NO neighbours');
//       }
//       // FETCHING neighbouring country
//       return getJson(
//         `https://countries-api-836d.onrender.com/countries/alpha/${neighbour}`,
//         'This country doesnt exist lodu chand 🍅',
//       );
//       // this way of doing stuff is called ------ FLAT CHAIN OF PROMISES
//     })
//     .then(function (data2, clasList) {
//       // rendering NEIGHBOUR country
//       renderCountry(data2, 'neighbour');
//     })
//     // CATCHING ERRORS for whole PROMISE CHAIN
//     .catch(error => {
//       console.error(`Something went wrong --  ${error}`);
//       renderError(`Error - ${error.message}`);
//     })
//     .finally(() => {
//       countriesContainer.style.opacity = 1;
//     });
// };
// //
// btn.addEventListener('click', function () {
//   getCountryData('portugal');
//   //getCountryData('spain');
//   getCountryData('bharat');
//   //getCountryData('usa');
//   //getCountryData('croatia');
// });
// //
// //

// //
// const whereAmI = function (latitude, longitude) {
//   const test1 = fetch(
//     `http://maps.googleapis.com/maps/api/geocode/json?sensor=false&language=en&latlng=${latitude},${longitude}`,
//   )
//     .then(response => {
//       if (!response.ok) {
//         throw new Error(
//           `Some problem has occurred with Geocoding ${response.status}`,
//         );
//       }
//       console.log(response);
//       response.json();
//     })
//     .then(data => {
//       console.log(
//         `you are currently in ${data} and in this chutiya city - ${data}`,
//       );
//       return fetch(
//         `https://countries-api-836d.onrender.com/countries/name/${data}`,
//       );
//     })
//     .then(response => {
//       if (!response.ok) {
//         throw new Error(`Country not Found ${response.status}`);
//       }
//       return response.getJson();
//     })
//     .then(data => renderCountry(data[0]))
//     .catch(err => console.error(`${err.message}🦠`))
//     .finally((countriesContainer.style.opacity = 1));
// };
// whereAmI(52.508, 13.381);
// //whereAmI(52.508, 13.381);
// //whereAmI(52.508, 13.381);
// //
// //
// /////////////////// lecture finish bsdk
// //
// //
// //
// //
// ///////////////////// Lecture 258 - ASYNCHRONOUS behind the scene - THE EVENT LOOP
// //
// //
// // MICRO TASKS - come from PROMISES
// // MICRO TASKS take priority oover REGULAR CALL BACKS
// // REGULAR CALL BACKS follow the CALL BACK QUEUE
// //
// // if i MICRO TASKS returns another MICRO TASK, even that will take priorty over CALL BACK QUEUE
// //
// // when you are loading and image, the LOADING takes place in the WEB API environment
// // then it is pushed to callBACK Queue
// //
// // the EVENT LOOP, sees if CALL STACK is empty, then it pushes from the CALLBACK QUEUE to GLOBAL EXECUTION ENVIRONTMENT (or the CALL STACK)
// //
// //
// // SO PROMISES ARE A SPECIAL KIND OF CALL BAKCS AND THEY EARN PRIORTY ----- CAUSE THEY GO TO MICRO TASKS QUEUE
// // samjha bhosidike
// //
// //
// //
// //
// /////////////////// lecture finish bsdk
// //
// //
// //
// //
// //
// //
// //
// //
// ///////////////////// Lecture 259 // final starting/// laptop Setup ///
// //
// //
// console.log('chuddy');
// console.log('chuddy2');
// console.log('chuddy3');
// console.log('chuddy4');

//
//
//
//
//
//
//       /// / / / / Lecture updated version 260, latest october attempt. restart.
//
//
//
//

// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');
// //
// //
// //
// const renderCountry = function (data, className = '') {
//   const html = `
//     <article class="country ${className}">
//             <img class="country__img" src="${data.flag} " />
//             <div class="country__data">
//               <h3 class="country__name">${data.name}</h3>
//               <h4 class="country__region">${data.region}</h4>
//               <p class="country__row"><span>👫</span>${(+data.population / 1000000).toFixed(1)}</p>
//               <p class="country__row"><span>🗣️</span>${data.language[0].name}</p>
//               <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
//             </div>
//           </article>
//   `;
//   //
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   countriesContainer.style.opacity = 1;
// };
// //
// const getCountryAndNeighbour = function (country) {
//   //
//   // AJAX call Country 1
//   const request = new XMLHttpRequest();
//   request.open('GET', `'https://restcountries.com/v2/name/${country}'`);
//   request.send();
//   // console.log(request.responseText);
//   request.addEventListener('load', function () {
//     console.log(this.responseText);

//     const [data] = JSON.parse(this.responseText);
//     console.log(data);

//     // render Country
//     renderCountry(data);

//     //get NeighboutCountry (2)
//     const [neighbour] = data.borders?.[0];
//     if (!neighbour) return;
//     //
//     // AJAX call 2 for neighbour country
//     const request2 = new XMLHttpRequest();
//     request2.open('GET', `'https://restcountries.com/v2/alpha/${neighbour}'`);
//     request2.send();
//     request2.addEventListener('load', function () {
//       console.log(this.responseText);
//       const data2 = JSON.parse(this.responseText);
//       console.log(data2);
//       //
//       // render country 2
//       renderCountry(data2, 'neighbour');
//     });
//   });
// };
// getCountryAndNeighbour('portugal');
// getCountryAndNeighbour('usa');
// getCountryAndNeighbour('india');
// //
// //
// //
// setTimeout(() => {
//   console.log('2 seconds have passed');
//   setTimeout(() => {
//     console.log('5 seconds have passed');
//     setTimeout(() => {
//       console.log('7 seconds have passed');
//       setTimeout(() => {
//         console.log('11 seconds have passed');
//       }, 1000);
//     }, 1000);
//   }, 5000);
// }, 1000);

//

//
//
//
// understand nested AJAX call gives callback hell
// there are multiple ways to avoid it. but your best friend is using promises
// understanding life cycle of promises. you caan make promises too, but you have to learn how to handle and receeive promises
// keep going
//
//
// lecture 264
//
//

// const getCountryData = function (country) {
//   fetch(`http://rest.countries.com/v2/name/${country}`).then(
//     function (response) {
//       console.log('test1');
//       console.log(response);
//       // remember that the ten call is a return on a promise, but then again almost every promise returns back to the first fetch function and the json call is a second request that is again a request sent and also has its own promise attached to it.
//       return response.json();
//       .then(function(data){
//         console.log(data);
//         console.log(test2);
//         renderCountry(data[0]);
// countriesContainer.style.opacity = 1;

//       })
//     },
//   );
// };

//
// ('use strict');
// const request = FETCH('https://restcountries.com/v2/name/india');
// console.log(request);
// remember that the ten call is a return on a promise, but then again almost every promise returns back to the first fetch function and the json call is a second request that is again a request sent and also has its own promise attached to it.
//
//
// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');
// // //
// // //
// const renderCountry = function (data, className = '') {
//   const html = `
//     <article class="country ${className}">
//             <img class="country__img" src="${data.flag} " />
//             <div class="country__data">
//               <h3 class="country__name">${data.name}</h3>
//               <h4 class="country__region">${data.region}</h4>
//               <p class="country__row"><span>👫</span>${(+data.population / 1000000).toFixed(1)}</p>
//               <p class="country__row"><span>🗣️</span>${data.language[0].name}</p>
//               <p class="country__row"><span>💰</span>${data.currencies[0].name}</p>
//             </div>
//           </article>
//   `;
//   //
//   countriesContainer.insertAdjacentHTML('beforeend', html);
//   countriesContainer.style.opacity = 1;
// };
// //
// //
// // error handling function
// const renderError = function (msg) {
//   countriesContainer.insertAdjacentText('beforeend', msg);
//   // countriesContainer.style.opacity = 1;
// };
// //
// //
// //
// //
// //
// const getJSON = function (url, errorMsg = 'OOPS') {
//   return fetch(url).then(response => {
//     if (!response.ok)
//       throw new Error(`THROWING ${response.status} errorMsg ${errorMsg}`);
//     return response.json();
//   });
// };
// //
// //
// //

// //
// const getCountryData = function (country) {
//   // AJAX call for Country 1

//   getJSON(
//     `http://rest.countries.com/v2/name/${country}`,
//     'THROW ERRROR  WALLA HAI YEH${response.status',
//   )
//     .then(data => {
//       renderCountry(data[0]);
//       const neighbour = data[0].borders?.[0];
//       //
//       //no neighbour country ka error handling
//       if (!neighbour) throw new Error('no neighbour gandu error');
//       // fetching country 2 details;
//       return getJSON(
//         `https://restcountries.com/v2/alpha/${neighbour}`,
//         'neighbour throw error wala',
//       );
//     })
//     .then(response => response.json())
//     .then(data => {
//       console.log(data);
//       renderCountry(data, 'neighbour');
//     })
//     .catch(err => {
//       console.error(`${err} error styling in imp`);
//       renderError(`${err} CATCHING PLAYER HAI YEH \n ${err.message} \n`);
//     })
//     .finally(() => {
//       console.log('always on clicking will show, gandu');
//       countriesContainer.style.opacity = 1;
//     });
// };
// btn.addEventListener('click', function () {
//   console.log('oldversion');
//   //getCountryData('india');
// });

// // getCountryData('chavanprash');
// // lecture 265 started
// // keep going
// // studied coding challege
// // did not write code but wanted to keep rhythem, had done it previously. want to learn new lecture like a kid
// //
// //
// //
// //
// //
// // lect 269
// //
// //
// //
// // it was theory lecture, but had one important point
// // it said that promises have priority over the callback stack
// // but if you overuse this, this is choke your callback stack
// // remember if your promise returns another promise even that shit will be cutting the line
// // vo bhi sala callback stack ke pehle execution may jayega
// // this other que formed of all promises that are waiting is called MICROTASKS QUEUE
// //
// //
// // lec 270 prep for tomorrow morning
// //
// // lect 270 starting
// //
// //
// // console.log('Test start');
// // setTimeout(() => console.log('0 seconds Timer'), 0);
// // Promise.resolve('Promise 1 is resolved').then(res => console.log(res));
// // console.log('test end');
// // Promise.resolve('Promise 2 is resolved').then(res => {
// //   for (let i = 0; i < 10000000; i++) {}
// //   console.log(res);
// // });

// // const lotteryPromise = new Promise(function (resolve, reject) {
// //   console.log('lottery is in process');
// //   setTimeout(function () {
// //     if (Math.random() >= 0.5) {
// //       resolve('You won resolve se');
// //     } else {
// //       reject(new Error('You lost your money reject se'));
// //     }
// //   }, 3000);
// // });
// // lotteryPromise.then(res => console.log(res)).catch(err => console.log(err));
// //
// //
// //
// // now in real world we usually dont make promises, we mostly consume promises
// // but we use promises to promifiy call back methods
// // an example of this would be to promisify a setTimeout()
// //
// //
// // const wait = function (seconds) {
// //   console.log(seconds);
// //   return new Promise(function (resolve) {
// //     setTimeout(resolve, seconds * 3000);
// //   });
// // };
// // wait(1)
// //   .then(() => {
// //     console.log('i waited 1 seconds');
// //     return wait(1);
// //   })
// //   .then(() => {
// //     console.log('i waited 2 seconds');
// //     return wait(1);
// //   })
// //   .then(() => {
// //     console.log('i waited 3 seconds');
// //   });

// // //
// // //
// // // you can directly make promises also
// // //
// // //
// // Promise.resolve('abc').then(x => console.log(x));
// // Promise.reject(new Error('Problemo')).catch(err => {
// //   console.error(`${err} error handler`);
// // });
// //
// //
// //
// // lect 272 starting
// //
// //
// // yeah you could be the greatest, you can be the best, you can be the king long banging on your chest, you can beat the world, you could win the war, you can talk to God, go banging on his door, you can throw you hands up, you can beat the clock,
// //
// //
// //
// //
// // here we start trying to promisify geo location and next is coding challege too,
// // so you gotta be extra attentive to typing
// //
// // all the code, no shortcuts
// //
// //
// // const test1 = navigator.geolocation.getCurrentPosition(
// //   position => {
// //     console.log(position);
// //   },
// //   err => console.error(`${err} also extra text)`),
// // );
// // console.log('getting geolocation');
// //
// //
// // const getPosition = function () {
// //   return new Promise(function (resolve, reject) {
// //     navigator.geolocation.getPosition(
// //       position => resolve(position),
// //       err => {
// //         console.error(`${err}, also extra text`);
// //         reject(err);
// //       },
// //     );
// //   });
// // };

// //
// // now having understood that the call back is the result which we finally resolve, so you can just call resolve on the response so directly have access
// // const getPosition = function () {
// //   return new Promise(function (resolve, reject) {
// //     navigator.geolocation.getCurrentPosition(resolve, reject);
// //   });
// // };
// // getPosition().then(position => console.log(position));
// //
// //
// // adding on previous coding challenge
// //
// //
// const whereAmI = function () {
//   getPosition()
//     .then(position => {
//       const { latitude: lat, longitude: lng } = position.coords;

//       return fetch(`"https://api.3geonames.org/${lat},${lng}.json"`);
//     })
//     .then(res => {
//       if (!res.ok) throw new Error(`Problem with geocoding ${res.status}`);
//       return res.json();
//     })
//     .then(data => {
//       console.log(data);
//       console.log(`You are in ${data.city}, ${data.country}`);

//       return fetch(
//         `https://countries-api.davegarvey.workers.dev/${data.name}/random`,
//       );
//     })
//     .then(res => {
//       if (!res.ok) throw new Error(`Country not found (${res.status})`);

//       return res.json();
//     })
//     .then(data => renderCountry(data[0]))
//     .catch(err => console.error(`${err.message} 💥`));
// };

// btn.addEventListener('click', whereAmI);
// // whereAmI(52.508, 13.381);
// // whereAmI(19.037, 72.873);
// // whereAmI(-33.933, 18.474);
// //
// //
// //
// // lect 273 coding challenge
// //
// //
// ///////////////////////////////////////
// // Coding Challenge #3

// /*
// PART 1
// Write an async function 'loadNPause' that recreates Coding Challenge #2, this time using async/await (only the part where the promise is consumed). Compare the two versions, think about the big differences, and see which one you like more.
// Don't forget to test the error handler, and to set the network speed to 'Fast 3G' in the dev tools Network tab.

// PART 2
// 1. Create an async function 'loadAll' that receives an array of image paths 'imgArr';
// 2. Use .map to loop over the array, to load all the images with the 'createImage' function (call the resulting array 'imgs')
// 3. Check out the 'imgs' array in the console! Is it like you expected?
// 4. Use a promise combinator function to actually get the images from the array 😉
// 5. Add the 'paralell' class to all the images (it has some CSS styles).

// TEST DATA: ['img/img-1.jpg', 'img/img-2.jpg', 'img/img-3.jpg']. To test, turn off the 'loadNPause' function.

// GOOD LUCK 😀
// */

// //
// //
// //
// const getPosition = function () {
//   return new Promise(function (resolve, reject) {
//     navigator.geolocation.getCurrentPosition(resolve, reject);
//   });
// };

// getPosition().then(position => console.log(position));
// //

// const loadNPause = function () {
//   return n((position) => {console.log(position);

//   })
//   .then(getPosition(res=>resolve(res));err=>console.error(`${err} is 1st then ka error`))
//   .catch(function(resolve,reject){console.log(resolve);
//     console.log('this is catch ka resolve');{reject(console.log(`'this is catch ka error ${err}'`));}
//   })

//
// wait wala function
// const wait = function (seconds) {
//   return new Promise(function (resolve) {
//     setTimeout(resolve, seconds * 1000);
//   });
// };

// //
// const imgContainer = document.querySelector('.images');
// //
// const createImage = function (imgPath) {
//   return new Promise(function (resolve, reject) {
//     const img = document.createElement('img');
//     img.src = imgPath;
//     img.addEventListener('load', function () {
//       imgContainer.append(img);
//       resolve(img);
//       console.log('resolving image loading complete');
//     });
//     img.addEventListener('error', function () {
//       reject(new Error('image not found rejection handle'));
//     });
//   });
// };
// //
// //
// // global variable
// let currentImg;
// //

// createImage('img/img-1.jpg')
//   .then(img => {
//     currentImg = img;
//     console.log('img is loaded this jsut for console');
//     return wait(2);
//   })
//   .then(() => {
//     currentImg.style.display = 'none';
//     console.log('firsttttt image deleted');
//     return createImage('img/img-2.jpg');
//   })
//   .then(img => {
//     currentImg = img;
//     console.log('222222222 img is load this jsut for console');
//     return wait(2);
//   })
//   .then(img => {
//     currentImg.style.display = 'none';
//     console.log('second image deletedddddd');
//   })
//   .catch(err =>
//     console.error(`${err} sabb tatty hai error catch wala on image finding `),
//   );
//
//
//
// coding challenge 3 compelted
//
// lecture 274 starting async awaits
// important for API CAlls
// you will fetch everything from so many paid apis, but ensuring that you can run them and scale them should be multiply into 1 million thatst it keep going
//
//
// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');

// const getPosition = function () {
//   return new Promise(function (resolve, reject) {
//     navigator.geolocation.getCurrentPosition(resolve, reject);
//   });
// };
// getPosition().then(pos => console.log(pos));
// //
// //
// const whereAmI = async function () {
//   //
//   //geo location
//   const pos = await getPosition();
//   const { latitude: lat, longitude: lng } = pos.coords;

//   // geo coding
//   const resGeo = await fetch(
//     `https//:api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`,
//   );
//   const dataGeo = await resGeo.json();
//   console.log(dataGeo);
//   //
//   //
//   // country data
//   const res = await fetch(
//     `https://restcountries.com/rest/v2/name/${dataGeo.countryCode}`,
//   );
//   const data = await res.json();
//   console.log(data);
//   renderCountry(data[0]);
// };
// whereAmI();
// console.log('FIRST');

///
//

//
// const getPosition = function () {
//   return new Promise(function (resolve, reject) {
//     navigator.geolocation.getPosition(
//       position => resolve(position),
//       err => {
//         console.error(`${err}, also extra text`);
//         reject(err);
//       },
//     );
//   });
// };

//now having understood that the call back is the result which we finally resolve,
// so you can just call resolve on the response so directly have access
//
//
//

//
//
// adding on previous coding challenge
//
//
// const whereAmI = function () {
//   getPosition()
//     .then(position => {
//       const { latitude: lat, longitude: lng } = position.coords;

//       return fetch(`"https://api.3geonames.org/${lat},${lng}.json"`);
//     })
//     .then(res => {
//       if (!res.ok) throw new Error(`Problem with geocoding ${res.status}`);
//       return res.json();
//     })
//     .then(data => {
//       console.log(data);
//       console.log(`You are in ${data.city}, ${data.country}`);

//       return fetch(
//         `https://countries-api.davegarvey.workers.dev/${data.name}/random`,
//       );
//     })
//     .then(res => {
//       if (!res.ok) throw new Error(`Country not found (${res.status})`);

//       return res.json();
//     })
//     .then(data => renderCountry(data[0]))
//     .catch(err => console.error(`${err.message} 💥`));
// };

//
//
//
// lecture 276  starting
//
//
// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');

// const getPosition = function () {
//   return new Promise(function (resolve, reject) {
//     navigator.geolocation.getCurrentPosition(resolve, reject);
//   });
// };
// getPosition().then(pos => console.log(pos));
//
//
// const whereAmI = async function () {
//   //
//   //
//   try {
//     //geo location
//     const pos = await getPosition();
//     const { latitude: lat, longitude: lng } = pos.coords;
//     console.log(lat, lng);
//     if (!pos.coords) throw new Error('Problem getting position data');

//     // geo coding
//     const resGeo = await fetch(
//       `https//:api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}`,
//     );
//     if (!resGeo.ok) throw new Error('Problem getting GeoLocation data');

//     const dataGeo = await resGeo.json();
//     //console.log(dataGeo);
//     //
//     //
//     // country data
//     const res = await fetch(
//       `https://restcountries.com/rest/v2/name/${dataGeo.countryCode}`,
//     );
//     if (!res.ok) throw new Error('Problem getting COUNTRY REST COUNTRIES data');
//     const data = await res.json();
//     // console.log(data);
//     renderCountry(data[0]);

//     return `You are in ${dataGeo.city} nahi ho load nahi kiya ${dataGeo.countryCode}`;
//     //
//   } catch (err) {
//     console.error(`${err.message} yello patti bc`);
//     renderError(`country data wala loop wala may fuck up error ${err.message}`);
//     //
//     // reject promise returned from async function
//     throw err;
//   }
// };
//
//

//
//
//

// console.log('1: Will get location');
// const city = whereAmI();
// console.log(city);
//
// whereAmI()
//   .then(city => console.log(`2: ${city})`))
//   .catch(
//     err =>
//       `2 : ${err.message} city level extration may error with error message`,
//   )
//   .finally(() => console.log('3:Finished getting location'));

// (async function () {
//   try {
//     const city = await whereAmI();
//     console.log(city);
//   } catch (err) {
//     console.error(`${err.message} iffy function error`);
//   }
//   console.log('3:Finished getting location');
// })();
// whereAmI(52.508, 13.381);
//
//
// try {
//   let y = 1;
//   const x = 2;
//   x = 3;
// } catch (err) {
//   console.error(`${err.message} error pakta yellow texxt`);
// }
//
//
// lect 276 coding copying for lack of internet and api search, cause hotel internet is not allowing api to work cause i think it is sending a masked ip
// so learning to type the code, and
//
// lect 276 coding part completed also, learning how to use only try catch and await efficiently to ensure receiving data and catching it in the correct format, therefore need to understand destructuring of elements classes and objects
// pay attention
// keep going bro
// you can be the greatest
//
//
// // lect 277 starting
// //
// //
// // selectors
// const btn = document.querySelector('.btn-country');
// const countriesContainer = document.querySelector('.countries');
// //
// //
// // get3countries function
// const get3Countries = async function (c1, c2, c3) {
//   try {
//     // const data1 = await getJSON(
//     //   `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${c1}`,
//     // );
//     // console.log(data1.drinks[1].strDrink);
//     // const data2 = await getJSON(
//     //   `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${c2}`,
//     // );
//     // console.log(data2.drinks[1].strGlass);
//     // const data3 = await getJSON(
//     //   `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${c3}`,
//     // );
//     // console.log(data3.drinks[1].strIngredient1);
//     //
//     //
//     // now you have. so many promises above so we run them in parallel using promise combinator
//     // there are 3 types of combinators one if PromiseALL
//     //
//     const data = await Promise.all([
//       getJSON(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${c1}`),
//       getJSON(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${c2}`),
//       getJSON(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${c3}`),
//     ]);
//     console.log(data);
//     console.log(data.map(d => console.log(d)));
//   } catch (err) {
//     console.error(`${err.message} catch block error`);
//   }
// };

// //
// // get position function
// const getPosition = function () {
//   return new Promise(function (resolve, reject) {
//     navigator.geolocation.getCurrentPosition(resolve, reject);
//   });
// };
// getPosition().then(pos => console.log(pos));
// //
// btn.addEventListener('click', get3Countries);
// //
// //

// // get JSON encapsulates fetching a url and saving response and doing json method on response
// const getJSON = function (url, errorMsg = 'Something went wrong') {
//   return fetch(url).then(response => {
//     if (!response.ok) throw new Error(`${errorMsg} (${response.status})`);

//     return response.json();
//   });
// };
// //
// // testing running it
// get3Countries('martini', 'beer', 'margarita');
// //
// //
// //
// // put together a test api to play around with getting and sending data
// // letc 277 fully complete, worth the hardwork
// // break again
// // hall of fame baby
// // lect 277 complete
// //
// //
// // prepared for lecture 278, penultimate
// //
// // lect 278 starting
// //
// (async function () {
//   const res = await Promise.race([
//     getJSON(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=martini`),
//     getJSON(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=beer`),
//     getJSON(
//       `https://www.thecocktaildb.com/api/json/v1/1/search.php?s=margarita`,
//     ),
//   ]);
//   console.log(res[0]);
// })();

// const timeout = function (sec) {
//   return new Promise(function (_, reject) {
//     setTimeout(function () {
//       reject(new Error(`Request took too long ${Error.message}`));
//     }, sec * 5000);
//   });
// };
// Promise.race([
//   getJSON(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=martini`),
//   timeout(1),
// ])
//   .then(res => console.log(res[0]))
//   .catch(err => console.error(`${err}`));
// //
// //
// // there are combinators, we can use a combinator like allsettled which returns all promises
// // in an array
// //
// //allsettledpromise
// Promise.allSettled([
//   Promise.resolve('success'),
//   Promise.reject('error aa gaya re'),
//   Promise.resolve('anothda secsess ho gya re pandu'),
// ]).then(res => console.log(res));
// //
// //
// //
// //
// // promise.any
// // a lot like race but it returns the first succuess, and ignores all the rejections
// // latest shizz
// Promise.any([
//   Promise.resolve('success'),
//   Promise.reject('error aa gaya re'),
//   Promise.resolve('anothda secsess ho gya re pandu'),
// ]).then(res => console.log(res));
// //
// //
// let 278 completed
// keep going baby
// all you can do, one step at a time
//
// lect 279 starting is coding challenge 3
// learning concepts clearly but no api bakchodi cause of hotel internet
//
//
// coding challenge 3
//
// copy pasted below from coding challenge 2 final
//
const wait = function (seconds) {
  return new Promise(function (resolve) {
    setTimeout(resolve, seconds * 1000);
  });
};

const imgContainer = document.querySelector('.images');

const createImage = function (imgPath) {
  return new Promise(function (resolve, reject) {
    const img = document.createElement('img');
    img.src = imgPath;

    img.addEventListener('load', function () {
      imgContainer.append(img);
      resolve(img);
    });

    img.addEventListener('error', function () {
      reject(new Error('Image not found'));
    });
  });
};

let currentImg;

// createImage('img/img-1.jpg')
//   .then(img => {
//     currentImg = img;
//     console.log('Image 1 loaded');
//     return wait(2);
//   })
//   .then(() => {
//     currentImg.style.display = 'none';
//     return createImage('img/img-2.jpg');
//   })
//   .then(img => {
//     currentImg = img;
//     console.log('Image 2 loaded');
//     return wait(2);
//   })
//   .then(() => {
//     currentImg.style.display = 'none';
//   })
//   .catch(err => console.error(err));
//
//
//
const loadNPause = async function () {
  try {
    //
    //Load Image1
    let img = await createImage('img/img-1.jpg');
    console.log('Image 1 loaded');
    await wait(2);
    img.style.display = 'none';
    //
    //Load Image2
    img = await createImage('img/img-2.jpg');
    console.log('Image 2 loaded');
    await wait(2);
    img.style.display = 'none';
  } catch (err) {
    err => console.error(`${err}`);
  }
};
loadNPause();
//
// part 2
const loadAll = async function (imgArr) {
  try {
    const imgs = imgArr.map(async img => await createImage(img));
    console.log(imgs);
    const imgEl = await Promise.all(imgs);
    console.log(imgEl);
    imgEl.forEach(img => img.classList.add('.parallel'));
  } catch (err) {
    console.error(`${err}`);
  }
};
loadAll(['img/img-1.jpg', 'img/img-2.jpg', 'img/img-3.jpg']);
//
//
// you did it, section completed
// moving fast towards completion
//
// letc 279 completed
//
