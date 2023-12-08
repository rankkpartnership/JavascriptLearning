'use strict';
//
//
///////////////////// Lecture 206 - Java Script Theory
//
//
// Object oriented programming is a prgramming paradigm based on the concept of FUNCTIONS
// we use objects to model (descriobe) real world(example - USER ; TO DO LIST) or abstract(example - HTML component or DATA Structure) features
// watch lecture if you want to study concepts
// basics is - 1) abstraction 2) encapsulation 3) Inheritence 4) polymorphism
// polymorphism basically means if parent object has a property, then the child object can write a property with the same name and OVER WRITE it
//
//
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 207 Object Oriented Programming in javascript
//
//
// OOP in JS
// so concept is same like CLASS AND INSTANCES
// BUT IN JAVASCTIPT - each object is like a PROTOTYPE
// and each PROPTOTYPE has a certain set of methods which OBJECTS which fall in that PROTOTYPES category can use
// this gandugiri is called PROPTOYPAL INHERITANCE
// got it behenchod
//
// behaviour(another way of saying methods) is delegated to the linked proptotype object
// in JS objects delegate the method work to the prototype
//
// we can do all these things in JAvascript is 3 ways
// 1) Constructor Funtions
// this is a way to create objects from FUCNTIONS
// this is how built in objects like ARRAY SETS or MAPS are actually implemented
//
// 2) ES6 Classes
// the ES6 release introduced OOP into JAVASCRIPT
// this is like an ABSTRACTION layer over CONSTRUCTOR functions
// ES6 Classes do not BEHAVE the way OOP Classes behave as explained in the previous lecture - the classes and instances and inheritance bullshit
// so this has EASY syntax which allows noobies to use OOP in JS
//
// 3) Object.create
// this is the easiest and most staright forward way of linking an object to a prototype object
// this is not as used as the other 2 above
//
// the 4 pillars of OOP - 1) abstraction 2) encapsulation 3) Inheritence 4) polymorphism
// will always stay VALID even in JS
//
//
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 208 CONSTRUCTOR FUNCTIONS
// THIS IS PIMP
//
//
// we need to create objects programmatically
// we can do that using CONSTRUCTOR FUNCTIONS
// but keep in mind constructor functions are just like any other functions
// the only difference between a normal function and a constructor function is that WE CALL A CONSTRUCTOR FUNCTION WITH THE 'NEW' OPERATOR
// OOP convention states that we begin a Constructor Function Naming with a CAPITAL FIRST LETTER - examsple Gandu
// syntax - const FunctionToCreateObject = function (ONLY functionExpression OR functionDeclaration) ((((((we cannot use arrow function here cause it doenst have its own this keyword))))))
const Insaan = function (firstName, birthYear, percentage) {
  // these things are called INSTANCE PROPERTIES
  // this means that when an object is created using this function, all its instances will get these properties
  console.log(firstName);
  this.firstName = firstName;
  console.log(birthYear);
  // console.log(this);
  this.birthYear = birthYear;
  console.log(percentage);
  this.percentage = percentage;
  // console.log(this);
};
new Insaan('Abhishek', 1991, [1, 2, 32, 99]);
// so the 'NEW' here calls the function Person but it ALSO DOES A WHOLE LOT MORE
// but it does this shizz behind the scenes
// 1) a NEW EMPTY OBJECT {} is created
// 2) the relevant FUNCTION is called, and in the FUNCTION_CALL the THIS keyword will be set to NEWLY CREATED OBJECT {} ,,,,, this = {}
// 3) NEWLY CREATED OBJECT {} is linked to PROTOTYPE
// 4) NEWLY CREATED OBJECT {} in the begining is ATUOMATICALLY returned by the CONSTRUCTOR FUNCTION ----
// this last point is the KEY POINT
// so when the object is returned!! it DOES NOT NEED TO BE EMPTY
// we can FILL that shit up by doing shit inside the function
// now using THIS KEYWORD - we can now create properties inside our object and STORE DATA inside it
// like this.firstName = firstName;
// now think logically 1 by 1
// so from the function you will get returned an OBJECT whose data you can manipulate and set it however you want
// so when this is returned you need to also store it in a value
const abhishek = new Insaan('Abhishek', 1991, [1, 2, 32, 199]);
//console.log(abhishek);
// so now think you made a function which can produce objects and you can store it
// letz make a few more insaans
const chomu1 = new Insaan('chomu1', 1992, [99999, 2, 32, 99, 23]);
// console.log(chomu1);
const chhomu2 = new Insaan('chomu2', 1993, [55555, 2, 32, 1, 99, 982918]);
console.log(chhomu2);
console.log(abhishek, chomu1, chhomu2);
const chomu3 = new Insaan('chomuchomu3');
console.log(chomu3);
// so in OOP an object created from a class is called an INSTANCE
// we did CREATE an OBJECT from a  CONSTRUCTOR FUNCTION
// CONSTRUCTOR FUNCTIONS SINCE THE BEGINING OF JAVASCRIPT HAVE BEEN USED TO SIMULATE CLASSES (FROM OOP)
// therefore we can still say CHOMU1 is an INSTANCE of INSAAN
//
// there is a SUPER SUPER METHOD called instanceof
// instanceof
// syntax - objectNameToCheck instaceof ConstructorFunctionName
// so we can call it to check if that instance exists or not - this returns a BOOLEAN value
// true or false
console.log(abhishek instanceof Insaan);
const Jay = 'jjjay';
console.log(Jay instanceof Insaan);
console.log(abhishek, chomu1, chhomu2, Jay);
//
//
// so now we understood how to make properties inside object using functions
// but how do we make METHODS inside the function
// it works the same way, the way we added properties, we can also add METHODS
//
//
const Insaan2 = function (naamBSDK, DobSob) {
  this.naamBSDK = naamBSDK;
  this.DobSob = DobSob;
  // YOU SHOULD NEVERRRRRRRRR DO THIS
  // NEVER CREATE A FUNCTION INSIDE OF A CONSTRUCTOR FUNCTION
  // becasue if we need like 1000 instances, then each of these objects would carry around this faltu ka function
  //
  this.calAge = function () {
    // the better way to do this is PROTOTYPAL INHERITANCE
    // aagay ja ke sikhayega chutiya
    console.log(2037 - this.birthYear);
  };
};
const Gandu = new Insaan2('Gaandu101', 1985);
console.log(Gandu);
//
//
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 209 PROTOTYPES -
//
//

//
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 20
//
//
