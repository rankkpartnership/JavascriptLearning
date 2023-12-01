'use strict';

///////////////////////////////////////
// ALL SELECTIONS
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');
const btnScrollTo = document.querySelector('.btn--scroll-to');
const section1 = document.querySelector('#section--1');
const sectionNode = document.querySelectorAll('.section');
const headerNodeAll = document.querySelectorAll('.header');
const elementID = document.getElementById('section--1');
const allButtons = document.getElementsByTagName('button');
const allClass = document.getElementsByClassName('btn');
const h1 = document.querySelector('h1');
const header = document.querySelector('.header');
const message = document.createElement('div');

//
//
//
//
// Modal window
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
// cookies header message pop up
message.classList.add('cookie-message');
message.innerHTML =
  'we use this for better functionality and gandugiri. <button class="btn btn--close-cookie">Got It BEHENCHOD</button>';
header.prepend(message);
//
// closing the pop cookies once clicked
document
  .querySelector('.btn--close-cookie')
  .addEventListener('click', function () {
    message.remove();
    console.log('yeh dekh bhosada ho gaya');
  });
//
//

//
//
// SCROLLING - FOR LEARN MORE BUTTON
btnScrollTo.addEventListener('click', function (e) {
  const s1Coords = section1.getBoundingClientRect();
  //console.log(e.target.getBoundingClientRect());
  const btnCoords = e.target.getBoundingClientRect();
  // console.log(s1Coords);
  // console.log(btnCoords);
  // console.log(
  //   'x/y positions are gandu',
  //   window.pageXOffset,
  //   window.pageYOffset
  // );
  // console.log(
  //   'document height and width ',
  //   document.documentElement.clientHeight,
  //   document.documentElement.clientWidth
  // );

  section1.scrollIntoView({ behavior: 'smooth' });
});
//
//
// SCROLLING FOR NAVIGATION LINKS
// USING EVENT DELEGATION
// USING CONCEPT OF BUBLING - SCROLL for - FEATURES/OPERATIONS/TERIMONIALS
//
document.querySelector('.nav__links').addEventListener('click', function (e) {
  e.preventDefault();
  //console.log(e.target);
  //
  // MATCHING STRATEGY
  if (e.target.classList.contains('nav__link')) {
    // console.log('potty');
    const id = e.target.getAttribute('href');
    //console.log(id, 'hadd potty and tatty');
    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
    //console.log(id);
  }
});
//
//
// building a tab componenet
// selecting all the required elements
const tabs = document.querySelectorAll('.operations__tab');
const tabsContainer = document.querySelector('.operations__tab-container');
const tabsContent = document.querySelectorAll('.operations__content');
//
// now we do the functionality by adding event handlers to the buttons
// tabs.forEach(t =>
//   t.addEventListener('click', () => console.log('potty TAB clicker bhosidike'))
// );
//
tabsContainer.addEventListener('click', function (e) {
  const clicked = e.target.closest('.operations__tab');
  // console.log(clicked);

  // guard clause, this says if clicked doesnt exist, then exit this function immediately
  if (!clicked) return;

  // removing active class from TABS
  tabs.forEach(t => t.classList.remove('operations__tab--active'));
  // removing active class from tabs CONTENT
  tabsContent.forEach(c => c.classList.remove('operations__content--active'));

  // active tab
  clicked.classList.add('operations__tab--active');

  // activate tabbed content
  // console.log(clicked.dataset.tab);
  document
    .querySelector(`.operations__content--${clicked.dataset.tab}`)
    .classList.add('operations__content--active');
});
//
//
//
// Nav Bar HOVERING -
// ANIMATION FADE OUT
const nav = document.querySelector('.nav');
const hoverHandler = function (e) {
  if (e.target.classList.contains('nav__link')) {
    const link = e.target;
    // console.log(link);
    // console.log('tatty too tatty three tatty youuuu');
    const siblings = link.closest('.nav').querySelectorAll('.nav__link');
    const logo = link.closest('.nav').querySelector('img');
    siblings.forEach(el => {
      if (el !== link) {
        el.style.opacity = this;
      }
    });
    logo.style.opacity = this;
  }
};

nav.addEventListener('mouseover', hoverHandler.bind(0.5));
nav.addEventListener('mouseout', hoverHandler.bind(1));
//
//
// Sticky NAVIGATION
const navSticky = function (entries) {
  const [entry] = entries;
  if (entry.intersectionRatio === 0 && !entry.isIntersecting) {
    nav.classList.add('sticky');
  } else if (entry.intersectionRatio !== 0 && entry.isIntersecting) {
    nav.classList.remove('sticky');
  }
};
const navHeight = nav.getBoundingClientRect().height;
const headerObserver = new IntersectionObserver(navSticky, {
  root: null,
  threshold: 0,
  rootMargin: `-${navHeight}px`,
});
headerObserver.observe(header);
//
//
//
// Sliding ELEMENTS ON SCROLL
//
const elementRevealFunction = function (entries, observer) {
  const [entry] = entries;
  if (!entry.isIntersecting) return;
  entry.target.classList.remove('section--hidden');
  observer.unobserve(entry.target);
};

const sectionOberserver = new IntersectionObserver(elementRevealFunction, {
  root: null,
  threshold: 0.15,
});
const sectionsAll = document.querySelectorAll('.section');
sectionsAll.forEach(function (section) {
  section.classList.add('section--hidden');
  sectionOberserver.observe(section);
});
//
//
//
// LAZY LAZY LOADING IMAGES
//
const imagesLazyLoading = document.querySelectorAll('img[data-src]');
const loadingImg = function (entries, observer) {
  const [entry] = entries;
  if (entry.isIntersecting) {
    // changing the src to Data-SRC
    entry.target.src = entry.target.dataset.src;
    //
    // removing the Lazy IMG class after image is loaded
    entry.target.addEventListener('load', function () {
      entry.target.classList.remove('lazy-img');
    });
    observer.unobserve(entry.target);
  }
};
const imgObserver = new IntersectionObserver(loadingImg, {
  root: null,
  threshold: 0,
  rootMargin: '200px',
});
imagesLazyLoading.forEach(img => imgObserver.observe(img));
//
//
//
// SLIDER COMPONENET
//
// selecting ITEMS
const slider = function () {
  const slides = document.querySelectorAll('.slide');
  const sliderButtonRight = document.querySelector('.slider__btn--right');
  const sliderButtonLeft = document.querySelector('.slider__btn--left');
  const dotsContainer = document.querySelector('.dots');
  //
  // we create a LET variable called CURRENT SLIDE cause we will need to update it in our function
  let currentSlide = 0;
  const maxSlides = slides.length;
  //
  //
  // FUNCTIONS
  //
  const slideFunctionality = function (slide) {
    slides.forEach(
      (s, i) => (s.style.transform = `translateX(${100 * (i - slide)}%)`)
    );
  };
  //
  //
  const creaeDots = function () {
    slides.forEach(function (_, i) {
      dotsContainer.insertAdjacentHTML(
        'beforeend',
        `<button class="dots__dot dots__dot--active" data-slide="${i}"></button>`
      );
    });
  };
  //
  //
  const activateDots = function (slide) {
    document.querySelectorAll('.dots__dot').forEach(function (dot) {
      dot.classList.remove('dots__dot--active');
    });
    document
      .querySelector(`.dots__dot[data-slide="${slide}"]`)
      .classList.add('dots__dot--active');
  };
  //
  //
  const nextSlide = function () {
    if (currentSlide === maxSlides - 1) {
      currentSlide = 0;
    } else {
      currentSlide++;
    }
    slideFunctionality(currentSlide);
    activateDots(currentSlide);
  };
  //
  //
  const previousSlide = function () {
    if (currentSlide === 0) {
      currentSlide = maxSlides - 1;
    } else {
      currentSlide--;
    }
    slideFunctionality(currentSlide);
    activateDots(currentSlide);
  };
  //
  //
  // INITIALIZATION FUNCTION
  //
  const initialization = function () {
    slideFunctionality(0);
    creaeDots();
    activateDots(0);
  };
  initialization();
  //
  //
  // EVENT HANDLERS
  //
  sliderButtonRight.addEventListener('click', nextSlide);
  sliderButtonLeft.addEventListener('click', previousSlide);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') {
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      previousSlide();
    }
  });
  //
  //
  dotsContainer.addEventListener('click', function (e) {
    if (e.target.classList.contains('dots__dot')) {
      const { slide } = e.target.dataset;
      slideFunctionality(slide);
      activateDots(slide);
    } else {
      return;
    }
  });
};
slider();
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
// console.log(document.documentElement);
// document.head will return the header ELEMENTS
//
// console.log(document.head);
// document.body will return the body ELEMENTS
//
// console.log(document.body);
// for the properties above, you DONT need a SELECTOR
// but  for ALL other elements we NEED a SELECTOR
//
// as you can see, this returns the NODE LIST
// const headerNode = document.querySelector('.header');
// const sectionNode = document.querySelectorAll('.section');
//console.log(headerNode);
// const headerNodeAll = document.querySelectorAll('.header');
// console.log(headerNodeAll);
// console.log(sectionNode);
// as you can see above, we can STORE THE ELEMENT into a variable
// querySelector - selects the first occurance of a NODE with that name
// querySelectorAll - selects ALL the NODES with that name
// please understand that document.query selector LETS US SELECT ELEMENTS
//
// another way - getElementById('')
// we DONT need a SELECTOR  ====== .
// const elementID = document.getElementById('section--1');
//console.log(elementID);
//
//
// another way - getElementsByTagName('')
// we can use this to get all tags with buttons etc...
// here also after the syntax for the method you DONT need a SELECTOR ===== .
// const allButtons = document.getElementsByTagName('button');
// console.log(allButtons);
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
// const allClass = document.getElementsByClassName('btn');
// console.log(allClass);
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
// const newElement = document.createElement('ganduTag');
// console.log(newElement);
// // this just creates a DOM OBJECT which is currently NOT ANYWHERE in the DOM
// // all this is a DOM OBJECT and we can now do something ON it BUTTTTTTTT it is not YET in the DOM itself
// // if we want to insert it into the PAGE we have to do it ourselves or PROGRAMMATICALLY
// //
// // if we call querySelector on the element which is stored in a variable, then it becomes a DOM element in the webpage and we can call methods on it
// //
// // so now this is basically an object, so we can use it like a variable and call methods on it
// // methods like classList()
// // and using classList then we can ADD or DELETE classes also
// newElement.classList.add('testingGanduClass');
// console.log(newElement);
//
//
// so we try to use innerHTML() function to insert an HTML tag into the class, and when this happens, it will reflect onto our DOM
// so process is this -
// 1) create an element
// 2) add classes to the element
// 3) attach element to something in the DOM
// 4) and it will update
//
// //
// const header = document.querySelector('.header');
// const message = document.createElement('div');
// message.classList.add('cookie-message');
// message.innerHTML =
//   'we use this for better functionality and gandugiri. <button class="btn btn--close-cookie">Got It BEHENCHOD</button>';
// // so now we have the HTML tag in the ELEMENT, now we just have to ATTACH it to the DOM
// // console.log(message);
// //
// // using prepend, the ELEMENT is added to the top of the classes
// // syntax - elementName.prepend(theElementToBeAdded)
// header.prepend(message);
// // header.append(message);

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
// header.after(message.cloneNode(true));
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
// document
//   .querySelector('.btn--close-cookie')
//   .addEventListener('click', function () {
//     message.remove();
//     console.log('yeh dekh bhosada ho gaya');
//   });
// this .remove() method is naya
// earlier people would have to do DOM TRAVERSAL and select the parents and then remove child
// purana use to look like this -
// message.parentElement().removeChild(message);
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
// //
// //
// //
// //
// // style
// // syntax --- elementName.style.propertyName()
// message.style.backgroundColor = '#37383d';
// // here remember we have to write the CSS value exactly how we would in CSS
// message.style.width = '120%';
// // you should understand that we are setting the style in the DOM, so it gets added to the element as IN-LINE style
// // so you can open the console and see the elements, the style properties are added to the elements
// //
// // we can use the .style to READ the style PROPERTY but ONLY ONLY ONLY for the IN-LINE- style properties
// // example
// const test1 = message.style.height;
// console.log(test1);
// // if you see this result, you will see that it doesnt show ANYTHING on the console
// // because it can ONLY read IN-LINE-STYLE properties
// const test2 = message.style.backgroundColor;
// console.log(test2);
// // since we set background ourselves, hence reading the property using style is possible
// // hence we cannot get style from an element that has the style hidden inside a class
// //
// // so if we try to log a style that is defined in the style sheet, then also we cannot access it
// const test3 = message.style.color;
// console.log(test3);
// // as you can see even this returns NO VALUE
// //
// //
// // but if we want to get the style componenet
// // we can use the function - getComputedStyle(nameOfElement)
// console.log(getComputedStyle(message));
// // but now we want to access a style property from the style sheet
// const test4 = getComputedStyle(message).color;
// const test5 = getComputedStyle(message).height;
// console.log(test4, test5);
// // the above gives the COMPUTED style, this basically means as its shown on the webpage
// // so we didnt explicitly define height, but the browser had to define a height, so when we compute and see it, it is visible
// // so we can use this also to set a style property like below
// message.style.height =
//   Number.parseFloat(getComputedStyle(message).height, 10) + 40 + 'px';
// // Number.parseFloat() - this function is able to read a number from a string
// //
// // but we mainly wanna change style properties in the style sheet
// // we do that by seeing the style sheet and finidng where we have to change it
// // and then set it
// //
// // so like for custom properties we cannot setProperty so we do it in thw way shown below
// //
// // syntax --- elementName.style.setProperty('nameOfThePropertyToBeSet','newValueToBeSet');
// document.documentElement.style.setProperty('--color-primary', 'orangered');
// // we can use setProperty() for ALL properties
// //
// //
// //
// // ATTRIBUTES
// // so when you look at the HTML file, all things written inside an element are ATTRIBUTES
// // so when you open <header></header>, there will be elements inside it
// // and each element will have  - SOURCE, CLASS, ID - ALL OF THESE ARE BASICALLY PROPERTIES
// // AND IN JAVASCRIPT we can select and change these ATTRIBUTES
// // so lets access some properties
// const logo = document.querySelector('.nav__logo');
// console.log(logo.src, logo.alt, logo.className);
// // but if we define a new property on our own in the STYLE sheet
// // javascript does NOT allow you to access it, because it is not a standard property
// // we added a new ATTRIBUTE called designer : Abhishek in the style sheet but when we try to access it, it shows undefined
// //
// // NON STANDARD PROPERTY, hence it doesnt work
// console.log(logo.designer);
// // but if we want to read this property, we can use the method .getAttribute('nameOfAttributeToGet');
// console.log(logo.getAttribute('designer'));
// //
// //
// // the way we are able to read properties, we can also set them
// logo.alt = 'BEST FUCKING SHIT, FUCK YeaH';
// console.log(logo.alt);
// //
// //
// // the opposite of getAttribute() is .setAttribute();
// logo.setAttribute('nayaAttribute', 'OkaY bhosidike');
// //
// //
// // when we are fetching the source, two things happen, when we get source directly then it returns the ABSOLUTE SOURCE
// // and when we want to get the LITERAL source which is written in our HTML code we use .getAttribute
// // the LITERAL one which is written in the code is called the RELATIVE SOURCE
// console.log(logo.src);
// console.log(logo.getAttribute('src'));
// // the same is applicable on LINKS
// const link = document.querySelector('.btn--show-modal');
// console.log(link.href);
// console.log(link.getAttribute('href'));
// //
// //
// // there are special kind of ATTRIBUTES called - DATA ATTRIBUTES
// // DATA ATTRIBUTES
// // these are attributes which MUST start with data
// // these are basically catogerized into a DATASET and we can access them using .dataset.nameAfterData
// console.log(logo.dataset.versionNumber);
// // remember to access the DATASET attribute, we must write the rest of the name in CAMELCASE
// // we use datasets when we have to store some data in the HTML file a LOTTTTTT
// //
// //
// //
// //
// // CLASSES
// // there are multiple methods we can use on CLASSES
// logo.classList.add('c');
// // we can also add multiple classes
// logo.classList.add('f', 'd');
// //
// logo.classList.remove('f');
// logo.classList.toggle('c');
// logo.classList.contains('d'); // not .includes() like used in ARRAYS
// //
// //
// // we cam also set className
// // but WE DONT DO IT because you can set a className for an element ONLY once
// // so what happens is that ALL the classes will get overwritten
// //
// // logo.className = 'pottyMouth';
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//////////////////////////////////   Lecture 188 ///// Implementing Smooth Scrolling in BANKIST APP
// //
// //
// //
// //
// // we are able to get co ordinates of different things located on the page
// // this gets used in scrolling
// // so using the document element and the client element we can use methods to get co ordinates of exactly where they are located
// // some importanat methods are  -
// // .getBoundingClientReact()
// // window.pageXOffset
// // window.pageYOffset
// // document.documentElement.clientHeight
// // document.documentElement.clientWidth
// // understand what all these return, they can help you navigate ina really cool way
// //
// //
// const btnScrollTo = document.querySelector('.btn--scroll-to');
// const section1 = document.querySelector('#section--1');

// btnScrollTo.addEventListener('click', function (e) {
//   const s1Coords = section1.getBoundingClientRect();
//   //console.log(e.target.getBoundingClientRect());
//   const btnCoords = e.target.getBoundingClientRect();
//   console.log(s1Coords);
//   console.log(btnCoords);
//   console.log(
//     'x/y positions are gandu',
//     window.pageXOffset,
//     window.pageYOffset
//   );
//   console.log(
//     'document height and width ',
//     document.documentElement.clientHeight,
//     document.documentElement.clientWidth
//     // please remember that client height and with EXCLUDE the scroll BOX
//     // the client height and width is THAT ONLY which is available for the content on the webpage
//     // and scroll box in not included in the website CONTENT
//   );
//   //
//   // SCROLLING
//   // function syntax && its a GLOBAL function
//   // --- .scrollTo(leftPosition,topPosition)
//   // we can also pass an OBJECT into this function for better working
//   // syntax for OBJECT PASSING -
//   // .scrollTo({left:       , top:    , behaviour: 'smooth' }})
//   // window.scrollTo(
//   //   s1Coords.left + window.pageXOffset,
//   //   s1Coords.top + window.pageYOffset
//   // );

//   // window.scrollTo({
//   //   left: s1Coords.left + window.pageXOffset,
//   //   top: s1Coords.top + window.pageYOffset,
//   //   behavior: 'smooth',
//   // });
//   //
//   //
//   //modern way of doing shit
//   // funtion syntax --
//   // .scrollIntoView({})
//   // elementToWhichScrollMustHappen.scrollIntoView({behvious:'smooth'})
//   section1.scrollIntoView({ behavior: 'smooth' });
// });
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//////////////////////////////////   Lecture 189 - TYPES OF EVENTS AND EVENT LISTENERS
//
//
//
//
// an event is basically a signal that is generated by a certain DOM NODE
// and a signal basically means that something has happened like  a click somewher
// or the mouse moving, the user triggering the full screen mode.. anything can be a signal which means its an event
// and we know we can listen for these events using EVENTLISTENERS
// ANYTHING IMPORTANT THAT HAPPENS ON OUR PAGE, GENERATES AN EVENT
// it is pimp to understand that it is on us to handle the event BUT IRRESPECTIVE OF THE HANDLING THE EVENT WILL STILL BE GENERATED
//
// there are various types of events
//
// 1 - MOUSE ENTER EVENT
// this is a lot like the hover in CSS, so if the mouse enters an element, it will trigger a signal

// const h1 = document.querySelector('h1');
// h1.addEventListener('mouseenter', function (e) {
//   alert('from ADDEVENTLISTENER: gandu kaam kar raha hai, MOUSE ENTER from H1');
// });

// // so we can also attach event listeners on elements using the ON-EVENT PROPERTY

// h1.onmouseenter = function (e) {
//   alert('from ONMOUSEENTER: dimag ka BHOSADA kar dete hai');
// };

//
// so using these methods to listen to events, is a little old school
// it was the old way to listen to events, in todays time, we almost always use ADD EVENT LISTENER
//
//
// there are 2 reasons why ADDeventLISTENER is better -
// a- because ADDeventLISTENER allows us to attach multiple event listeners to the same event
//    so in the above shizz, we can use h1 DOM element and write multiple listeners BUT BUT BUT BUT BUT if we do
//    the same for the method approad, then the second function would just overwrite the first function for that event listerner
//
// b- with EVENT HANDLERS, we can actually remove the differnet handlers if it is not being used
//
//
//
// ther is a way to remove EVENT HANDLERS so they they function ONLY ONCE
//const hh1 = document.querySelector('h1');

// const testing1 = function (e) {
//   alert('from remoev wala method: test kar raha hu KAAM CHOR BEN CHOR');
//   //h1.removeEventListener('mouseenter', testing1);
// };
//h1.addEventListener('mouseenter', testing1);
//
// the removing an an event listener does not need to be in that particular function
// we can use a timer and place it in that also
// so if event isnt trigger in certain time then it will be removed

//setTimeout(() => hh1.removeEventListener('mouseenter', testing1), 5000);
//
//
// another way to handle an event is using the HTML ATTRIBUTE
// but we SHOULD NOT use this
// explained only for curiosity
// <h1 onclick="alert('HTML RASTA MC BC')">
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
//////////////////////////////////   Lecture 190 - EVENT PROPAGATION - BUBLING AND CAPTURING
//
//
//
// there are two main things about EVENTS
// a - bubling and capturing
//
// renmember tha shit about the banyan tree and its vastness
// understand what is a NODE LIST and revise
// now try to strucutre all the pillar and columns
//
//
// an example of a DOM TREE -
// Docuement => ELEMENT <html> => ELEMENT <body> => ELEMENT <section> => ELEMENT <paragraph> => ELEMENT <a>
//
//
// when click happens on the ANCHOR element, the click event is NOT GENERATED BY THE ARCHOR ELEMENT
// /INFACT the event is generated by the ROOT at the DOCUMENT
// hence
// CAPUTRING PHASE BEGINS
//
// in this phase, the event travels DOWN THE DOM TREE from the root to the TARGET element
// and as it passes through the tree, it will pass through each parent element of the TARGET element
//
//
// once the event reaches the target element TARGET PHASE where events can be handled right  at  the target
// TARGET PHASE
// this is like our Standard event listener
// in this phase the event is handled by the target using an event handler like .addEventListener
//
// after reaching the target the event then travels all the way up to the DOCUMENT ROOT again
// this is called THE BUBBLING PHASE
// the event BUBBLES up to the DOCUMENT ROOT
// and just as the CAPTURING phase, the event travels up each parent of the target all the way up till it reaches the DOCUMENT ROOT
//
// it is PIMP to know that the event travels up the DOM TREE only via PARENTS and NOT SIBLINGS
//
//
// the main reason WHY IS IT IMPORTANT TO KNOW this
// as the event travels up and down the tree, its almost like each of the
// it appears like the event ALSO happened in EACH of the PARENT ELEMENTS
//
// so in our example, if you look closely, we can also attach an EVENT LISTENER on the SECTION ELEMENT
// and then on clicking the decided button,
// example
// .querySelector('a').addEventListener('click',()=>{alert('click kiya Gandu \m/)}
// as you can see this event listener is called on the HREF Tag
// but we can attach another event listener to ANY of the parents, and hece we would get two outputs of ALERT
//
// . querySelector('section').addEventListener('click',()=>{alert('click kiya Gandu \m/)}
//
// and this helps us to develep some really complex problem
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
//////////////////////////////////   Lecture 191 - EVENT PROPAGATION IN PRACTISE
// //
// //
// //
// // in this section, we will give al navigation links event handlers
// // and when we click on them the elements and the PARENT elements will be assigned a RANDOM COLOR
// // whe you see it happen it will make more sense, so test the code bhosidike
// //
// //
// // lets start by creating the random color
// // rgb(255,255,255)
// const randomInt = (min, max) =>
//   Math.floor(Math.random() * (max - min + 1) + min);
// // const test11 = randomInt(25, 0);
// // console.log(test11);

// const randomColor = () =>
//   `rgb(${randomInt(0, 255)},${randomInt(0, 255)},${randomInt(0, 255)})`;
// console.log(randomColor());
// //
// // now to ADD EVENT LISTENERS TOO to the elements
// // when we use the THIS keyword in ADDEVENTLISTERNER
// // the THIS keyword always points to the element the ADDEVENTLISTENER is called on
// // so understand this in 3 phases,
// // sabse chota bacha is features wala element
// // uska baap is navigation links
// // uska baap is the full navigation bar
// // so if you click sabse chota bacha, then all parents are listening too
// // but if you click a parent like all navigation links, then bacha ka eventlistener is NOT ACTIVATED
// //
// // e.target is a way to the find out where the EVENT TAKES PLACE
// // e.currentTarget is a way to find out WHERE was this event ATTACHED - to which ELEMENT
// //
// // also notice that the THIS keyword also points to the same ELEMENT as the currentTarget
// //
// // we can ALSO STOP the EVENT PROPAGATION
// // the way to do this is e.stopPropogation()
// // in this case, the target event stops the propagation from TRAVELLING UP
// // GENERALLY YOU SHOULD NOT NOT NOT STOP EVENT PROPAGATION
// // IT IS BAD BAD BAD PRACTISE
// //
// // PIMP PIMP PIMP PIMP PIMP PIMP PIMP PIMP PIMP
// // PIMP PIMP PIMP PIMP PIMP PIMP PIMP PIMP PIMP
// // PIMP PIMP PIMP PIMP PIMP PIMP PIMP PIMP PIMP
// // PIMP PIMP PIMP PIMP PIMP PIMP PIMP PIMP PIMP
// // PIMP PIMP PIMP PIMP PIMP PIMP PIMP PIMP PIMP
// //
// // ADDEVENTLISTNER - is always listening for events which it is assigned
// // BUT they also KEEP listening for any BUBLING UP events from the CHILD elements
// //
// // ADDEVENTLISTENER - the default way this works is that it pays attension to the EVENT only in BUBLING PHASE
// // but what about the CAPTURING phase
// // it is generally not important to us
// // BUT we can make ADDEVENTLISTENER be listening to events even in the CAPTURING PHASE by using the THIRD PARAMETER of it
// // ADDEVENTLISTNER -
// // syntax
// // element.addEventListener('click', function(){}, true)
// // the last TRUE in the above statement makes ADDEVENTLISTENER basically also LISTEN for events in the CAPTURING PHASE
// // the default is FALSE so we can write false or not write anything at all, both mean the same shizz

// document.querySelector(`.nav__link`).addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log('CHAL RAHA HAI LISTENER BENCHOD1', e.target, e.currentTarget);
//   console.log(e.currentTarget === this);
//   //e.stopPropagation();
// });

// document.querySelector(`.nav__links`).addEventListener('click', function (e) {
//   this.style.backgroundColor = randomColor();
//   console.log(
//     'CHAL RAHA HAI LISTENER BENCHOD2 - CONTAINER BSDK',
//     e.target,
//     e.currentTarget
//   );
//   console.log(e.currentTarget === this);
// });

// document.querySelector(`.nav`).addEventListener(
//   'click',
//   function (e) {
//     this.style.backgroundColor = randomColor();
//     console.log(
//       'CHAL RAHA HAI LISTENER BENCHOD3 - FULL NAV BAR',
//       e.target,
//       e.currentTarget
//     );
//     console.log(e.currentTarget === this);
//   },
//   false
// );
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//////////////////////////////////   Lecture 192 - EVENT BUBLING for IMPLEMENTING PAGE NAVIGATION
// //
// //
// //
// //
// // so in IMPORTANT thing about event delegation is that we can use it to handle events for elements which may not exist
// // like when we load a new webpage, some buttons may be appearing dynamically
// // hence since those elements dont exist, we cannot assign ADDEVENTLISTENER to them
// // samjha gandu? thats why EVENT DELEGATION using the concept of BUBLING from child all the way up to parents
// //
// //
// //
// // so you can see, that we got the nodelist using query selector first
// // then on the nodelist we called for each, so it went to each of its loops and attached the EVENT LISTENER
// // but you can see there are 3 iterations hence its easy
// // but imagine if there were 100 iterations, they we would attach 1000 ADDEVENTLISTNERS
// // which is stupid
// // hence we use EVENT BUBLING TO DO THINGS LIKE THIS LIKE A SMARTASS
// //
// // got it BC?
// //
// //
// //
// //
// // so EVENT DELEGATION has two basic steps
// //
// // first step
// // first we add the ADDEVENTLISTNER to a COMMON parent element of all the elements we are interested in
// //
// // second step
// // determine which element ORIGINATED the event
// // so that we can then work with that element where it was created
// //
// // so when you trigger an event in one of the children then it will bubble up and yyou can catch it
// // but you will need to know which child started it
// // and you will have to form a matching strategy to identify how to handle the event
// //
// //
// //
// document.querySelector('.nav__links').addEventListener('click', function (e) {
//   e.preventDefault();
//   console.log(e.target);
//   //
//   // MATCHING STRATEGY
//   if (e.target.classList.contains('nav__link')) {
//     console.log('potty');
//     const id = e.target.getAttribute('href');
//     document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
//     console.log(id);
//   }
// });
// //
// // document.querySelectorAll('.nav__link').forEach(function (el) {
// //   el.addEventListener('click', function (e) {
// //     e.preventDefault();
// //     console.log('LINK HO GAYA CHOMU');
// //     const id = this.getAttribute('href');
// //     console.log(id);
// //     document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
// //   });
// // });
// // this is a smart scrolling technique !
// // what they do is, the give each ELEMENT an ID
// // and then you can just tell the page to go that ID
// //
// //
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//////////////////////////////////   Lecture 193 - DOM TRAVERSING
//
//
//
//
// dom traversing is like walking  the DOM
// basically you can select an ELEMENT BASED ON ANOTHER ELEMENT
// this is PIMP
// cause sometimes we have to select an element RELATIVE to another element
// for example, a DIRECT CHILD or a DIRECT PARENT element
//
//
// sometimes we dont know the DOM TREE at the start of RUB TIME
// hence DOM TRAVERSING is pimp
// and you can read notes about it bsdk
//
// we start with selecting the header and exploring all elements realted to it

// const h1 = document.querySelector('h1');

// going downwards - CHILD REALTED METHODS
//console.log(h1.querySelectorAll('.highlight'));
// so queryselector selects all the elements which have the HIGHLIGHT CLASS
// This way QUERYSELECTORALL will go down as ddep as it needs to FIND ITS CHILD
// so it doesnt matter how deep the ELEMENT is
// console.log(h1.childNodes);
// so we already know nodes can be anything - TEXT, COMMENTS , ELEMENTS,
// .childNodes - gives us a list of all the nodes below the selected ELEMENT
// console.log(h1.children);
// .children - ONLY gives us all the HTML elements present
// rememeber this is a LIVE list
// so it will keep updating itself when you delete or remove elements
// ALWAYS remember that this works ONLY for its DIRECT CIHLDREN
//
// console.log(h1.firstElementChild);
//h1.firstElementChild();
//console.log(h1.firstElementChild());
// h1.firstElementChild.style.color = 'red';
// so this selects the first child element
// in this method, we can set a parameter for our CSS file,
//  so here are SETTING the text color using .style and . color
// samjha chutiye
// h1.lastElementChild.style.color = 'blue';
// same concept as before, but color coded is BLUE
//
//
// going upwards -  PARENT REALTED NODES
//
//
// console.log(h1.parentNode);
// same like above, here they RETURN the entire NODE list
// this is the same as childNode
// check and see what this returns asswipe
// please understand on this, the thing returned is a NODE
// console.log(h1.parentElement);
// same as childElement and it RETURNS
// please understand even this returns a NODE
// but in real life, we do NEED a PARENT ELEMENT that  is NOTT NOT NOT a DIRECT PARENT
// in other words we will need to FIND a PARENT ELEMENT no matter how far it is in the DOM TREE
// for this we have the CLOSEST method
//
//
//
// CLOSEST METHOD
// so imagine, that we have MULTIPLE ELEMENTS with the CLASS of HEADER
// and we wanted to find the ELEMENT that was a PARENT element of H1
// so its like finding lots of parents with the class HEADER but benchod you want to find ki H1 ka baap kon hai
// got it
//
//
// .closest('nameOfElementClosestToParent')
// so the closest method-- RECEIVES A QUERY STRING just like QUERYSELECTOR and QUERYSELECTORALL (querySelector('nameOfElement')) & (querySelectorAll(''nameOfElement''))
// so think of it this way, that through using the CLOSEST method you are able to select an ELEMENT and then you can do TASKS on the element like change its backgroundColor/ change STYLE/ ADDorCHANGE background image
// see gandu for an example below -
// h1.closest('.header').style.background = 'blue';
// now pay attension
// the right side of the equal to, DOES not necessarily have to be a color, it can be a CSS VARIABLE
// waht is a CSS VARIABLE - it is like a definition of a color or a gradient or a shade or something stuff like that, which has its OWN syntax of writing shit
// CSS variables are also known as CUSTOM PROPERTIES
// the way to write a CSS VARIABLE
// 'var(--nameOfColor)'
// example - 'var(--primary-color)' (no space between var and bracket for name of color)
// what is written inside the brackets is basically the name given by us only when writing the CSS code
//
// given below is example of using gradient
// h1.closest('.header').style.background = 'var(--gradient-secondary)';
// // so using closest, we are calling the element that is closest to it
// // so if we call closest on from H1 on H1 itself, it will RETURN itself
// h1.closest('h1').style.background = 'green';
// so look at this VERY CLOSELY
// using closest, if we want to find class we use .
// if we want to find element we dont use .
// new shit to learn bitch
//
// so closest is the opposite of QUERY SELCTOR
// becasue query selector finds children no matter how deep in the DOM TREE
// and CLOSEST finds parents and also no matter HOW FAR UP IN THE DOM TREE
//
//
//
//
// GOING SIDEWAYS - TO FIND BROTHERS AND SISTERS OR CALLED SIBLINGS
// SO IN JAVASCRIPT WE CAN ONLY ACCESS THE IMMEDIATE SIBLINGS, WHICH BASICALLY MEANS THE PREVIOUS AND THE NEXT ONE
// it just doesnt allow you to search more
// console.log(h1.previousElementSibling);
// console.log(h1.nextElementSibling);
//
// please understand why H1's previous element sibling is NULL
// and also why H1's nextElementSibling is h4
// go the the elements section of inspecting a page, and have a detailed look and open the header__title ka class and see how h1 is first baby, h4 is second baby, hence we navigate the DOM TREE accordingly
//
// please understand that these methods return ELEMENTs, but we can also use methods to return NODES
// NODE returning wala methods are given below
//
// console.log(h1.previousSibling);
// console.log(h1.nextSibling);
// most of the time we are going to work with elements
// but again really understand why the previous and the next sibling is text
//
// there are also methods to GET ALL THE SIBLINGS
// given below chomu
//
// the way to get all the siblings, is first go up the parent and then ask for all the childrent
// and you can club that shit together
// so check out how to get all the siblings
// console.log(h1.parentElement.children);
// keep in mind that the element of which you are trying to get all the siblings will definately include itself
// understand that using these we get an HTML list
// which is not an array BUT its is ITERABLE
// and we know we can loop over ITERABLES
// so you can use spread operator to put all of it IN an array and then loop over the arrays using different ARRAY methods like forEAch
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
//////////////////////////////////   Lecture 194 - Building a Tabbed Componenet
// //
// //
// //
// //
// //
// //
// //
// // building a tab componenet
// // selecting all the required elements
// const tabs = document.querySelectorAll('.operations__tab');
// const tabsContainer = document.querySelector('.operations__tab-container');
// const tabsContent = document.querySelectorAll('.operations__content');
// //
// // now we do the functionality by adding event handlers to the buttons
// // mkl bkl
// //
// // this is gaandu way of doing things cause, in this if there were more tabs, the call back function would be called that many more times and its wasting computer resources
// tabs.forEach(t =>
//   t.addEventListener('click', () => console.log('potty TAB clicker bhosidike'))
// );
// //
// // this is the better way to do shizz
// // we will be smart and USE EVENT DELEGATION
// // remember the DOM, and how you use MOTHER FATHER BROTHER SISTER TO FIND ELEMENTS AND NODES
// // remember html list and dom tree
// //
// // to use EVENT DELEGATION, we have to attach the event handler onto the PARENT of ALL the elements we are interested in
// // toh socho tabs componenet ka baap kon - tabs container
// //
// // here on the button there is a span element which is baby of the operations button element
// // so a way to fix this, we call the method - CLOSEST
// // this method searches up the DOM tree to find the parent with the name operations tab
// // and if the closest parents tab of operations tab is the element itself then it will return that element
// tabsContainer.addEventListener('click', function (e) {
//   const clicked = e.target.closest('.operations__tab');
//   // console.log(clicked);

//   // guard clause, this says if clicked doesnt exist, then exit this function immediately
//   if (!clicked) return;

//   // removing active class from TABS
//   tabs.forEach(t => t.classList.remove('operations__tab--active'));
//   // removing active class from tabs CONTENT
//   tabsContent.forEach(c => c.classList.remove('operations__content--active'));

//   // active tab
//   clicked.classList.add('operations__tab--active');

//   // activate tabbed content
//   // console.log(clicked.dataset.tab);
//   document
//     .querySelector(`.operations__content--${clicked.dataset.tab}`)
//     .classList.add('operations__content--active');
// });
// //
// //
// //
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//////////////////////////////////   Lecture 195 - passing arguments to EVENT HANDLERS
//
//
//
//
//
// Menu Fade Animation
// so when we make the mouse hover over a tabbed componenet, we can add an event listener to do shit
// but the way a move enters an element it also leaves an element
// so they always work in a combo
// mouseEnter - does not let the event bubble
// mouseover - LETS the event bubble
// mouseEnter is combo with mouseLeave
// mouseover is combo with mouseout
// samjha bsdk
//

// const nav = document.querySelector('.nav');
// const hoverHandler = function (e) {
//   if (e.target.classList.contains('nav__link')) {
//     const link = e.target;
//     // console.log(link);
//     // console.log('tatty too tatty three tatty youuuu');
//     const siblings = link.closest('.nav').querySelectorAll('.nav__link');
//     const logo = link.closest('.nav').querySelector('img');
//     siblings.forEach(el => {
//       if (el !== link) {
//         el.style.opacity = this;
//       }
//     });
//     logo.style.opacity = this;
//   }
// };
// nav.addEventListener('mouseover', hoverHandler.bind(0.5));
// nav.addEventListener('mouseout', hoverHandler.bind(1));
//
//
// the handler function can only take one arguement
// we use bind method here because what it does is, it RETURNS a new function
// the arguement we pass into the bind function is put into the function as the arguement and can be referenced by THIS keyword
//
//
//
//
//////////////////////////////////   FINISH ////
//
//
//
//
//////////////////////////////////   Lecture 196 Sticky Navigation - Implementing - The scroll event
//
//
//
//
// this is kinda pimp
// cause you wanna do this in your shizz
// the navigation sticks and also becomes like transparent
// this is called sticky navigation
// the way we do it, we add the CLASS sticky to the NAV element
// so if you go in the CSS you can see what sticky navigation does
// it changes position to fixed and also changes the background color
//
// there is a ADDEVENTLISTNER like click/mouseenter/mouseover called SCROLL
// this scroll is called on window and it is TRIGGERED every time someone scrolls
// the scroll event is AVAILABLE on WINDOW
// syntax window.AddEventListener('scroll', function(e){})
// lets test this gaandu
//
// actual code that works
//
// const initialCoords = section1.getBoundingClientRect();
// //console.log(initialCoords);
// window.addEventListener('scroll', function () {
//   if (window.scrollY > initialCoords.top) {
//     nav.classList.add('sticky');
//     nav.style.opacity = 0.5;
//   } else {
//     nav.classList.remove('sticky');
//     nav.style.opacity = 1;
//   }
//   //console.log(window.scrollY);
//   //console.log('kaam karo beti chod');
// });
//
// but benchod as you can see the scroll event is FIRED up sooo many times even on the samllest bull shit
// so your website performance becomes a bitch on an old smart phone
// so we got to pimp this shit up in the next class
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
//////////////////////////////////   Lecture 197 - the correct way to do shit - STICKY NAVIGATION
//
//
//
//
// /// this new technique uses - THE INTERACTION OBSERVER API
// what is this shizz and why is it helpful bata na bsdk
// well this API allows our code to basically observe changes to the way a certain TARGET ELEMENT intersects ANOTHER ELEMENT
// OR the way it intersects the VIEWPORT
// so now study bandchod
//
// to use the INTERSECTION OBSERVER API we need to create a new INTERSECTION OBSERVER
// syntax - new IntersectionObserver(callBackFunction(){} , OBJECTofOptions)
// we can store this in a variable too
// samjha
// const tutu = new IntersectionObserver();
// now that we have an INTERSECTION OBSERVER we can call a METHOD called OBSERVE on it !! to watch a PARTICULAR ELEMENT
// const observer = new IntersectionObserver();
// observer.observe(section1);
// so lets call the callback function and OBJECT of Options
//
//
// const observerOptions = {};
// const obsCallBack = function () {};
//
// now when we are making the OBJECT -
// it must have 3 things defined in the object, 1 ROOT 2 THRESHOLD 3 ROOT MARGIN
// root means like some reference with which our target element will intersect
// if you set root to null it means the reference is the ENTIRE VIEW PORT
// and threshold is what percentage of the element must intersect (with the root element) and THEN the CALLBACK function is called
// we can have an array of thresholds here
// so REMEMBER the callback function is triggered everytime our root is intersecting with our target event
// like while root is null,
// then the target element ENTERING the view PORT and LEAVING the VIEWPORT
// so its triggered twice
// ROOT MARGIN
// this is the margin before our TARGET ELEMENT before the threshold intersects
// root margin is always written in pixels and the unit needs to be specified
// but we shuold alwyas get this dynamically as we will always make a RESPONSIVE sight
// and size of elements keeps changing
// samjha chomu
//
// now the call back function
// we have to PASS 2 PARAMETERS into the callBack function
// first parameter is entries & and second is the observer itself
// what do these mean gandu
// entries is an ARRAY of THRESHOLD ENTRIES that was set in the Object of OPTIONS
// so now on entries, we can call forEach method to loop over it and see what it gives us with console log
// but when you look yuo will see an entry when then intersectionRatio is what you set in the Object Options
// got it bhosadchod
// and
// fuck off
//
// so now to implement this in our code, we want the header(NAVIGATION BAR) to become sticky as soon as it outside the VIEWPORT
// our target element becomes HEADER
// the callback function we can use all the bull shit we did above to make the header sticky
// also reverse, as soon as it is entering the view port we will need to undo the sticky ness
// now we know css has a class called sticky
// so we have to add and remove it
//
// //
// const observerOptions = {
//   root: null,
//   threshold: [0, 0.2],
// };
// const obsCallBack = function (entries, observer) {
//   entries.forEach(function (entry) {
//     console.log(entry);
//   });
// };
// const observer = new IntersectionObserver(obsCallBack, observerOptions);
// observer.observe(section1);
// //
//
//
//
// const navSticky = function (entries) {
//   const [entry] = entries;
//   if (entry.intersectionRatio === 0 && !entry.isIntersecting) {
//     nav.classList.add('sticky');
//     console.log(entry);
//     console.log('adding sticky class and false intersection and 0 ratio');
//   } else if (entry.intersectionRatio !== 0 && entry.isIntersecting) {
//     nav.classList.remove('sticky');
//     console.log('REMOVING sticky class and true intersection and NOT 0 ratio');
//     console.log(entry);
//   }
// };
// const navHeight = nav.getBoundingClientRect().height;
// console.log(navHeight);
// const headerObserver = new IntersectionObserver(navSticky, {
//   root: null,
//   threshold: 0,
//   rootMargin: `-${navHeight}px`,
// });
// headerObserver.observe(header);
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
//
//////////////////////////////////   Lecture 198 - INTERSECTION OBSERVER API EXAMPLE
//
//
//
// in this we will REVEAL elements on scroll not the images
// the sections slide in whenever they are approaching
//
// a new thing to learn is that,
// after we are done observing , we can ask the intersection to stop obersving
// its called UNOBSERVE
// syntax - observerName.unobserve(targetElement);
//
//
//
//
// const elementRevealFunction = function (entries, observer) {
//   const [entry] = entries;
//   if (!entry.isIntersecting) return;
//   // console.log(entry);
//   //console.log(entry.target);
//   entry.target.classList.remove('section--hidden');
//   observer.unobserve(entry.target);
//   // console.log(entry);
// };

// const sectionOberserver = new IntersectionObserver(elementRevealFunction, {
//   root: null,
//   threshold: 0.15,
//   // rootMargin: '10px',
// });
// const sectionsAll = document.querySelectorAll('.section');
// //console.log(sectionsAll);
// sectionsAll.forEach(function (section) {
//   section.classList.add('section--hidden');
//   sectionOberserver.observe(section);
//   //console.log(sectionsAll);
// });
// //console.log(sectionsAll);
// //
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
//////////////////////////////////   Lecture 199 - Example of observer - LAZY LOADING IMAGES
//
//
// so when making a website, it is important to keep note of PERFORMANCE
// the things heaviest on the website are images, and hence it this part is PIMP
// for PAGE LOADING
// so it is IMPORATNT that images are OPTIMISED on any page
//
// to solve this problem we use a STRATEGY called LAZY LOADING
//
// we have a class called lazy-img in CSS
// what this does is it blurs the image, and in the HTML, we have 2 images, one is source, and we can specify another DATA - method called data-src (you can name SRC as ANDYBANDYCANDY also) with the ACTUAL IMAGE
// so DATA property on can be accessed using the method DATASET
// syntax nameOfElement.target.dataset.ANDYBANDYCANDY;
// so the way to lazy load images, is
// 1 ) to remove the lazy-img CLASS from the DOCUMENT
// 2) to replace the SMALL IMAGE with the ACTUAL IMAGE
//
// one more madar chod is there
// so we can select elements using QUERY SELECTOR
// but here we want to select the IMAGES but not ALL the IMAGES like LOGO,Somones FACE,
// so there is a way to select FOR elements - WHICH have 1 PARTICULAR PROPERTY
// syntax - document.querySelectorAll('TypeOfSelection[nameOfClassWhichElementMustContain]');
// got it MCBC?
//
// lez go
//
// //
// // LAZY LAZY LOADING IMAGES
// //
// const imagesLazyLoading = document.querySelectorAll('img[data-src]');
// console.log(imagesLazyLoading);
// const loadingImg = function (entries, observer) {
//   const [entry] = entries;
//   if (entry.isIntersecting) {
//     // changing the src to Data-SRC
//     entry.target.src = entry.target.dataset.src;
//     //
//     // removing the LAZY IMG class
//     // so javascript does this and changes the images and looks behind the scenes
//     // it then calls an EVENT called LOAD
//     // this is like any other event so we can listen for it
//     // syntax - element.addEventListener('load',function(){})
//     //
//     entry.target.addEventListener('load', function () {
//       entry.target.classList.remove('lazy-img');
//       console.log(entry.target);
//     });
//     // now since our work is done, we can stop OBSERVING the TARGET
//     // the way to do this is - observer is passed into the function, so usko bula ke, unobserve karane ka
//     // but we have to specify the target we want to stop observing
//     //
//     observer.unobserve(entry.target);
//   }
// };
// const imgObserver = new IntersectionObserver(loadingImg, {
//   root: null,
//   threshold: 0,
//   rootMargin: '-200px'
// // we add this root margin, because when the user is approaching the image, the loading of the image should already start
// // and as we know, root margin is like this buffer to trigger the call back function when the intersection happens with the margin
// });
// imagesLazyLoading.forEach(img => imgObserver.observe(img));
// //
// //
//
//
//////////////////////////////////   FINISH ////
//
//
//
//
//
//////////////////////////////////   Lecture 200 - Building a slider componenet
// //
// //
// // so in this slider thing , what happens is that all the slide elements are currently stacked one on top of another
// // and we need to keep them side by side
// // and then it covered with a CSS property called overflow which hides the side bull shit
// // another CSS property called Xtranslate makes the element move along the X axis
// // so basically when event is triggered with button or dots we want to Xtranslate the element  in such a way that the one clicked is present in the display
// //
// const slides = document.querySelectorAll('.slide');
// // see slider in smalelr size
// // we reduce the scale using transform property of style
// // and to see all the images, we change the overflow property to visible
// const slider = document.querySelector('.slider');
// // slider.style.transform = 'scale(0.3)';
// // slider.style.overflow = 'visible';
// //
// // we create a LET variable called CURRENT SLIDE cause we will need to update it in our function
// let currentSlide = 0;
// // but when we keep clicking it can keep scrolling left or right based on the currentSlide value
// // so we define a new variable maxSlide - and define it with the number of slides, and we check for it when we trigger the function with addEventListener
// const maxSlides = slides.length;

// // selecting buttons
// const sliderButtonRight = document.querySelector('.slider__btn--right');
// const sliderButtonLeft = document.querySelector('.slider__btn--left');
// const slideFunctionality = function (
//   slide
//   // here we pass in slide - basically the number of the slide we want to go to
// ) {
//   slides.forEach(
//     (s, i) =>
//       (s.style.transform = `translateX(${
//         100 * (i - slide)
//         // here we change from i - to slide=== which is basically the number of the slide we are indicating
//       }%)`)
//     // now that we have this function, to replace the one, we need to call the FUNCTION with the SLIDE value set at 0
//     // so when our application starts up, the function will be called and it will set it to the first slide
//   );
// };
// slideFunctionality(0);
// // now here we want the slides to be at the following  - 0%, 100%, 200%, 300%
// // so we can achieve this that each slide should be set one by one, so the index number from forEach becomes usefull
// // first one will be at 0, second at 100,
// // wayto do it is - multiply index * 100%

// // going to next slide callback function
// const nextSlide = function () {
//   if (currentSlide === maxSlides - 1) {
//     currentSlide = 0;
//   } else {
//     currentSlide++;
//   }
//   slideFunctionality(currentSlide);
//   activateDots(currentSlide);
// };
// const previousSlide = function () {
//   if (currentSlide === 0) {
//     currentSlide = maxSlides - 1;
//   } else {
//     currentSlide--;
//   }
//   slideFunctionality(currentSlide);
//   activateDots(currentSlide);
// };
// sliderButtonRight.addEventListener('click', nextSlide);
// sliderButtonLeft.addEventListener('click', previousSlide);

// // // so now we write logic to stack slides side by side
// // slides.forEach((s, i) => (s.style.transform = `translateX(${100 * (i-currentSlide)}%)`));
// // console.log(slides);
// //
//
//////////////////////////////////   Lecture 201 - Builder slider part 2
// //
// //
// // so we want the slider to work even if keyword keys are pressed, so we need addEventListener on document for keyboard event , this is how
// // syntax- document.addEventListener('keydown', function(e){ console.log(e); }})
// //
// document.addEventListener('keydown', function (e) {
//   if (e.key === 'ArrowRight') {
//     nextSlide();
//   } else if (e.key === 'ArrowLeft') {
//     previousSlide();
//   }
// });
// //
// //
// // now in the slider section, we need to create HTML elements called DOTS
// // in the HTML there is alreay a division called DOTS which is perpetually empty container
// // so we got to puut all the shit in it ourselves
// //
// // then place them in the dots container
// // and then addEventListener to dots to ensure that on clicking the dot it is taken the appropriate dot
// // so when we see the HTML we want to create, we see we have a CLASS called DOTS__DOT
// // but more importantly we have a DATA attribute called DATA-SLIDE
// // and here we get to know which slide is being clicked
// //
// const dotsContainer = document.querySelector('.dots');
// const creaeDots = function () {
//   slides.forEach(function (_, i) {
//     dotsContainer.insertAdjacentHTML(
//       'beforeend',
//       `<button class="dots__dot dots__dot--active" data-slide="${i}"></button>`
//     );
//   });
// };
// creaeDots();
// //
// //
// const activateDots = function (slide) {
//   console.log(slide);
//   document.querySelectorAll('.dots__dot').forEach(function (dot) {
//     dot.classList.remove('dots__dot--active');
//   });
//   document
//     .querySelector(`.dots__dot[data-slide="${slide}"]`)
//     .classList.add('dots__dot--active');
// };
// activateDots(0);

// dotsContainer.addEventListener('click', function (e) {
//   console.log(e);
//   if (e.target.classList.contains('dots__dot')) {
//     const { slide } = e.target.dataset;
//     slideFunctionality(slide);
//     activateDots(slide);
//     console.log('dot pe click');
//   } else {
//     console.log('outside dot click');
//   }
// });
// //
// //
// now to refractor the code - we split it up into two things
// a function - which will call ALL the initialization functions
// and one part which will be all the event handlers
// so lets do thizz -
//
// so a PIMP thing is that we made this entire thing dynamically
// so we can have as many slides as we want and this code should work
// hence we were able to work with the images first and then just replace it with our content later
//
//
//
//////////////////////////////////   FINISH ////
//
//
//
//////////////////////////////////   Lecture 202 Lifecycle of DOM EVENTS
// //
// //
// //
// // other stuff and events that happen when a user opens the website all the way till he finishes the website
// //
// // so the first evnet we need to talk about is DOM CONTENT LOADED
// // and this EVENT is triggered by the DOCUMENT as soon as all the HTML elements are COMPLETELY PARSED
// // which MEANS the HTML has been DOWNLOADED and been CONVERTED to the DOM TREE
// // ALSO ALSO ALSO
// // All scripts MUST be DOWNLOADED and EXECUTED before DOM CONTENT LOADED event can HAPPEN
// //
// // and this event - DOM CONTENT LOADED happens on the DOCUMENT so we can listen to it
// // KEEP IN MIND - this event does NOT wait for images and other external sources to load
// //
// // this event is really usefull
// // it can teach us that there are multiple ways of loading scripts into the HTML
// // samjha chomu
// //
// document.addEventListener('DOMContentLoaded', function (e) {
//   console.log(e);
//   console.log('ho gaya na beti chod');
// });
// // so the use of this is that , we can now have certain code which should be executed ONLY after the DOM is ready
// // so should we also wrap our entire code inside thiS?
// // no !
// // gandu
// // because our entire code is INSIDE  a script file,
// // and this script file is added to the HTML document right at the end
// // after the body tag
// // that basically means that our script is anyways loaded only after all the HTML elements have been loaded and executed
// //
// //
// // the next event is the LOAD event
// // the LOAD event is FIRED  by the WINDOW
// // LOAD event is fired up as soon as NOT ONLY when the HTML is parsed BUT ALSO when the images and the EXTERNAL sources like CSS file is PARSED
// // again its an event so we can listen to it
// window.addEventListener('load', function (e) {
//   console.log('load ka lavda function');
//   console.log(e);
// });
// //
// //
// // the third type of event is BEFORE UNLOAD EVENT
// // this event is also fired on the WINDOW
// //
// // this is kinda important, because when the user clicks close tab option
// // you can ask if they are sure and create a pop up
// // which is awesome cause it keeps user on your site for llonger
// // teacher says - this event is created IMMEDIATELY BEFORE a  user is about to leave a page
// // so example, after clicking close button in the browser, so USE THIS EVENT FOT - we can ask the user if they are 100% sure they want to leave the page
// // now in some browsers to make this work, we need to call PREVENT DEFAULT, but it is NOT NEEDED in chrome browser
// //
// // so now when we use this EVENT
// // we need to specify the RETURN VALUE as an EMPTY STRING
// // pata nahi kyu, leekin chutiyo ka chochla hai
// // earlier you could write what you wanted but now you only get GENERIC checking message
// //
// //
// window.addEventListener('beforeunload', function (e) {
//   e.preventDefault();
//   console.log(e);
//   e.returnValue = '';
// });
// //
// //
// //
// //
//////////////////////////////////   FINISH ////
//
//
//
//
//
//////////////////////////////////   Lecture 203 - EFFICIENT SCRIPT LOADING - DEFER & ASYNC
//
//
// so there are a few ways we can load SCRIPT into the HTML
// but we have to find the best efficient way, cause that will determine - PERFORMANCE (loading time/speed) of the site
//
// so up till now we use the regular way of adding script files to the HTML
// like this - <script src ="script.js"></script>
//
// but there are 2 other gandu techniques we can do it
// called ASYNC & DEFER - these are reffered to as ATTRIBUTES
// these 2 attributes determines - THE WAY THE JAVASCRIPT file is fetched which basically means downloaded and then EXECUTED
//
// now in the document we can write the SCRIPT tag either in the HEAD or AT THE END OF THE BODY TAG
//
//
//
// ASYNC
// <script async src ="script.js"></script>
//
//
// DEFER
// <script defer src ="script.js"></script>
//
//
// check video lecture to see flow chart, it explains it best
//
//
//
//////////////////////////////////   FINISH ////
