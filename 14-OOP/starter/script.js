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
// // THIS IS PIMP
// //
// //
// // we need to create objects programmatically
// // we can do that using CONSTRUCTOR FUNCTIONS
// // but keep in mind constructor functions are just like any other functions
// // the only difference between a normal function and a constructor function is that WE CALL A CONSTRUCTOR FUNCTION WITH THE 'NEW' OPERATOR
// // OOP convention states that we begin a Constructor Function Naming with a CAPITAL FIRST LETTER - examsple Gandu
// // syntax - const FunctionToCreateObject = function (ONLY functionExpression OR functionDeclaration) ((((((we cannot use arrow function here cause it doenst have its own this keyword))))))
// const Insaan = function (firstName, birthYear, percentage) {
//   // these things are called INSTANCE PROPERTIES
//   // this means that when an object is created using this function, all its instances will get these properties
//   console.log(firstName);
//   this.firstName = firstName;
//   console.log(birthYear);
//   // console.log(this);
//   this.birthYear = birthYear;
//   console.log(percentage);
//   this.percentage = percentage;
//   // console.log(this);
// };
// new Insaan('Abhishek', 1991, [1, 2, 32, 99]);
// // so the 'NEW' here calls the function Person but it ALSO DOES A WHOLE LOT MORE
// // but it does this shizz behind the scenes
// // 1) a NEW EMPTY OBJECT {} is created
// // 2) the relevant FUNCTION is called, and in the FUNCTION_CALL the THIS keyword will be set to NEWLY CREATED OBJECT {} ,,,,, this = {}
// // 3) NEWLY CREATED OBJECT {} is linked to PROTOTYPE
// // 4) NEWLY CREATED OBJECT {} in the begining is ATUOMATICALLY returned by the CONSTRUCTOR FUNCTION ----
// // this last point is the KEY POINT
// // so when the object is returned!! it DOES NOT NEED TO BE EMPTY
// // we can FILL that shit up by doing shit inside the function
// // now using THIS KEYWORD - we can now create properties inside our object and STORE DATA inside it
// // like this.firstName = firstName;
// // now think logically 1 by 1
// // so from the function you will get returned an OBJECT whose data you can manipulate and set it however you want
// // so when this is returned you need to also store it in a value
// const abhishek = new Insaan('Abhishek', 1991, [1, 2, 32, 199]);
// //console.log(abhishek);
// // so now think you made a function which can produce objects and you can store it
// // letz make a few more insaans
// const chomu1 = new Insaan('chomu1', 1992, [99999, 2, 32, 99, 23]);
// // console.log(chomu1);
// const chhomu2 = new Insaan('chomu2', 1993, [55555, 2, 32, 1, 99, 982918]);
// console.log(chhomu2);
// console.log(abhishek, chomu1, chhomu2);
// const chomu3 = new Insaan('chomuchomu3');
// console.log(chomu3);
// // so in OOP an object created from a class is called an INSTANCE
// // we did CREATE an OBJECT from a  CONSTRUCTOR FUNCTION
// // CONSTRUCTOR FUNCTIONS SINCE THE BEGINING OF JAVASCRIPT HAVE BEEN USED TO SIMULATE CLASSES (FROM OOP)
// // therefore we can still say CHOMU1 is an INSTANCE of INSAAN
// //
// // there is a SUPER SUPER METHOD called instanceof
// // instanceof
// // syntax - objectNameToCheck instaceof ConstructorFunctionName
// // so we can call it to check if that instance exists or not - this returns a BOOLEAN value
// // true or false
// console.log(abhishek instanceof Insaan);
// const Jay = 'jjjay';
// console.log(Jay instanceof Insaan);
// console.log(abhishek, chomu1, chhomu2, Jay);
// //
// //
// // so now we understood how to make properties inside object using functions
// // but how do we make METHODS inside the function
// // it works the same way, the way we added properties, we can also add METHODS
// //
// //
// const Insaan2 = function (naamBSDK, DobSob) {
//   this.naamBSDK = naamBSDK;
//   this.DobSob = DobSob;
//   // YOU SHOULD NEVERRRRRRRRR DO THIS
//   // NEVER CREATE A FUNCTION INSIDE OF A CONSTRUCTOR FUNCTION
//   // becasue if we need like 1000 instances, then each of these objects would carry around this faltu ka function
//   //
//   this.calAge = function () {
//     // the better way to do this is PROTOTYPAL INHERITANCE
//     // aagay ja ke sikhayega chutiya
//     console.log(2037 - this.birthYear);
//   };
// };
// const Gandu = new Insaan2('Gaandu101', 1985);
// console.log(Gandu);
// //
// //
// ///////////////////// lecture finish bsdk
// //
// //
// //
// //
// //
///////////////////// Lecture 209 PROTOTYPES -
// //
// //
// // please understand that each and every function in javascript has a property called PROTOTYPE and that includes CONSTRUCTOR functions
// // so every object created using a CONSTRUCTOR function will inherit all the methods and properties from the PROTOTYPE that was specified in the function
// //
// //
// const Insaan3 = function (firstName, dob) {
//   this.firstName = firstName;
//   this.dob = dob;
// };
// const sastiMasti = new Insaan3('Testing123', 1969);
// const testName2 = new Insaan3('TestName2', 1991);

// console.log(Insaan3.prototype);

// Insaan3.prototype.calcAge = function () {
//   console.log(2037 - this.dob);
// };
// sastiMasti.calcAge();
// console.log(sastiMasti);
// testName2.calcAge();
// //
// // we have a way of checking the prototype of an object using - .__proto__
// // syntax - console.log(sastiMasti.__proto__);
// console.log(sastiMasti.__proto__);
// // the PROTO property of sastiMasti should be the same as the PROTPTYPE property of Insaan3
// console.log(sastiMasti.__proto__ === Insaan3.prototype);
// // PIMP PIMP PIMP
// // understand INSAAN3 ka PROTO property is different from PROTO of SASTIMASTI
// // we can use a method - isPrototypeOf()
// console.log(Insaan3.prototype === sastiMasti.__proto__);
// console.log(Insaan3.prototype === testName2.__proto__);
// console.log(Insaan3.prototype === Insaan3.__proto__);
// // see why the last console.logg comes false, thats the pimp part
// //
// //
// //
// // this is important to see cause, the function we made CALCAGE
// // earlier we considered we should write it in the CONSTRUCTOR function, then what happens was that each object created with the function would have a copy of the function inside it
// // but in the above we can see, to the constructor function INSAAN3 , we created  a METHOD on it
// // so any object created using this CONSTRUCTOR FUNCTION, will inherit all its methods
// // so you can see that SASTI MASTI And TESTNAME2 both can do CALCAGE because of PROTOTYPAL INHERITANCE
// // and remember THIS keyword will always point to the object calling the method
// //
// // we learnt earlier that NEW operator has 4 steps,
// // 1) a NEW EMPTY OBJECT {} is created
// // 2) the relevant FUNCTION is called, and in the FUNCTION_CALL the THIS keyword will be set to NEWLY CREATED OBJECT {} ,,,,, this = {}
// // 3) NEWLY CREATED OBJECT {} is linked to PROTOTYPE
// // 4) NEWLY CREATED OBJECT {} in the begining is ATUOMATICALLY returned by the CONSTRUCTOR FUNCTION ----
// // so you can see step 3? thats where the propotype gets linked to the object and hence it has all those properties
// //
// // so the way we we can create methods on PROTOTYPE so that all objects created by the the respective CONSTRUCTOR FUNCTIon will have access to it
// // the same way we can also create PROPERTIES on the prototype, such that all newly created objects will have access to that property
// Insaan3.prototype.species = 'homo sapiens';
// console.log(sastiMasti);
// console.log(testName2);
// // we can also access these properties
// console.log(sastiMasti.species, testName2.species);
// //
// // there is another thing called OWN PROPERTY
// // so any object created using a CONSTRUCTOR FUNCTION can have properties which are DECLATED DIRECTLY ON THE OBJECT ITSELF and other properties which it gets from PROTOTYPAL INHERITANCE
// // the DIRECTLY DECLRARED PROPERTIES ARE CALLED OWN PROPERTIEs - OWN PORPERTIES
// // there is a way to check it - method - .hasOwnProperty();
// console.log(sastiMasti.hasOwnProperty('firstName'));
// console.log(testName2.hasOwnProperty('species'));
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 210 - PROTOTYPAL INHERITANCE AND THE PROTOTYPE CHAIN
//
//
// console.log(Insaan3.__proto__);
// watch lecture to see diagram and understand concept
// so there is this thing called PROTOTYPE CHAIN
// its like the scope chain, so like in our example if sastiMasti pe we call hasOwnProperty()
// then JS looks at sastiMasti to see if it has the method, if it doenst, then it goes to its daddy  - Insaan3, but if Insaan3 also doesnt have it, it looks even more up to  its GRAND DADDY which is objet.prototype
// and object.prototype has a whole lot of built in methods, and now that JS found it, it can use it on sastiMasti
// it keeps going up to find what its look for
// biggest prototype daddy is - OBJET.PROTOTYPE
// and iska proto if you see, it will show null cause nothing is bigger than this fish
//
//
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 211 Prototypal INHERITANCE on BUILT IN Objects
// //
// //
// const Insaan2 = function (firstName, dobSob) {
//   this.firstName = firstName;
//   this.dobSob = dobSob;
// };
// const gandu = new Insaan2('gaanduLAL101', 1985);
// console.log(gandu);
// Insaan2.prototype.species = 'Homo Sapeins';
// Insaan2.prototype.calcAge = function (dobSob) {
//   console.log(2037 - this.dobSob);
// };
// console.log(gandu.hasOwnProperty('firstName'));
// console.log(gandu.hasOwnProperty('species'));
// console.log(gandu.hasOwnProperty('lastName'));
// gandu.calcAge();
// // so you can CHAIN (like chaining methods in strings and arrays wala stuff) SHIT like we did before
// // to see the difference in the prototype of Insaan and of Gandu
// console.log(gandu.__proto__);
// console.log(gandu.__proto__.__proto__);
// // but we know the TOP (of the cope chain) of the prototype chain is OBJECT
// // and the prototype of object should be NULL
// console.log(gandu.__proto__.__proto__.__proto__);
// // there is another PROPERTY we can use on OBJETS its called CONSTRUCTOR
// // when calling CONSTRUCTOR - we have to use console.dir instead of console.log
// // the constructor property points to the object iteself
// console.dir(gandu.__proto__.constructor);
// console.dir(Insaan2.prototype.constructor);
// // in the above 2 you can see the same result, cause gandu.__proto__ is the same as Insaan2.prototype
// //
// console.dir(gandu.__proto__.__proto__.constructor);
// //console.dir(gandu.__proto__.__proto__.__proto__.constructor); - this will give an error
// //
// //
// // ALL OBJECTS HAVE PROTOTYPES - so functions are also a kind of object,
// // arrays also also kind of objects, so lets see what their prototype is
// const arr = [1, 2, 3, 3, 3, 3, 33, 12, 2, 2, 2, 4, 12];
// console.log(arr.__proto__);
// // THE PROTOTYPE PROPERTY OF THE CONSTRUCTOR IS GOING TO THE PROTOTYPE OF ALL THE OBJECTS CREATED BY THAT CONSTRUCTOR
// console.log(arr.__proto__ === Array.prototype);

// console.log(arr.__proto__.__proto__);
// console.log(arr.__proto__.__proto__.__proto__);
// // so again we know that ARRAY isnt  the TOP, so we can climb further up the Scope Chain and go to the TOP which will be OBJECT and its prototype wil be NULL
// // samjha chutiye
// //
// // now think logically
// // all things are objects - like arrays, maps, functions, all the bull shit
// // all of these objects ka big daddy is OBJECT
// // so we know object categorizes shit into arrays, functions, objects,
// // and then each constructor has its own set of methods
// // but we NOW know that on any object we can create new methods
// // so CONCEPTUALLY array is an object
// // so we can add a method which would then be applicable to all ARRAYS
// //
// // in above example, arr exists, if we want to create a method UNIQUE which returns ONLY unique numbers from the array we can logically do this
// Array.prototype.unique = function () {
//   return [...new Set(this)];
// };
// console.log(arr.unique());
// //
// //
// //
// // moving on
// // so now we know that even DOM has elements, which we can select like H1, header, footer, etc
// // but now we know these are also objects
// // that means it will also have a prototype
// const h1 = document.querySelector('h1');
// console.log(h1.__proto__);
// // you can see H1 tag ka prototype is HTML Element, so this also works like a PROTOTYPE chain
// // HTML Element ka baap, ELEMENT, uska baap NODE, uska baap OBJECT and uska baap NULL
// // so all these things are also objects and hence we can use methods on them
// // they work in the same way, so an HTML ELEMENT is a special type of object which inherits methods from ELEMENT and the chain keeps going up
// //
// //
// // movin on further
// // now see prototype of a function, that is also object
// // hence same logic as above we can also call methods on functions
// console.dir(x => x + 1);
// // keep in mind we used CONSOLE.DIR here
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 212 - Coding Challenege 1
// //
// //
// /*
// 1. Use a constructor function to implement a Car. A car has a make and a speed property. The speed property is the current speed of the car in km/h;
// 2. Implement an 'accelerate' method that will increase the car's speed by 10, and log the new speed to the console;
// 3. Implement a 'brake' method that will decrease the car's speed by 5, and log the new speed to the console;
// 4. Create 2 car objects and experiment with calling 'accelerate' and 'brake' multiple times on each of them.

// DATA CAR 1: 'BMW' going at 120 km/h
// DATA CAR 2: 'Mercedes' going at 95 km/h

// GOOD LUCK 😀
// */

// const CarMaking = function (model, speed, speedUnit) {
//   this.model = model;
//   this.speed = speed;
//   this.speedUnit = speedUnit;
// };

// CarMaking.prototype.accelerate = function () {
//   this.speed = this.speed + 10;
// };
// CarMaking.prototype.brake = function () {
//   this.speed = this.speed - 5;
// };
// const bmw = new CarMaking('BMW', 120, 'kmph');
// const mercedes = new CarMaking('Mercedes', 95, 'kmph');
// console.log(bmw, mercedes);
// bmw.accelerate();
// mercedes.brake();
// console.log(bmw, mercedes);
// bmw.brake();
// mercedes.accelerate();
// mercedes.accelerate();
// console.log(bmw, mercedes);
// //
// //
///////////////////// lecture finish bsdk
//
//
///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//
//
///////////////////// Lecture 213 ES6 Classes
// //
// //
// // so this is new shit, so before we learnt how objects work with constructor functions now with ES6 release
// // they introduced CLASSES into javascript, which is basically abstraction
// // so even when you use classes, behind the scenes classes use constructor functions only and the NEW operator works the same way
// //
// // behend chod, so i said na CLASSES work like constructor FUNCTIONS, yes function
// // so now we know there are 2 things we can do like chomuz
// // make FUNCTION DECLRATAION or FUNCTION EXPRESSION
// // so these ganduz said lets the do the same with cLASSES
// //
// //
// // CLASS EXPRESSION
// // syntax -
// // class NameOfClass {
// //   constructor(
// //     propertyToBeInObjec1,
// //     propertyToBeInObjec2,
// //     propertyToBeInObjec3
// //   ) {
// //     this.propertyToBeInObjec1 = propertyToBeInObjec1;
// //     this.propertyToBeInObjec2 = propertyToBeInObjec2;
// //     this.propertyToBeInObjec3 = propertyToBeInObjec3;
// //   }
// //   // SO THESE METHODS, ARE MADE ON THE PROTOTYPE OF THE CLASS AND NOT ON EACH OBJECT CREATED
// //   // THERE FOLLOWING PROTOTYPAL INHERITANCE
// //   nameOfMethod1(){
// //     console.log('please PUT FUNCTION INSIDE, WHAT YOU WANT THE METHOD TO DO');
// //   }
// //   nameOfMethod2(){
// //     console.log('please PUT FUNCTION INSIDE, WHAT YOU WANT THE METHOD TO DO');
// //   }
// // }
// //
// //
// // CLASS EXPRESSION
// class Insaan1CL {
//   constructor(firstName, dob) {
//     this.firstName = firstName;
//     this.dob = dob;

//     //console.log(firstName, dob);
//   }
//   calcAge() {
//     console.log(2037 - this.dob);
//   }
//   // greet() {
//   //   console.log(`lowdiya sala chavanprash ${this.firstName}`);
//   // }
// }
// const human1 = new Insaan1CL('human1', 1985);
// console.log(human1);
// console.log(human1.__proto__);
// console.log(human1.__proto__ === Insaan1CL.prototype);
// human1.calcAge();
// Insaan1CL.prototype.greet = function () {
//   console.log(`lowdiya sala chavanprash ${this.firstName}`);
// };
// human1.greet();

// // classes are pimp points
// // 1) classes are not hoisted, even if they are class declerations..
// //  ---- so FUNCTION DECLERATIONS ARE HOISTED - which means we can use them BEFORE they are declared in the code
// // toh class ke saath same cheese nahi hota bhosadchod
// // 2) CLASSES  like functions , are also FIRST CLASS CITIZENS
// //  this means that we CAN pass them INTO functions and also RETURN them from functions
// // yeh iss liye hota hai cause classes are basically a special type of function only, toh function can return a function na? same logic
// // 3)) the BODY of a classes executed ONLY IN STRICT mode
// // so you know at the top of our code, we always activate strictmode, so whatever is inside the code will be executed in STRICT MODE
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 214 - OOP GETTERS AND SETTERS
// //
// //
// // so in OOP, all objects have acccess to 3 kinds of properties/methods - 1) GETTER 2) SETTER 3) DATA
// //
// // so GETTER is used with keyword - GET
// // so SETTER is used with keyword - SET
// // these speical properties are called ASSESSER properties, the normal properties are called DATA properties
// //
// // getters and setters are bascially functions that GET and SET a value;
// // BUT BUT BUT on the outside they look like regular properties
// //
// // it basically means - one can be like a getting something ka method
// // and the other could be just setting something ka method
// // but
// // think logically, and understand, you can get something from somewhere, but it does not mean you HAVE TO set the same property
// // so you can have just a getter or a setter for a property, depends on you
// //
// // it is key to understand that these work like properties and NOT methods, so how we normally set properties of objects, we set and get them the same way
// //
// // so using these properties, its like you can make function logics and use more of data alterations like slice,pop,push etc
// // it helps us create everything inside one code block
// //
// //
// const account1 = {
//   name: 'accountHolder1',
//   dob: 1985,
//   movements: [1, 4, 53, 23, 56, 75, 22, 6689],

//   get latest() {
//     return this.movements.splice(-1).pop();
//   },
//   // it is important to remember ANY SETTER method has to have EXACTLY 1 PARAMETER, which pass into the function
//   set latest(mov) {
//     return this.movements.push(mov);
//   },
// };
// console.log(account1.latest);
// account1.latest = 50;
// console.log(account1, account1.latest);
// //
// //
// // so this getter setter stuff we can also do in CLASSES, here is how -
// class Insaan1CL {
//   constructor(fullName, dob) {
//     this.fullName = fullName;
//     this.dob = dob;
//   }
//   calcAge() {
//     console.log(2037 - this.dob);
//   }
//   greet() {
//     console.log(`lowdiya sala chavanprash ${this.fullName}`);
//   }
//   get age() {
//     return 2037 - this.dob;
//   }
//   set fullName(name) {
//     if (name.includes(' ')) {
//       return (this._fullName = name);
//     } else {
//       alert('you entered an incorrect full name');
//     }
//   }
//   get fullName() {
//     return this._fullName;
//   }
// }
// const human1 = new Insaan1CL('human1 withSpaceBC', 1985, [1, 5, 10]);

// console.log(human1);
// console.log(human1.fullName);
// console.log(human1._fullName);
// console.log(human1.fullName.__proto__);
// console.log(human1._fullName.__proto__);
// //
// // so a pimp kind of learning about SETTER AND GETTER
// // now when you try to SET a property which is already defined in the object
// // it becomes a conflict whenever you are trying to set the same property, so javascript gets confused who should set that property, the constructor function or set method
// // now if you have a set property - with the same name as one of the properties declared in the class, what happens is that,
// // when we try to create an object, and are passing in all the parameters, the set method is invoked
// // so now in the set method, the same thing is passed and we can have a DATA VALIDATION check, like check if its a full name or not
// // so therefore since we want to do this, it is JUGAD, that we use an UNDERSCORE and create a new variable with the correct data, and SIMULTANEOUSLY we use GET method to create the property and compute full name if needed
// //
// // i know brain fuck but try to understand
// // pimp important
// //
// // so there is a convention to solve this problem,
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 215 - Static Methods
// //
// //
// // to understand what a static method is, ARRAY.FROM()
// // this method converts any array like structure to a REAL ARRAY
// // in the console we can write array.from(document.querySelectorAll('h1')); and this will return an array with h1 node
// //
// // so now we know that ARRAY is also a constructor
// // we can make an array [1,2,3]
// // this array is made using the constructor function ARRAY
// //
// // so now we know Array constructor has some properties - like FROM
// // but this is not a method on the PROTOTYPE of the ARRAY CONSTRUCTOR
// // it is LITERALLY STATIC ON the ARRAY CONSTRUCTOR
// // so you can use array.from([any array like structure])
// // but if an existing array is there - [1,2,3] on this you cannot call the method FROM
// // [1,2,3].from() - this will give error
// //
// //
// // we saw this is Internationalization of numbers
// // we saw Number.parseFloat(12) - this is again a STATIC method so it can be called using NUMBER
// // but we cannot just do nameOfVariable.parseFloat(23); - this will give error
// //
// //
// //
// //
// //
// // now that we have this knowledge, we need to use this for CONSTRUCTOR FUNCTIONS AND CLASSES AS WELL GANDU
// //

// const Insaan1 = function (naamBSDK, DobSob) {
//   this.naamBSDK = naamBSDK;
//   this.DobSob = DobSob;
// };
// const Gandu = new Insaan1('Gaandu101', 1985);

// //static methods in CONSTRUCTOR FUNCTIONS
// Insaan1.hello = function () {
//   console.log(' hello alpha');
//   console.log(this);
//   // this is the rule, remember whatever object is calling the method, the THIS keyword will point to that inside that METHOD
// };
// Insaan1.hello();
// // Gandu.hello(); - this will not work because HELLO is a static function and not made on the INSAAN1 PROTOTYPE
// // so an INSTANCE of INSAAN1 will not INHERIT the property of HELLO
// // samjha crappy
// //
// console.log(Gandu);

// // so this STATIC METHODS if we can also do in CLASSES, here is how -
// class Insaan1CL {
//   constructor(fullName, dob) {
//     this.fullName = fullName;
//     this.dob = dob;
//   }
//   calcAge() {
//     console.log(2037 - this.dob);
//   }
//   greet() {
//     console.log(`lowdiya sala chavanprash ${this.fullName}`);
//   }
//   get age() {
//     return 2037 - this.dob;
//   }
//   set fullName(name) {
//     if (name.includes(' ')) {
//       return (this._fullName = name);
//     } else {
//       alert('you entered an incorrect full name');
//     }
//   }
//   get fullName() {
//     return this._fullName;
//   }

//   // static methods can be written using STATIC KEYWORD
//   static hello() {
//     console.log(' hello alpha');
//     console.log(this);
//   }
// }
// const human1 = new Insaan1CL('human1 withSpaceBC', 1985, [1, 5, 10]);
// Insaan1CL.hello();
// // human1.hello(); - this will give error as hello is a static function
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 216 - OBJECT.CREATE
// //
// //
// // so we studied 2 ways to create objects - via CONSTRUCTOR FUNCTIONS or ES6 CLASSES
// // the third way, is using OBJECT.CREATE
// // so when we use object.create - it is very different from  constructor and ES6 way
// // sowith object.create -
// // 1) there is still the idea of PROTOTYPAL INHERITANCE
// // 2) NO PROTOTYPE PROPERTIES
// // 3) NO CONSTRUCTOR FUNCTIONS
// // 4) NO NEW OPERATOR
// //
// // so we can use object.create to esentially manually set the prototype of an object to ANY OTHER OBJECT WE WANT
// // PIMP PIMP IMP PIMP
// // THIS IS THE MAIN LEARNING, GOT IT BEHENCHOD?
// //
// // so now we try to create the INSAAN object from before using object.create
// //
// // so first we define an object literal whose properties we want the new instance to have when we create it using object.create
// // so in object literal we can just write methods like calcAge
// //
// const Insaan2Proto = {
//   calcAge() {
//     console.log(2037 - this.dob);
//     // to create properties we can make a function
//   },
//   init(fullName, dob) {
//     this.fullName = fullName;
//     this.dob = dob;
//   },
// };
// const gandu2 = Object.create(Insaan2Proto);
// console.log(gandu2);
// // // this is chutiya way of doing it, we should do it programmatically
// // gandu2.fullName = 'gaandu2';
// // gandu2.dob = 1985;

// console.log(gandu2.__proto__);
// console.log(gandu2.__proto__ === Insaan2Proto);
// gandu2.init('gaandu2', 1985);
// gandu2.calcAge();
// console.log(gandu2);
// //
// const gandu3 = Object.create(Insaan2Proto);
// gandu3.init('gaandu3', 1986);
// console.log(gandu3);
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 217 - Coding Challenge 2
//
//
///////////////////////////////////////// Coding Challenge #2
// //
// //
// // 1. Re-create challenge 1, but this time using an ES6 class;
// //
// // coding challenege 1 ka script
// // 1. Use a constructor function to implement a Car. A car has a make and a speed property. The speed property is the current speed of the car in km/h;
// // 2. Implement an 'accelerate' method that will increase the car's speed by 10, and log the new speed to the console;
// // 3. Implement a 'brake' method that will decrease the car's speed by 5, and log the new speed to the console;
// // 4. Create 2 car objects and experiment with calling 'accelerate' and 'brake' multiple times on each of them.

// //
// // 2. Add a getter called 'speedUS' which returns the current speed in mi/h (divide by 1.6);
// // 3. Add a setter called 'speedUS' which sets the current speed in mi/h (but converts it to km/h before storing the value, by multiplying the input by 1.6);
// // 4. Create a new car and experiment with the accelerate and brake methods, and with the getter and setter.

// // DATA CAR 1: 'Ford' going at 120 km/h

// // GOOD LUCK 😀
// //
// class CarMaker {
//   constructor(company, speed) {
//     this.company = company;
//     this.speed = speed;
//   }
//   displayDetails() {
//     console.log(
//       `This is ${company} ka car, and speed behenchod is ${speed} in kmph`
//     );
//   }
//   accelerate() {
//     this.speed += 10;
//     console.log(`Gaadi ka speed fast gaya hai, abb speed hai ${this.speed}`);
//   }
//   brake() {
//     this.speed -= 5;
//     console.log(`Gaadi ka speed slow ho gaya, abb speed hai ${this.speed}`);
//   }
//   get speedUS() {
//     return this.speed / 1.6;
//   }
//   set speedUS(speed) {
//     this.speed = speed * 1.6;
//   }
// }
// const ford = new CarMaker('ford', 120);
// console.log(ford.speedUS);
// console.log(ford);
// ford.accelerate();
// ford.brake();
// ford.speedUS = 50;
// console.log(ford);
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 218 - INHERTIANCE BETWEEN CLASSES : CONSTRUCTOR FUNCTIONS
// //
// //
// // so till now, we have done inheritance using the PROTOTYPE property
// // and understood PROTOTYPAL INHERTIANCE
// // but now imagine that there are 2 classes - class1 and class2, we want to learn about inheritance between these two
// // remember we are using the term CLASSES to like categorize shit, but classes dont exist in java script
// //
// // so we have been making INSAAN class, so we will make its CHILD class - STUDENT
// // and then we want STUDENT to inherit from PERSON because student is a type of insaan
// // got it bsdk?
// //
// // this lecture is about doing this bakchodi using CONSTRUCTOR functions
// //
// // so when we are making a child class- like student here
// // we always pass the same parameters as the parentclass (INSAAN) and some additional properties
// // so you can see student has all those properties which insaan has
// //
// const Insaan = function (firstName, dob) {
//   this.firstName = firstName;
//   this.dob = dob;
// };
// Insaan.prototype.calcAge = function () {
//   console.log(2037 - this.dob);
// };
// const Student = function (firstName, dob, studentid, school, course) {
//   // this.firstName = firstName;
//   // this.dob = dob;
//   // now look closely above, the student has code which is repeated from INSAAN
//   // so we want to make student child class of the insaan class, so firstName & dob are not repeated
//   //Insaan(firstName,dob);
//   // the above line will give error because, now Insaan is being called like regular function
//   // and when we call regular function, the THIS keyword is set to undefined, hence it will give an error
//   // we know .call METHOD when used, sets the THIS keyword to the function calling it
//   Insaan.call(this, firstName, dob);
//   this.studentid = studentid;
//   this.school = school;
//   this.course = course;
// };
// // here we manually link the prototype of the child to the parent
// Student.prototype = Object.create(Insaan.prototype);
// // when we set the prototype like this
// Student.prototype.constructor = Student;
// // JS basically tells the code, that the constructor function of student is INSAAN
// // which is incorret, so we need to make sure we again set it correctly;
// // the above line does this bull shit
// Student.prototype.intro = function () {
//   console.log(`Aa gaye college chomuz ${this.firstName}`);
//   console.log(this);
// };

// const ganduStudent1 = new Student(
//   'gandu1',
//   1985,
//   201001237,
//   'daiict',
//   'Computer-Science'
// );
// ganduStudent1.intro();
// console.log('gandu ka deets');
// console.log(ganduStudent1.__proto__);
// console.log(ganduStudent1.__proto__.__proto__);
// console.log(ganduStudent1.__proto__.__proto__.__proto__);
// console.log('insaan ka deets');
// console.log(Insaan.__proto__);
// console.log(Insaan.__proto__.__proto__);
// //
// console.log('testing');
// console.log(ganduStudent1.__proto__ === Insaan.prototype);
// console.log(ganduStudent1.prototype === Insaan.__proto__);
// ganduStudent1.calcAge();
// console.log(ganduStudent1);
// //
// console.log(ganduStudent1 instanceof Student);
// console.log(ganduStudent1 instanceof Insaan);
// console.log(ganduStudent1 instanceof Object);

// // here we are testing to show all are acutally childrent etc
// //
// // so we want to make the student in such a way, that all students who are created, also have access to all the properties and methods of INSAAN
// // so now think about the CHAIN bull shit
// // so if the proto property of STUDENT is SET to the prototype property of INSAAN it will make it, its child
// // and we have to make this connection mannually , and to do this, we use OBJECT.CREATE becasue creating prototype mannually is what OBJECT.CREATE does
// //
// //
// //
// // extra info - what a .CALL method looks and works like -
// // const person = {
// //   fullName: function(city, country) {
// //     return this.firstName + " " + this.lastName + "," + city + "," + country;
// //   }
// // }
// // const person1 = {
// //   firstName:"John",
// //   lastName: "Doe"
// // }
// // person.fullName.call(person1, "Oslo", "Norway");
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 219 - CODING CHALLENGE 3
// //
// // ///////////////////////////////////////// Coding Challenge #3
// /*
// 1. Use a constructor function to implement an Electric Car (called EV) as a CHILD "class" of Car. Besides a make and current speed, the EV also has the current battery charge in % ('charge' property);
// 2. Implement a 'chargeBattery' method which takes an argument 'chargeTo' and sets the battery charge to 'chargeTo';
// 3. Implement an 'accelerate' method that will increase the car's speed by 20, and decrease the charge by 1%. Then log a message like this: 'Tesla going at 140 km/h, with a charge of 22%';
// 4. Create an electric car object and experiment with calling 'accelerate', 'brake' and 'chargeBattery' (charge to 90%). Notice what happens when you 'accelerate'! HINT: Review the definiton of polymorphism 😉

// DATA CAR 1: 'Tesla' going at 120 km/h, with a charge of 23%
// GOOD LUCK 😀
// */
// const CarMaker = function (carMake, currentSpeed, modelYear) {
//   this.carMake = carMake;
//   this.currentSpeed = currentSpeed;
//   this.modelYear = modelYear;
// };
// CarMaker.prototype.calAge = function () {
//   console.log(`this car is ${2023 - this.modelYear}`);
// };

// CarMaker.prototype.accelerate = function () {
//   this.currentSpeed += 10;
// };
// CarMaker.prototype.brake = function () {
//   this.currentSpeed = this.currentSpeed - 5;
// };
// const EVcar = function (carMake, currentSpeed, modelYear, charge) {
//   CarMaker.call(this, carMake, currentSpeed, modelYear);
//   this.charge = charge;
// };
// EVcar.prototype = Object.create(CarMaker.prototype);
// EVcar.prototype.constructor = EVcar;
// EVcar.prototype.chargeBattery = function (chargeTo) {
//   this.charge = chargeTo;
//   console.log(this.charge);
// };

// EVcar.prototype.accelerate = function () {
//   this.currentSpeed += 20;
//   this.charge -= 1;
//   console.log(this);
//   console.log(
//     `${this.carMake} is going at ${this.currentSpeed} and charge is ${this.charge}%`
//   );
// };
// const tesla = new EVcar('Tesla', 120, 2020, 23);
// console.log(tesla);
// // console.log(tesla);
// // console.log(tesla.__proto__);
// // console.log(CarMaker.__proto__);
// // console.log(EVcar.__proto__);
// // console.log(EVcar.__proto__.__proto__ === CarMaker.__proto__);
// tesla.accelerate();
// tesla.chargeBattery(90);
// console.log(tesla);
// tesla.calAge();
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 220 - INHERITANCE BETWEEN CLASSES IN ES6 CLASSES
// //
// //
// // so we know that ES6 classes just provides a layer of abstraction on how JS actually works behind the scenes
// // to make a class inherit from other classes we need 2 things- EXTENDS keyword & SUPER function
// //
// // syntax
// // class NameOfChildClass extends NameOfParentClass {
// //                                            consturctor (parametersOfParent1,parametersOfParent2,parametersOfParent3, parametersOfStudent1,parametersOfStudent2) {
// //                                                        // this super thing HAS TO HAPPEN FIRST, because it is responsible to link the THIS keyword to the SUB-CLASS
// //                                                        super (parametersOfParent1,parametersOfParent2,parametersOfParent3){
// //                                                                                                                            }
// //                                                                                                                                                                  }
// //                                                  }
// //

// //
// class Insaan1CL {
//   constructor(fullName, dob) {
//     this.fullName = fullName;
//     this.dob = dob;
//   }
//   calcAge() {
//     console.log(2037 - this.dob);
//   }
//   greet() {
//     console.log(`heelo madarchod ${this.fullName}`);
//   }
//   get age() {
//     return 2037 - this.dob;
//   }
//   set fullName(name) {
//     if (name.includes(' ')) {
//       return (this._fullName = name);
//     } else {
//       alert('you entered an incorrect full name');
//     }
//   }
//   get fullName() {
//     return this._fullName;
//   }

//   // static methods can be written using STATIC KEYWORD
//   static hello() {
//     console.log(`hello alpha ${this.fullName}`);
//     console.log(this);
//   }
// }
// const human1 = new Insaan1CL('human1 withSpaceBC', 1985);
// Insaan1CL.hello();
// console.log(human1);
// const gandu1 = new Insaan1CL('gandu101 NoSpace', 1991);
// human1.hello;
// gandu1.hello;
// gandu1.calcAge();

// class StudentCL extends Insaan1CL {
//   constructor(fullName, dob, course) {
//     super(fullName, dob);
//     this.course = course;
//   }
//   introduce() {
//     console.log(
//       `heelo newbi, this is from child class ka method ${this.fullName} `
//     );
//   }
//   calcAge() {
//     console.log(
//       `this is from CHILD CLASS overriding the PARENT CLASS ka method - so student name ${this.fullName}`
//     );
//   }
// }
// const laundiya1 = new StudentCL('laundiya1 chaman', 1991, 'compsci');
// console.log(laundiya1);
// laundiya1.greet();
// laundiya1.introduce();
// laundiya1.calcAge();
// // human1.hello(); - this will give error as hello is a static function
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
//
///////////////////// Lecture 221 - inheitance between classes using OBJECT.CREATE
// //
// // so in this we again see the same PROTOTYPE chain being formed,
// // if you see code below, first a class  in made INSAAN,
// // then uska bacha class is made STUDENT
// // there is an INIT function in both classes, so when gandu calls it then student wall method is used - polymorphism
// // but when gaandu calls greet, it goes up the prototype chain and finds greet method in INSAAN class - PROTOTYPAL INHERITANCE
// //
// const Insaan1CL = {
//   init(firstName, dob, lastName) {
//     this.firstName = firstName;
//     this.dob = dob;
//     this.lastName = lastName;
//   },

//   calcAge() {
//     console.log(2037 - this.dob);
//   },
//   greet() {
//     console.log(`heelo madarchod ${this.firstName}`);
//   },
// };
// const StudentCL = Object.create(Insaan1CL);
// const gandu202 = Object.create(StudentCL);
// console.log(gandu202);
// StudentCL.init = function (firstName, dob, lastName, course) {
//   Insaan1CL.init.call(this, firstName, dob, lastName);
//   this.course = course;
// };
// gandu202.init('gaandu', 1985, 'nohoneynomoney', 'MSC-BSC');
// console.log(gandu202);
// gandu202.greet();
// gandu202.calcAge();
// console.log(gandu202.__proto__);
// console.log(gandu202.__proto__ === Insaan1CL.prototype);
// console.log(gandu202.__proto__.__proto__ === Insaan1CL.__proto__);
// console.log(gandu202.__proto__.__proto__.__proto__ === Insaan1CL.__proto__);
// console.log(StudentCL.__proto__ === Insaan1CL.__proto__);
// console.log(StudentCL.__proto__.__proto__ === Insaan1CL.__proto__);
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 222 - Another class example
// //
// // so we have learnt about classes, now we know when you write a class, you write all the properties which are passed into the constructor function as arguements
// // BUT BUT BUT we can also make the class have PROPERTIES that require NO INPUT
// // so you can see below, the constructor function is passed only 3 arguements, but  the ACCOUNT class has 5 properties
// //
// // also a key thing to remember is that, on this class, you have properties,
// // you should NEVER interact/change/modify these properties DIRECTLY, you should use METHODS to interact with these properties
// // got it bc
// //
// class Account {
//   constructor(owner, currency, pin) {
//     this.owner = owner;
//     this.currency = currency;
//     this.pin = pin;
//     this.movements = [];
//     this.locale = navigator.language;
//     console.log(`thanks for opening account bhosidike ${this.owner}`);
//     console.log(this);
//   }
//   // public interface
//   // so now you can see above that there is an object, and like written above,
//   // we should NEVER interact with properties DIRECTLY
//   // so we have created methods - what do these methods do ?
//   // these methods INTERACT with our OBJECT and change/modify/edit it
//   // PIMP PIMP PIMP PIMP PIMP PIMP PIMP
//   // PIMP PIMP PIMP PIMP PIMP PIMP PIMP
//   // PIMP PIMP PIMP PIMP PIMP PIMP PIMP
//   // PIMP PIMP PIMP PIMP PIMP PIMP PIMP
//   // PIMP PIMP PIMP PIMP PIMP PIMP PIMP
//   // PIMP PIMP PIMP PIMP PIMP PIMP PIMP
//   // PIMP PIMP PIMP PIMP PIMP PIMP PIMP
//   // THESE ARE CALLED API
//   // SO whenever we have an object, we make methods to interact with its properties, its called making an api
//   //
//   // PUBLIC INTERFACE
//   deposit(value) {
//     this.movements.push(value);
//   }
//   withdraw(value) {
//     this.deposit(-value);
//   }
//   // so now to understand why classes need private methods
//   // so if a bank wants to approve a loan, only bank should have access to this method approveLOAN
//   // but requestLOAN method ,all account holders should have access to
//   // so you see there is a difference, and thats why we need
//   // DATA PRIVACT or DATA ENCAPSULATION
//   // next lecture padho chutiyo
//   approveLoan(value) {
//     return true;
//   }
//   requestLoan(value) {
//     if (this.approveLoan(value)) {
//       this.movements.push(value);
//       console.log(`congrats you got a loan of ${value}`);
//       console.log(this);
//     } else {
//       console.log('gand marra');
//     }
//   }
// }
// const abcd = new Account('abcd', 'Rupees', 1111);
// abcd.deposit(250);
// abcd.withdraw(140);
// console.log(abcd);
// abcd.requestLoan(2000);
// abcd.approveLoan(2000);
// //
// //
///////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 223 - DATA ENCAPSULATION
//
// DATA ENCAPSULATION basically means to keep some PROPERTIES & METHODS private INSIDE the CLASS
// soooo they are NOT ACCESSIBLE from OUTSIDE of the CLASS
// then the rest of the methods are basically exposed as A PUBLIC INTERFACE, which we can also call API
//
// so this is essential to do, in ANYTHING which is more than a toy application
// there are 2 reasons we use DATA ENCAPSULATION AND DATA PRIVACY
// 1 - it is to PREVENT code from outside of a CLASS to accidentally manipulate our data INSIDE the class
// 2 - we want to make APIs so that we bundle some methods which we use to change the data, but that gives us the FREEDOM to play with internal methods, because we know external code is not dependant on private code,
// so changes in the code will not break our entire code
//
// this entire thing is a CONVENTION
// in JAVASCRIPT there is no REAL DATA PRIVACY
// it is basically faking
// cause private methods dont really exist
//
// class Account {
//   constructor(owner, currency, pin) {
//     this.owner = owner;
//     this.currency = currency;
//     // movements is a super PIMP property, and we need to mkae sure people dont fuck with it
//     // but this is a convention between coders, that we just use an UNDERSCORE before the name
//     // and this stands for PROTECTED PROPERTY
//     this._movements = [];
//     this._pin = pin;

//     //this.movements = [];
//     this.locale = navigator.language;
//     console.log(`thanks for opening account bhosidike ${this.owner}`);
//     console.log(this);
//   }

//   // PUBLIC INTERFACE
//   deposit(value) {
//     this._movements.push(value);
//   }
//   withdraw(value) {
//     this.deposit(-value);
//   }
//   getMovements() {
//     return this._movements;
//   }
//   _approveLoan(value) {
//     return true;
//   }
//   requestLoan(value) {
//     if (this._approveLoan(value)) {
//       this._movements.push(value);
//       console.log(`congrats you got a loan of ${value}`);
//       console.log(this);
//     } else {
//       console.log('gand marra');
//     }
//   }
// }
// const abcd = new Account('abcd', 'Rupees', 1111);
// //
// // abcd._movements.push(250);
// // abcd._movements.push(-140);
// // we shouldnt do this above bullshit cause you can see the UNDERSCORE
// abcd.deposit(250);
// abcd.withdraw(140);
// console.log(abcd);
// abcd.requestLoan(2000);
// //abcd.approveLoan(2000);
// console.log(abcd.getMovements());
//
//
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 224 - ENCAPSULATION - PRIVATE CLASS FIELDS AND METHODS
// //
// //
// // so like earlier i told you that in JS classes are fake
// // and NOT like real classes from JAVA , cause class are basically a layer of abstraction over CONSTRUCTOR functions
// // but this is changing, so in JS if CLASS FIELDS are introduced,
// // then classes will have new POWERS which the CONSTRUCTOR functions dont have
// // hence it is SORTA important
// // kya pata - important thing to remember is - understand how prototypal inheritance works, and how constructor functions work
// // that is bc
// //
// // so CLASS FIELDS ARE -
// // 1) public fields
// // 2) private fields
// // 3) public methods
// // 4) private methods - this has not yet been implemented, only google chrome does it
// // and even google chrome looks at this like a private field and NOT A method yet

// //
// // so as you can see the above are difference things you can do inside a class
// // we learnt in the earlier video, that we can make a static method on a class
// // so basically all of the options you see above, also have a STATIC equivalent of them
// // and it works the same way, just add the word STATIC before it

// //
// // we can think of a field like a PROPERTY that will be on ALL INSTANCES
// // so we can also call it PUBLIC INSTANCE FIELD
// // syntax
// // class NameOfClass {
// //public fields
// //   nameOfField = dataOfField;
// //   locale = navigator.language;
// //   _movements = [];
// // }
// //
// class Account {
//   // PUBLIC FIELDS (INSTANCES)
//   // public instance field - these properties will be present on all instances created from this OBJECT
//   // this means that they ARE NOT on the prototype
//   // remember - methods are on the prototype
//   // remember - public feilds are on instances
//   locale = navigator.language;

//   // PIRVATE FIELDS (INSTANCES)
//   // so this is a way, in which we can make the PROPERTIES inside a CLASS can be kept TRUELY private
//   // and cannot be accessed by methods or functions from outside the class
//   // syntax  - using the HASHTAG before the property name
//   // #nameOfPrivateField = dataOfPrivateField
//   // again remember these are available on the INSTANCES and NOT on the PROTOTYPE
//   #movements = [];
//   #pin;
//   // so the pin number for a bank must be kept private
//   // but you can see that we are receiving the pin number from the function and SETTING it
//   // so here we just declare the pin, which gets is treated as UNDEFINED variable, but when you look below, later the #pin then gets set
//   constructor(owner, currency, pin) {
//     this.owner = owner;
//     this.currency = currency;
//     this.#pin = pin;
//     console.log(`thanks for opening account bhosidike ${this.owner}`);
//     console.log(this);
//   }

//   // PUBLIC INTERFACE & PUBLIC METHODS
//   deposit(value) {
//     this.#movements.push(value);
//   }
//   withdraw(value) {
//     this.deposit(-value);
//   }
//   getMovements() {
//     return this.#movements;
//   }
//   _approveLoan(value) {
//     //#approveLoan(value) { ------ this is the way to do it, once PRIVATE METHODS come into existance in JS
//     return true;
//   }
//   requestLoan(value) {
//     if (this._approveLoan(value)) {
//       //  if (this.#approveLoan(value)) { ------ this is the way to do it, once PRIVATE METHODS come into existance in JS
//       this.#movements.push(value);
//       console.log(`congrats you got a loan of ${value}`);
//       console.log(this);
//     } else {
//       console.log('gand marra');
//     }
//   }
//   // so we can have public as well as private static methods
//   static helper() {
//     console.log('helper static method');
//   }
// }
// const abcd = new Account('abcd', 'Rupees', 1111);
// //
// // abcd._movements.push(250);
// // abcd._movements.push(-140);
// // we shouldnt do this above bullshit cause you can see the UNDERSCORE
// abcd.deposit(250);
// abcd.withdraw(140);
// console.log(abcd);
// abcd.requestLoan(2000);
// Account.helper();
// //abcd.approveLoan(2000);
// //
// // these two results will show that #MOVEMENT & #PIN are PRIVATE FIELDS
// // console.log(abcd.getMovements());
// //console.log(abcd.#pin);
// //console.log(abcd.#movements);
// //
// //
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 225 - chaining METHODS on CLASSES
// //
// //
// // so the way we did with arrays, we could chain methods,
// // so from an array, we could map the array, then filter the array, then reduce the array - aLL in one line of code,
// // so we can do the same bull shiz with our CLASS methods
// // the way to do this -
// // we should always return the object, at the end of the method, which we want to be CHAINABLE
// // why is this, cause if the method returns the object, you can just put a dot (.) and add the next method after it. simple logic gandu
// //
// // this makes the MOST sense on SET properties/methods which actually SET a value
// //
// class Account {
//   // PUBLIC FIELDS (INSTANCES)
//   locale = navigator.language;

//   // PIRVATE FIELDS (INSTANCES)
//   #movements = [];
//   #pin;
//   constructor(owner, currency, pin) {
//     this.owner = owner;
//     this.currency = currency;
//     this.#pin = pin;
//     console.log(`thanks for opening account bhosidike ${this.owner}`);
//     console.log(this);
//   }
//   // PUBLIC INTERFACE & PUBLIC METHODS
//   deposit(value) {
//     this.#movements.push(value);
//     return this;
//   }
//   withdraw(value) {
//     this.deposit(-value);
//     return this;
//   }
//   getMovements() {
//     return this.#movements;
//   }
//   _approveLoan(value) {
//     return true;
//   }
//   requestLoan(value) {
//     if (this._approveLoan(value)) {
//       this.#movements.push(value);
//       console.log(`congrats you got a loan of ${value}`);
//       console.log(this);
//       return this;
//     } else {
//       console.log('gand marra');
//       return this;
//     }
//   }
//   // so we can have public as well as private static methods
// // so a static method is available ONLY on the class---- so it cannot access the instance PROPERTIES NOR the METHODS
//   static helper() {
//     console.log('helper static method');
//   }
// }
// const abcd = new Account('abcd', 'Rupees', 1111);
// abcd.deposit(250);
// abcd.withdraw(140);
// console.log(abcd);
// abcd.requestLoan(2000);
// Account.helper();
// console.log(abcd);
// abcd
//   .deposit(40)
//   .deposit(50)
//   .withdraw(500)
//   .requestLoan(2500)
//   .deposit(4000)
//   .withdraw(2000);
// console.log(abcd);
// console.log(abcd.getMovements());
// //
// //
/////////////////// lecture finish bsdk
//
//

//
//
///////////////////// Lecture 226 - Classes summary
//
//
// things to remember - constructor functions, classes, prototypal inheritance, classes inheriting from other classes, methods in classes, creating methods in constructor functions, creating methods in classes
// terms - class, constructor, console.dir, prototype, .__proto__ , get, set, public, private, _convention, chaining methods, static methods, extends, constructor, super
//
//
/////////////////// lecture finish bsdk
//
//
//
//
///////////////////// Lecture 227 ///////////////////////////////////////// Coding Challenge #4
//
//
/*
1. Re-create challenge #3, but this time using ES6 classes: create an 'EVCl' child class of the 'CarCl' class
2. Make the 'charge' property private;
3. Implement the ability to chain the 'accelerate' and 'chargeBattery' methods of this class, and also update the 'brake' method in the 'CarCl' class. They experiment with chining!

DATA CAR 1: 'Rivian' going at 120 km/h, with a charge of 23%

GOOD LUCK 😀
*/
//  Coding Challenge #3
/*
// 1. Use a constructor function to implement an Electric Car (called EV) as a CHILD "class" of Car. Besides a make and current speed, the EV also has the current battery charge in % ('charge' property);
// 2. Implement a 'chargeBattery' method which takes an argument 'chargeTo' and sets the battery charge to 'chargeTo';
// 3. Implement an 'accelerate' method that will increase the car's speed by 20, and decrease the charge by 1%. Then log a message like this: 'Tesla going at 140 km/h, with a charge of 22%';
// 4. Create an electric car object and experiment with calling 'accelerate', 'brake' and 'chargeBattery' (charge to 90%). Notice what happens when you 'accelerate'! HINT: Review the definiton of polymorphism 😉

// DATA CAR 1: 'Tesla' going at 120 km/h, with a charge of 23%
// GOOD LUCK 😀
// */
//
class CarMakerCL {
  constructor(carMake, currentSpeed) {
    this.carMake = carMake;
    this.currentSpeed = currentSpeed;
  }
  accelerate() {
    this.currentSpeed += 10;
    console.log(`the ${this.carMake} is now driving at ${this.currentSpeed}`);
    return this;
  }
  brake() {
    this.currentSpeed -= 10;
    return this;
  }
}
class EVCar extends CarMakerCL {
  #batteryCharge;
  yearModel;
  batteryUnit;
  constructor(carMake, currentSpeed, batteryCharge, yearModel, batteryUnit) {
    super(carMake, currentSpeed);
    this.#batteryCharge = batteryCharge;
    this.yearModel = yearModel;
    this.batteryUnit = 'Percentage';
  }
  accelerate() {
    this.currentSpeed += 20;
    this.#batteryCharge -= 1;
    console.log(
      `the ${this.carMake} is now driving at ${
        this.currentSpeed
      }, with a current charge of ${this.#batteryCharge} ${this.batteryUnit}`
    );
    return this;
  }
  chargeTo(val) {
    this.#batteryCharge = val;
    return this;
  }
}
const EVCar1 = new EVCar('Rivian', 120, 23, 2023);
console.log(EVCar1);
EVCar1.accelerate().brake().chargeTo(80).accelerate();
console.log(EVCar1.__proto__);
console.log(EVCar1.__proto__.__proto__);
console.log(CarMakerCL.__proto__);
console.log(EVCar1.__proto__.__proto__ === CarMakerCL.prototype);
// console.log(EVCar1.#batteryCharge);
//
//
/////////////////// lecture finish bsdk
