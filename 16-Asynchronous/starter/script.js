'use strict';

const btn = document.querySelector('.btn-country');
const countriesContainer = document.querySelector('.countries');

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
//
//

//
//
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 2
//
//
//
//
/////////////////// lecture finish bsdk
//
//
//
