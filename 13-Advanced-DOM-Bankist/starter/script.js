'use strict';

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal));

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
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
//////////////////////////////////   Lecture 184 - PROJECT BANKIST WEBSITE
//
//
//
//
//
// we have earlier worked on opening and closing modal
// that part has already been implemented in the code
// in this section we will implement a lot of things which are available on third party plug ins
// but to REALLY learn and understand javascript you should know how to code the FUNCTIONALITY on your OWN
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
//////////////////////////////////   Lecture 185 -- how the DOM works behind the scene works
//
//
//
//
//
// DOM is basically the interface between OUR JAVASCRIPT code and our HTML  Code
// so lets remember what we already know about the DOM
// 1- We can use DOM to interact with the browser
// 2 - using javascript we can use DOM to CREATE / MODIFY / DELETE  html elements
// 3 - we can use JS code to use the DOM to SET STYLES / CLASSES / ATTRIBUTES
// 4 - we can also LISTEN and RESPOND to events
// 5 - All of this works because a DOM TREE is created from the HTML document
// 6 - a DOM TREE is a tree like structure which is made up of nodes
// 7 - And we can interact with this DOM TREE
// 8 - DOM is a VERYYYYYYY complex API (APPLICATION PROGRAMMING INTERFACE) that contains a lot of METHODS and properties to interact with the DOM TREE
// 9 - examples of some DOM methods - .querySelector() / .addEventListener() / createElement() / .textcontent / .innerHTML
// 10 - it is VERY important to understand that the DOM TREE has nodes, and these NODES are of DIFFERENT TYPES... for example some nodes are HTML ELEMENTS and some nodes are just TEXT,
// 11 - the reason to understand the above point is - ALL the DOM methods, properties are ORGANIZED into these DIFFERENT Types of Objects
// 12 - in the DOM TREE - EVERY SINGLE NODE IN THE DOM TREE IS OF THE TYPE - NODE
// 13 - EACH NODE in Javascript is represented by an  OBJECT, this object gets access to SPECIAL NODE METHODS and PROPERTIES -
// a) textContent b)childNode c)parentNode d)cloneNode()
// 14) so now from this NODE we get something like child nodes which are -
// a) element (HTML tags - like paragraph) b) text (the text content of the HTML element) c)  comment (everything is HTML file must be included in DOM, hence HTML comments are also included)d)  Document
// ELEMENT - this type of node gets access to a list of methods and properties such as -
// a) innerHTML b) classList c) children d) parentElement e) append()  f) remove() g) insertAdjecentHTML() h) querySelector() i) closest j) matches() k) scrollIntoView() l) setAttribute
// each ELEMENT will be represented as an OBJECT
// inside the ELEMENT DOM TYPE - there is a child NODE - HTML - ELEMENT
// now inside the DOM, there are objects for EVERY TYPE of HTML elements - like div will have its own type hence its own methods and properties, and some HTML elements have UNIQUE properties
// example - an IMAGE has a source attribute in HTML, no other ELEMENT TYPE has a source attribute
// similarly the ACHOR ELEMENT for links has the HREF attribute which ALSO no other ELEMENT HAS
//
//
//
// NOW WHAT MAKES ALL THIS WORK - INHERITANCE
// 15 - some methods available to DOCUMENT NODE TYPE are -
// a) querySelector() b) createElement() c) getElementById()
//
//
// now since you can see .querySelector() is common to Element Type as well as DOCUMENT TYPE
// this is because EVENT - NODE is the Parent of the NODE and hence all children nodes inheriet all the methods and  properties from thie PARENTS
//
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
//////////////////////////////////   Lecture 186 - SELECTING, CREATING & DELETING elements
//
//
//
//
//
// lets learn some bull shizz
// documentElement - is a property that can be called on a DOCUMENT element, and it returns the entire ELEMENT
console.log(document.documentElement);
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
