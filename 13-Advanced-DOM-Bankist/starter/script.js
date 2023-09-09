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
// SELECTING ELEMENTS
//
// lets learn some bull shizz
// documentElement - is a property that can be called on a DOCUMENT element, and it returns the entire ELEMENT
console.log(document.documentElement);
// document.head will return the header ELEMENTS
console.log(document.head);
// document.body will return the body ELEMENTS
console.log(document.body);
// for the properties above, you DONT need a SELECTOR
// but  for ALL other elements we NEED a SELECTOR
//
// as you can see, this returns the NODE LIST
// const headerNode = document.querySelector('.header');
const sectionNode = document.querySelectorAll('.section');
//console.log(headerNode);
const headerNodeAll = document.querySelectorAll('.header');
console.log(headerNodeAll);
console.log(sectionNode);
// as you can see above, we can STORE THE ELEMENT into a variable
// querySelector - selects the first occurance of a NODE with that name
// querySelectorAll - selects ALL the NODES with that name
// please understand that document.query selector LETS US SELECT ELEMENTS
//
// another way - getElementById('')
// we DONT need a SELECTOR  ====== .
const elementID = document.getElementById('section--1');
console.log(elementID);
//
//
// another way - getElementsByTagName('')
// we can use this to get all tags with buttons etc...
// here also after the syntax for the method you DONT need a SELECTOR ===== .
const allButtons = document.getElementsByTagName('button');
console.log(allButtons);
//
// there is a BIG difference - when you GET an element by ID and by TAG
// TAG returns the HTML COLLECTION
// the HTML COLLECTION is a so called LIVE collection, basically that means if the DOM changes, this is also IMMEDIATELY UPDATED AUTOMATICALLY
//
// QUERY SELECTOR return NODE LIST
// the major difference is that the NODELIST - DOES NOTTT update automatically
// so even if 1 element is deleted, the NODELIST WONT update as it was stored in a variable
// and variables will not update themselves you GANDU
//
//
// another way - getElementByClassName('')
// here again you DONT need the SELECTOR
// this also returns an HTML COLLECTION
const allClass = document.getElementsByClassName('btn');
console.log(allClass);
//
//
//
//
//
// CREATING AND INSERTING ELEMENTS
//
// we can create HTML elements using the insertAdjecentHTML() function
// this is the MOST used function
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
//
//actual line of code from BANKIST APP - remember what it does bhosidike
// containerMovements.insertAdjacentHTML('afterbegin', html);
//
//
// whenever you want to see syntax and what the ARGUEMENTS for a METHODs are, you should write MDN .insertAdjacentHTML
// afterbegin - this means that after the tag starts, the insertion will start
// before end - what happens - each new element will simply be added after the PREVIOUS one, so AT THE END of the container
//  that is basically after all the child elements are already in there
// hence the order of would be REVERSED
// hence we use ATERBEGIN - so that any new element will be APPENDED
// so the new data will be the latest addition and the other children will be pushed lower
//
//
//
//
// someimtes it is more useful to build the element from SCRATCH
// this approach is to make the ELEMENT more PROGRAMATICALLY using a combination of othe methods
//
// .createElement('stringWithTagName')
// this will return a DOM element
// this we can store in a variable
// const newElement = document.createElement('ganduTag');
const newElement = document.createElement('ganduTag');
console.log(newElement);
// this just creates a DOM OBJECT which is currently NOT ANYWHERE in the DOM
// all this is a DOM OBJECT and we can now do something ON it BUTTTTTTTT it is not YET in the DOM itself
// if we want to insert it into the PAGE we have to do it ourselves or PROGRAMMATICALLY
//
// if we call querySelector on the element which is stored in a variable, then it becomes a DOM element in the webpage and we can call methods on it
//
// so now this is basically an object, so we can use it like a variable and call methods on it
// methods like classList()
// and using classList then we can ADD or DELETE classes also
newElement.classList.add('testingGanduClass');
console.log(newElement);
//
//
// so we try to use innerHTML() function to insert an HTML tag into the class, and when this happens, it will reflect onto our DOM
// so process is this -
// 1) create an element
// 2) add classes to the element
// 3) attach element to something in the DOM
// 4) and it will update
//
//
const header = document.querySelector('.header');
const message = document.createElement('div');
message.classList.add('cookie-message');
message.innerHTML =
  'we use this for better functionality and gandugiri. <button class="btn btn--close-cookie">Got It BEHENCHOD</button>';
// so now we have the HTML tag in the ELEMENT, now we just have to ATTACH it to the DOM
console.log(message);
//
// using prepend, the ELEMENT is added to the top of the classes
// syntax - elementName.prepend(theElementToBeAdded)
header.prepend(message);
// header.append(message);

// so when you use .prepend() - the element is added FIRST CHILD the Element Selected
// so when you use .prepend() - the element is added LAST CHILD the Element Selected
//
// the reason we cannot use .prepend() and .append() together, because MESSAGE is live DOM element
// and 1 live DOM element cannot be at two places at once
//
// but this also means that we can use PREPEND and APPEND not only to insert elements BUT ALSO TO MOVE elements
//
// if we want two appearences of a DOM element, we will need to CLONE the element
// syntax  .cloneNode(true);
// header.append(message.cloneNode(true));
// the true which is passed into the method means that all the children nodes will also be copied
//
//
//
//
// there are 2 more methods -
// .before()
// .after()
// .before() - this basically adds the DOM elements BEFORE the ELEMENT as a sibling
// .after() - this basically adds the DOM elements AFTER the ELEMENT as a sibling
// header.before(message);
header.after(message.cloneNode(true));
//
//
//
//
//
//
//
// DELETING ELEMENTS
//
// .remove(elementToBeRemoved) syntax
// now when are trying to delete elements, we have to make sure that it can be selected
// we are able to delete message - because it is in memory HEAP as it is stored in a variable
document
  .querySelector('.btn--close-cookie')
  .addEventListener('click', function () {
    message.remove();
  });
// this .remove() method is naya
// earlier people would have to do DOM TRAVERSAL and select the parents and then remove child
// purana use to look like this -
// message.parentElement().removeChild(message);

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
//////////////////////////////////   Lecture 187 - Styles Attributes and CLASSES
//
//
//
