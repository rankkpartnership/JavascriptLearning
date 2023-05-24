'use strict';

const weekdays = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

const openingHours = {
  // with ES6 enhancment, we can now compute the property names
  // thu: {
  //   open: 12,
  //   close: 22,
  // },
  [weekdays[3]]: {
    open: 12,
    close: 22,
  },
  // we can also use a calculation - that means COMPUTE basically calculate
  //example
  // fri: {
  //   open: 11,
  //   close: 23,
  // },
  [weekdays[2 + 2]]: {
    open: 11,
    close: 23,
  },

  sat: {
    open: 0, // Open 24 hours
    close: 24,
  },
};
const restaurant = {
  name: 'Classico Italiano',
  location: 'Via Angelo Tavanti 23, Firenze, Italy',
  categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
  starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
  mainMenu: ['Pizza', 'Pasta', 'Risotto'],
  order(starterIndex, mainIndex) {
    return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
  },
  // ES6 enhanced OBJECT LITERALS
  // here we can add a property to the object, by just declaring the variable here instead of writing new property = property name
  // this is new ES6 syntax
  openingHours,

  // ES6 enhancment also changed the way we can write properties that are functions
  // here we just write the property name and then the function expression or function
  // it is easier syntax rather than writing property name = function (data){function logic}
  //

  orderDelivery({
    time: deliveryTime = 1,
    starterIndex: starterNumber = 1,
    mainIndex: mainNumber = 1,
    address: addressDelivery = 1,
  }) {
    console.log(
      `Order has been received, delivery time is ${deliveryTime}, ${this.starterMenu[starterNumber]} and  ${this.mainMenu[mainNumber]} is the order, to be delivered to  ${addressDelivery}`
    );
  },
  // function to demo how to pass arguements into a function using a spread operator
  orderPasta(ing1, ing2, ing3) {
    console.log(
      `Here is your pasta chutiye with ${ing1}, ${ing2}, and ${ing3}! abb khao motu`
    );
  },
  orderPizza(mainIngredient, ...otherStuff) {
    console.log(mainIngredient);
    console.log(otherStuff);
    console.log(
      `Here is your pizza chomu, main ingredient is ${mainIngredient} , and the rest of the shit contains`,
      ...otherStuff
    );
  },
};
restaurant.orderDelivery({
  time: 2230,
  starterIndex: 2,
  mainIndex: 2,
  address: 'goa hai behenchod',
});

restaurant.orderDelivery({
  time: 420,
  starterIndex: 1,
});
const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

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
// ////////////////////// Practise with String Methods --- Lecture 125

const flights =
  '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

const flightsArrays = flights.split('+');

//console.log(flightsArrays);
for (const [i, flightArrayDetails] of flightsArrays.entries()) {
  const [status, leavingFrom, arrivingAt, flightDuration] =
    flightArrayDetails.split(';');
  // console.log(
  //   `${status} ,'\n' ${leavingFrom},'\n' ${arrivingAt},'\n' ${flightDuration}`
  // );
  console.log(
    `${status}`.startsWith('_Delayed') ? '🔴' : '',
    `${status}`.replaceAll('_', ' '),
    'from',
    `${leavingFrom}`.slice(0, 3).toUpperCase(),
    'to',
    `${arrivingAt}`.slice(0, 3).toUpperCase(),
    `${flightDuration}`.replace(':', 'h')
  );
  //  console.log(i, flightArrayDetails);
}

// 🔴 Delayed Departure from FAO to TXL (11h25)
//              Arrival from BRU to FAO (11h45)
//   🔴 Delayed Arrival from HEL to FAO (12h05)
//            Departure from FAO to LIS (12h30)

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

////////////////////// Coding Challenege ---- lecture 124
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

// document.body.append(document.createElement('textarea'));
// document.body.append(document.createElement('button'));

// document.querySelector('button').addEventListener('click', function () {
//   const underscoreCase = document.querySelector('textarea').value;
//   const underscoreCaseToLowerCase = [];
//   const camelCase = [];
//   const inputs1 = underscoreCase.split('\n');
//   //console.log(inputs1);
//   for (const n of inputs1) {
//     underscoreCaseToLowerCase.push(n.trim().toLowerCase());
//   }
//   //console.log(underscoreCaseToLowerCase);
//   for (const i of underscoreCaseToLowerCase) {
//     camelCase.push(
//       i[0] +
//         i.slice(1, i.indexOf('_')) +
//         i[i.indexOf('_') + 1].toUpperCase() +
//         i.slice(i.indexOf('_') + 2)
//     );
//     //console.log(camelCase);
//   }
//   console.log(camelCase);
//   printStr(camelCase);
//   return camelCase;
// });
// const printStr = function (array) {
//   let finalStr = '';
//   let apple = '✅';
//   for (let [a, i] of array.entries()) {
//     finalStr = `${i}`;
//     console.log(`${finalStr.padEnd(30, ' ')}` + `${apple.repeat(a + 1)}`);
//   }
// };

// camelCase('i_have_so_maNy_things_to_do');
// camelCase('gandu_behenchod_bhosidike_bc_mc');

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

////////////////////////////// working with strings
//
//
//
//
//
//
//
//

// const airline = 'India ki Jai';
// const plane = 'A320';
// console.log(plane[0]);
// console.log(plane[3]);
// console.log(plane[2]);
// console.log('B737'[0]);
// console.log(airline.length);
// console.log(plane.length);
// console.log('B737'.length);
// console.log(airline.indexOf('ki'));

// const names = 'abHISHEK Prasd';
// console.log(names.toLocaleUpperCase);
// console.log(names.toLocaleUpperCase);

// const name2 = 'Parrot is green bhosIDIke';
// console.log(name2.slice(-1));
// console.log(name2.slice(4));
// console.log(name2.slice(0, 6));

// const emailCheck = '    abhisHEK@viVo.io';
// const emailCheck1 = 'abhishek@vivo.io';
// console.log(emailCheck.toLowerCase().trim());
// console.log(emailCheck.toLowerCase().trim() === emailCheck1);
// console.log(emailCheck1.replace('vivo', 'software'));
// // but this will repalce only 1st occurance

// console.log(emailCheck.startsWith('s'));
// console.log(emailCheck.endsWith('o'));
// console.log(emailCheck1.startsWith('abhi'));
// console.log(emailCheck1.includes('Abhi'));
// console.log(emailCheck1.includes('abh'));

// const announcement = 'Hello Gandu, kaisa hai';
// const [firstName, lastName] = 'abhishek prasad'.split(' ');
// console.log(firstName, lastName);
// const announcement1 = 'Saste+Nashe+nahi+karne+chahiye';
// console.log(announcement1.split('+'));
// const newName = ['Mr.', firstName, lastName].join(' ');
// console.log(newName);
// console.log(firstName.slice(0, 1).toLocaleUpperCase() + firstName.slice(1));

// const capitalizedName = function (name1) {
//   const name3 = name1.split(' ');
//   const namesUpper = [];

//   for (const n of name3) {
//     namesUpper.push(n[0].toUpperCase() + n.slice(1));
//   }
//   console.log(namesUpper.join(' '));
// };
// capitalizedName('anna poppy smokes gets high');
// capitalizedName('abhishek prasad');
// capitalizedName('vivek kumar bodh');
// capitalizedName('jaleswar majih');
// capitalizedName('family hai to sab sahi hai');
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //

// // LECTURE 122 STRINGS PART 2
// //
// //
// //
// //
// //
// //
// //
// //
// //
// //
// const airline = 'indigo hi flyer';
// console.log(airline.toLowerCase());
// console.log(airline.toUpperCase());
// console.log('abhishekkkkkk'.toUpperCase());
// //
// //
// //
// //using this method in an example
// // Fixing the capital letters in a passengers name
// const fixPassengerName = function (nameOfPassenger) {
//   let temp = nameOfPassenger.toLowerCase();
//   console.log(temp[0].toUpperCase() + temp.slice(1, 8));
// };
// fixPassengerName('abhIShek prasad');
// //
// //
// //
// // comparing Email Ids
// const email = 'abhishek@vivodesportes.com';
// const loginEmail = '   aBHIshek@vivODESportes.CoM  \n ';
// // we can conver the login email to lower case
// const lowerCaseEmail = loginEmail.toLocaleLowerCase();
// // we can also remove empty spaces from a string using the method .trim()
// // from ES6 onwards, the .trim() method has a start and end position which we can pass into the method
// const trimmedEmail = lowerCaseEmail.trim();
// console.log(trimmedEmail);
// console.log(email === trimmedEmail);
// //
// //
// //.trim() method example
// const temp1 = 'abhishek Prasad  dob 12051991   !! f U c K  YYAAAA!';
// console.log(temp1.trim());
// //
// //
// //
// // above we had to create a intermediate variable called lowerCaseEmail, but we can skip the entire step
// const compareEmail = loginEmail.toLocaleLowerCase().trim();
// console.log(compareEmail);
// console.log(email === compareEmail);
// //
// //
// //
// // REPLACING PARTS OF A STRING
// // method .replace('exact part of string to replace'   ,    'what the replacement should be')
// // we can not only replace individual characters, but also replace entire words from the string
// // .replace() method also returns a brand new string, and dont not mutate the original one
// // .replace() method is also caseSensitive

// const flightPrice = '323,54 pounds';
// console.log(flightPrice);
// const flightPriceInDollars = flightPrice
//   .replace('pounds', '$')
//   .replace(',', '.');
// console.log(flightPriceInDollars);
// //
// // .replaceAll() - this method replaces all occurance of that word/phrase/element
// // .replace() - this method only replaces the FIRST occurance of the element
// const announcement =
//   'All passensger from indigo are requested to board from door 23, please proceed to indigo plane door 23';
// console.log(announcement.replaceAll('door', 'Gate'));
// // alternate syntax using .replace() method to replace ALL occurances is as below -
// // .replace(/element which has to be replaced/g , 'what the replacement is suppose to be')
// console.log(announcement.replace(/indigo/g, 'sexy Kingfisher'));
// //
// //
// //
// //
// //
// //
// // BOOLEAN returning methods on strings
// // .includes() .startsWith() .endsWith()
// // when this method is used on a string, it returns a boolean value
// const plane = 'Airbus A320 FighterJet';
// console.log(plane.includes('A320'));
// console.log(plane.includes('Boeing'));
// //
// //
// //
// //
// // using the method .startsWith()
// // using the method .endsWith()

// console.log(plane.startsWith('Air'));
// if (plane.startsWith('Airbus') && plane.endsWith('FighterJet')) {
//   console.log(`gandu plane hai naya aur sexy ${plane}`);
// } else {
//   console.log('purana plane hai bsdk');
// }
// //
// //
// //
// // just some practise
// const checkBaggae = function (items) {
//   const itemsLowerCase = items.toLowerCase();
//   if (itemsLowerCase.includes('gun') || itemsLowerCase.includes('knife')) {
//     console.log(' throw this passenger off the plane');
//   } else {
//     console.log('chadnay de yeh fudu passenger ko');
//   }
// };
// checkBaggae(' I have food, soda, water, Coke, Food, Cocaine');
// checkBaggae(' I have food, soda, water, Coke, Food, Cocaine, gun');
// checkBaggae(' I have food, soda, knife, Coke, Food, Cocaine');
// checkBaggae(' I have soda, water, Coke, Food, Cocaine');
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
// // LECTURE 121 STRINGS PART 1

// const airline = 'indigo hi flyer';
// const plane = 'A320';

// // most methods when used on strings, they return a new string because we cannot mutate strings as they are primitive values
// // like arrays, we can get the particular data present at a certain position in the string
// console.log(plane[0]);
// console.log(airline[3]);
// console.log(plane[1]);
// // we can also use it directly on a string
// console.log('HOBO'[0]);
// // we can use the .length method on a string, either by using its variable name or directly on the string too
// console.log(airline);
// console.log(airline.length);
// console.log('hobosobo');
// console.log('hobosobo'.length);
// //like arrays we can get what the particular position of an element is in the string
// // using the method  .indexOf('the element you want to know the position of'); this returns the first position where the elemnt is present
// // using this method is case sensitive

// console.log(airline);
// console.log(airline.indexOf('i'));
// console.log(airline.indexOf('d'));

// // .lastindexOf();
// // this method returns the last position of the string where the element is located
// console.log(airline.lastIndexOf('i'));

// //we can also search for positions of whole words, and again this is case sensitive
// console.log(airline);
// console.log(airline.indexOf('flyer'));
// console.log(airline);
// console.log(airline.indexOf('Flyer'));
// //
// //we can break up strings using the SLICE method and in the slice method, the position of the strings is passed into the method
// // syntax string.slice(position from where to begind extraction, end position where to stop extraction);
// console.log(airline.slice(3));
// console.log(airline.slice(3, 11));
// // extracting first and last word
// console.log(airline.slice(0, airline.indexOf(' ')));
// console.log(airline.slice(airline.lastIndexOf(' '), airline.length));
// // we can also use slice and start extracting from the end of the string
// console.log(airline.slice(-4));
// // we can also use negative as the end parameter in .slice() method
// console.log(airline.slice(0, -1));
// //
// //
// //
// // practising with strings
// const checkMiddleSeat = function (seat) {
//   const seatAlphabet = seat.slice(-1);
//   if (seatAlphabet === 'B' || seatAlphabet === 'E') {
//     console.log('you have a middle seat gandu');
//   } else {
//     console.log('you dont have a middle seat chomu');
//   }
// };
// checkMiddleSeat('11F');
// checkMiddleSeat('22D');
// checkMiddleSeat('1E');
// checkMiddleSeat('11A');
// checkMiddleSeat('26C');

// // strings are primitive but we can still call methods on them
// // this is because javascript behind the scenes takes the string and creates and object, this is called BOXING
// // so when methods are called on these objects, they STILL RETURN ONLY PRIMITIVES

// console.log(new String('Abhishek'));
// console.log(typeof new String('Abhishek'));

// console.log(typeof new String('Abhishek').slice(-4));

//
//
//
// LECTURE 117 MAPS - iteration
//
//
//
//
//
//
//
//

// const question = new Map([
//   ['question', ' which is the best programming language, bata behenchod'],
//   [1, 'c'],
//   [2, 'java'],
//   [3, 'javascript'],
//   [true, ' correct hai betichod'],
//   [false, 'try again louduchand'],
//   ['correct', 3],
// ]);
// //console.log(question);

// // the data present in the MAP looks exactly the same as when we call the function Object.entries
// // Object.entries returns an ARRAY of ARRAYS, where the first position of the array is the key of the MAP, second position is the value
// // hence we can use this to pass into an empty map to copy/convert an object
// console.log(Object.entries(openingHours));
// const hoursMap = new Map(Object.entries(openingHours));
// //console.log(hoursMap);
// //
// // we can retrieve values from a map using the .get method
// console.log(question.get('question'));

// // quiz application
// // now that we converted openingHous from an object to A MAP
// // and a MAP is iterable, hence we can LOOP over it
// for (const [key, value] of question) {
//   if (typeof key === 'number') {
//     console.log(`${key} : ${value}`);
//   }
// }
// //const answer = Number(prompt('answer likh chodu lal, aata hai ki nahi gandu?'));
// const answer = 3;
// console.log(answer);

// // if (answer === question.get('correct')) {
// //   console.log(question.get(true));
// // } else {
// //   console.log(question.get(false));
// // }

// //alternate way to do the above thing
// console.log(question.get(answer === question.get('correct')));
// //
// //
// // we can also convert MAPS to arrays
// // this can be beneficial because then we can use the spread operator on arrays
// // we can also use .entries .keys and .values on MAPS
// // when we use these methods, they are returned by MAP ITERATOR.... so we need to spread them and RESTRUCTURE them using the spead operator and save it into ARRAYS
// // see the difference below

// console.log([...question]);
// console.log(question.keys());
// console.log([...question.keys()]);
// console.log(question.values());
// console.log([...question.values()]);

//
//
//

//
//
//
//
//
// LECTURE 116 MAPS
// so maps are like objects when you are mapping values onto a key, but in objects the keys could ONLY be strings, in maps, the keys can be of ANY DATA TYPE
// syntax for making a new map   const mapName = new Map();
// best way to make maps, is to make an empty map and then add the properties and values to it

// const rest = new Map();
// rest.set('ownerName', 'Abhishek P');
// // so on the map we can use this method .set to add properties to it, the first parameter is the key and then the value
// //syntax .set(prpertyKey ,  Property Value)
// rest.set(true, 'we are open, aa jao lodu');
// // here you can see we created a property whose data type is boolean and value of it is a string
// // using the .set method, it adds the new property to the map and returns the map, hence we can keep adding to the same line of code
// rest
//   .set(false, 'we are closed, bak bhosidike')
//   .set(1, 'mumbai, india')
//   .set(2, 'goa,india')
//   .set('categories', ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'])
//   .set('starterMenu', [
//     'Focaccia',
//     'Bruschetta',
//     'Garlic Bread',
//     'Caprese Salad',
//   ])
//   .set('open', 11)
//   .set('close', 23);
// console.log(rest);
// // from maps we can also retrieve values and keys
// //we use the .get('propertyName'); method to request data from the maps
// console.log(rest.get('ownerName'));
// console.log(rest.get(true));
// console.log(rest.get(false));
// console.log(rest.get('1'));
// // when we use .get method to retrieve data from the map, then we need to make sure the parameters passed into the method are in the CORRECT DATA TYPE FORMAT
// console.log(rest.get(1));
// // you can see the map has these properties - open,close,true, false
// // so using the current time we can figure if restaurant is open or closed
// const time = 21;
// console.log(rest.get(time > rest.get('open') && time < rest.get('close')));

// // other methods on maps
// // .has() this is to check if the map has a certain property of not. the method returns true or false
// // syntax mapName.has(propertyName);
// const methodTesting1 = rest.has('ownerName');
// console.log(methodTesting1);
// // we can also delete properties from the map using .delete method
// //syntax mapName.delete('propertyName')
// console.log(rest);
// const methodTesting2 = rest.delete(2);
// console.log(methodTesting2, rest);
// // size property , syntax - mapName.size, returns the number of properties in the map
// // clear property - removes all the properties from the map
// const methodTesting3 = rest.size;
// console.log(methodTesting3);
// // we can also use ARRAYS or objects as MAP KEYS
// rest.set([1, 2], 'truth');
// console.log(rest);
// // but if we want to retrieve the data from the map, how do we refer to the array?
// console.log(rest.get([1, 2]));
// // this will return undefined because the place where we set the property [1,2] is set in the memory heap, and we cant find it using the same writing
// // to solve this we need to name the array and save it in a variable, and then use the variable to retrieve the data
// const arrTest1 = [1, 2, 3];
// rest.set(arrTest1, 'truth fucking works');
// console.log(rest);
// //
// //
// // so we can use OBJECTS/ARRAYS as keys for maps
// // DOM elements are also basically special types of objects,
// // DOM elements are like you Heading Tag, from HTML
// rest.set(document.querySelector('h1'), 'heading hai loduchand');
// console.log(rest);

//
//
//
//
//
//
// LECTURE 115 SETS

// // set is a data structure which can store unique values/keys
// // so if you repeat one value, the set removes the duplicate value
// // the set is like an array but the position of each element in a set does not matter
// // sets are iterable

// const orderSet = new Set([
//   'pizza',
//   'pasta',
//   'pizza',
//   'lazanya',
//   'risotto',
//   'pasta',
//   'pizza',
// ]);
// console.log(orderSet);

// // you can also pass strings into a sets
// const strSet = new Set('Abhishek');
// console.log(strSet);
// //

// console.log(orderSet.size);
// // setName.size is a way to find out the number of elements present in the set

// console.log(orderSet.has('bread'));
// // setName.has('') is a way to check if the set has that particular key/value
// // in array the equivalent of this method was arrayName.includes()
// console.log(orderSet.has('pizza'));

// orderSet.add('roti');
// // we can add to a set using this method setName.add
// // but if we duplicate a previous key/value, then it is ignored
// orderSet.add('roti');

// console.log(orderSet);
// orderSet.delete('risotto');
// // setName.delete is a way to delete a key/value from a set
// console.log(orderSet);
// // you cannot retrieve values/keys from a set
// // so a set can store unique values, so a set can be used to  check if a value/key is present in it or not
// // but if you want to use a data structure where you can retrieve values/keys it is better to use ARRAYS
// //
// //since sets are iterable, we can loop over them
// for (const orders of orderSet) {
//   console.log(orders);
// }
// // example of using Sets
// // we can need to create an array from an existing arrays consisting of only its unique values.
// const staff = [
//   'waiter',
//   'manager',
//   'chef',
//   'chef',
//   'manager',
//   'waiter',
//   'waiter',
// ];
// const staffSet = new Set(staff);
// console.log(staffSet);
// const staffUnique = [...staffSet];
// console.log(staffUnique);

// // since sets are iterable, and strings are also iterable so we can use the method or setName.size on strings too
// console.log(strSet);
// console.log(strSet.size);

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
//
//
//
//
//

//  LECTURE 115 Coding Challenge #1

/* 
Let's continue with our football betting app!

1. Loop over the game.scored array and print each player name to the console, along with the goal number (Example: "Goal 1: Lewandowski")
2. Use a loop to calculate the average odd and log it to the console (We already studied how to calculate averages, you can go check if you don't remember)
3. Print the 3 odds to the console, but in a nice formatted way, exaclty like this:
      Odd of victory Bayern Munich: 1.33
      Odd of draw: 3.25
      Odd of victory Borrussia Dortmund: 6.5
Get the team names directly from the game object, don't hardcode them (except for "draw"). HINT: Note how the odds and the game objects have the same property names 😉

BONUS: Create an object called 'scorers' which contains the names of the players who scored as properties, and the number of goals as the value. In this game, it will look like this:
      {
        Gnarby: 1,
        Hummels: 1,
        Lewandowski: 2
      }

GOOD LUCK 😀
*/

// const game = {
//   team1: 'Bayern Munich',
//   team2: 'Borrussia Dortmund',
//   players: [
//     [
//       'Neuer',
//       'Pavard',
//       'Martinez',
//       'Alaba',
//       'Davies',
//       'Kimmich',
//       'Goretzka',
//       'Coman',
//       'Muller',
//       'Gnarby',
//       'Lewandowski',
//     ],
//     [
//       'Burki',
//       'Schulz',
//       'Hummels',
//       'Akanji',
//       'Hakimi',
//       'Weigl',
//       'Witsel',
//       'Hazard',
//       'Brandt',
//       'Sancho',
//       'Gotze',
//     ],
//   ],
//   score: '4:0',
//   scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
//   date: 'Nov 9th, 2037',
//   odds: {
//     team1: 1.33,
//     x: 3.25,
//     team2: 6.5,
//   },
// };

//
//
//
//
//

// 1. Loop over the game.scored array and print each player name to the console, along with the goal number (Example: "Goal 1: Lewandowski")
// 2. Use a loop to calculate the average odd and log it to the console (We already studied how to calculate averages, you can go check if you don't remember)
// 3. Print the 3 odds to the console, but in a nice formatted way, exaclty like this:
//       Odd of victory Bayern Munich: 1.33
//       Odd of draw: 3.25
//       Odd of victory Borrussia Dortmund: 6.5
// Get the team names directly from the game object, don't hardcode them (except for "draw"). HINT: Note how the odds and the game objects have the same property names 😉

// BONUS: Create an object called 'scorers' which contains the names of the players who scored as properties, and the number of goals as the value. In this game, it will look like this:
//       {
//         Gnarby: 1,
//         Hummels: 1,
//         Lewandowski: 2
//       }

// // coding challenge part 1
// for (const [goalScorerNumber, goalScored] of Object.entries(game.scored)) {
//   //console.log(goalScored);
//   let str = `Goal ${Number([goalScorerNumber]) + 1} scored by ${[goalScored]}`;
//   console.log(str);
// }

// // coding challenge part 2

// //ONE WAY TO DO IT

// let avg = 0;
// const odds = Object.values(game.odds);
// for (const odd of odds) {
//   avg += odd;
// }
// avg /= odds.length;
// console.log(`The average of the odds is ${avg}`);

// // //other way WAY TO DO IT
// // let avg = 0;
// // for (const [teamName, odds] of Object.entries(game.odds)) {
// //   const oddsTest = Object.entries(game.odds);
// //   console.log(oddsTest);
// //   console.log(teamName);
// //   console.log(odds);
// //   avg += odds;
// // }
// // avg /= Object.values(game.odds).length;
// // console.log(avg);

// // coding challenge part 3
// for (const [teamName, teamOdd] of Object.entries(game.odds)) {
//   const teamStr = teamName === 'x' ? 'draw' : `victory' ${game[teamName]}`;
//   const finalStr = `The odds of ${teamStr} is ${teamOdd}`;
//   console.log(finalStr);
//   //  console.log(teamName);
//   //  console.log(teamOdd);
// }
// // BONUS
// const scorers = {};
// for (const player of game.scored) {
//   console.log(player);
//   scorers[player] ? scorers[player]++ : (scorers[player] = 1);
//   console.log(scorers[player]);
// }
// console.log(scorers);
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

// //            LECTURE 114     - LOOPING OVER OBJECTS, KEYS, VALUES AND ENTRIES
// // looping over OBJECT  or object names  - Keys / properties
// //

// const properties = Object.keys(openingHours);
// console.log(properties);
// let openingStr = `we are open on ${properties.length} days:`;
// for (const day of properties) {
//   openingStr += `${day} , `;
// }
// console.log(openingStr);
// //
// // looping over object values
// const values = Object.values(openingHours);
// console.log(values);
// //
// //
// // looping over OBJECT ENTRIES
// const entries = Object.entries(openingHours);

// console.log(entries);
// //
// // looping over the object entries
// // here we restructure the array entries,
// // the second value in the array is an object
// // so we further destructure the object too
// // so now when we loop over the array, we have already saved the individual values like day name, opening time, closing time, in seperate variables
// // so using template literal we are able to call them to form a string
// for (const [key, { open, close }] of entries) {
//   console.log(`On ${key}, we open at ${open} and close at ${close}`);
// }

//
//
//
//
//
//
//
//            LECTURE 113     - OPTIONAL CHAINING

// //without optional chaining, when we receive data from an API, we will need to check if the property exists in the object before extracting the data
// if (restaurant.openingHours && restaurant.openingHours.mon) {
//   console.log(restaurant.openingHours.mon.open);
// }

// // WITH OPTIONAL CHAINING
// // the syntax for this is ?.
// // what this does is, like an if check, so before the question mark and dot, it will check if the property exists ( ie not NULL and not UNDEFINED), then it will evaluate the property and fetch the data, else it willl return undefined immediately
// console.log(restaurant.openingHours.mon?.open);
// //
// //
// // EXAMPLE
// const days = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
// for (const day of days) {
//   //this console log is to remind you how the FOR OF loop works
//   console.log(day);
//   const open = restaurant.openingHours[day]?.open ?? 'closed';
//   console.log(`On ${day} our operational hours are  ${open}`);
// }

// // OPTIONAL CHAINING ALSO WORKS FOR METHODS, SO WE CAN CHECK IF A METHOD EXISTS BEFORE CALLING IT
// console.log(restaurant.order?.(0, 1) ?? 'method does not exist');
// console.log(restaurant.orderRisotto?.(0, 1) ?? 'method does not exist');

// // OPTIONAL CHAINING ALSO WORKS ON ARRAYS
// const users = [{ name: 'Abhishek', email: 'nahi bata raha gandu' }];
// const test = users[0]?.name ?? 'users array is empty bhosidike';
// const test2 = users[1]?.name ?? 'users array is empty bhosidike';

// console.log(test, 'bakchodi', test2);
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
//           LECTURE 112     - ENHANCED OBJECT LITERALS
// // function to demo how to pass arguements into a function using a spread operator
// orderPasta(ing1, ing2, ing3) {
//   console.log(
//     `Here is your pasta chutiye with ${ing1}, ${ing2}, and ${ing3}! abb khao motu`
//   );
// const restaurant = {
//   name: 'Classico Italiano',
//   location: 'Via Angelo Tavanti 23, Firenze, Italy',
//   categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
//   starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
//   mainMenu: ['Pizza', 'Pasta', 'Risotto'],
//   order(starterIndex, mainIndex) {
//     return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
//   },
//   // ES6 enhanced OBJECT LITERALS
//   // here we can add a property to the object, by just declaring the variable here instead of writing new property = property name
//   // this is new ES6 syntax
//   openingHours,

//   // ES6 enhancment also changed the way we can write properties that are functions
//   // here we just write the property name and then the function expression or function
//   // it is easier syntax rather than writing property name = function (data){function logic}
//   //

// console.log(restaurant);
// console.log(openingHours);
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

// // LECTURE 111 -  LOOPING OVER ARRAYS
// // we can use a FOR - OF loop insteam of our traditional looping method which was for(condition, i=0,i++)
// const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];
// for (const item of menu) {
//   console.log(item);
// }

// // if we want the position of the item in the array then we need to add a method to the array in our FOR OF loop

// for (const item of menu.entries()) {
//   console.log(item);
// }
// // what is menu.entries
// console.log(menu.entries());
// console.log([...menu.entries()]);

// // we can also do the above thing and create a fancy menu using destructuring

// for (const [i, el] of menu.entries()) {
//   console.log(`${i + 1} : ${el}`);
// }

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

///////////////////////////////////////
// Coding Challenge #2

/* 
Let's continue with our football betting app!

1. Loop over the game.scored array and print each player name to the console, along with the goal number (Example: "Goal 1: Lewandowski")
2. Use a loop to calculate the average odd and log it to the console (We already studied how to calculate averages, you can go check if you don't remember)
3. Print the 3 odds to the console, but in a nice formatted way, exaclty like this:
      Odd of victory Bayern Munich: 1.33
      Odd of draw: 3.25
      Odd of victory Borrussia Dortmund: 6.5
Get the team names directly from the game object, don't hardcode them (except for "draw"). HINT: Note how the odds and the game objects have the same property names 😉

BONUS: Create an object called 'scorers' which contains the names of the players who scored as properties, and the number of goals as the value. In this game, it will look like this:
      {
        Gnarby: 1,
        Hummels: 1,
        Lewandowski: 2
      }

// GOOD LUCK 😀
// */

// const game = {
//   team1: 'Bayern Munich',
//   team2: 'Borrussia Dortmund',
//   players: [
//     [
//       'Neuer',
//       'Pavard',
//       'Martinez',
//       'Alaba',
//       'Davies',
//       'Kimmich',
//       'Goretzka',
//       'Coman',
//       'Muller',
//       'Gnarby',
//       'Lewandowski',
//     ],
//     [
//       'Burki',
//       'Schulz',
//       'Hummels',
//       'Akanji',
//       'Hakimi',
//       'Weigl',
//       'Witsel',
//       'Hazard',
//       'Brandt',
//       'Sancho',
//       'Gotze',
//     ],
//   ],
//   score: '4:0',
//   scored: ['Lewandowski', 'Gnarby', 'Lewandowski', 'Hummels'],
//   date: 'Nov 9th, 2037',
//   odds: {
//     team1: 1.33,
//     x: 3.25,
//     team2: 6.5,
//   },
// };

// // 1
// const [players1] = game.players;
// console.log(players1);
// const [, players2] = game.players;
// console.log(players2);

// //2
// const [gk1, ...fieldPlayers1] = players1;
// console.log(gk1, fieldPlayers1);
// const [gk2, ...fieldPlayers2] = players2;
// console.log(gk2, fieldPlayers2);

// //3
// const allPlayers = [...players1, ...players2];
// console.log(allPlayers);

// //4
// const players1Final = [...players1, 'thiago', 'coutiniho', 'perisic'];
// console.log(players1Final);

// //5
// const { team1 = 1, x: draw = 1, team2 = 1 } = game.odds;
// console.log(team1, draw, team2);

// //6
// const printGoals = function () {
//   console.log(game.scored);
//   console.log(
//     `Total number of goals scored  = ${game.scored.length} by the follwing players ${game.scored}`
//   );
//   console.log('done gandu done');
// };
// printGoals(...game.scored);

// //7
// team1 > team2 && console.log('team1 is more likely to win');
// team1 < team2 && console.log('team2 is more likely to win');

//
//
//
//
//
//
//
//
//

// // Data needed for a later exercise
// const flights =
//   '_Delayed_Departure;fao93766109;txl2133758440;11:25+_Arrival;bru0943384722;fao93766109;11:45+_Delayed_Arrival;hel7439299980;fao93766109;12:05+_Departure;fao93766109;lis2323639855;12:30';

// // Data needed for first part of the section
// const restaurant = {
//   name: 'Classico Italiano',
//   location: 'Via Angelo Tavanti 23, Firenze, Italy',
//   categories: ['Italian', 'Pizzeria', 'Vegetarian', 'Organic'],
//   starterMenu: ['Focaccia', 'Bruschetta', 'Garlic Bread', 'Caprese Salad'],
//   mainMenu: ['Pizza', 'Pasta', 'Risotto'],
//   order: function (starterIndex, mainIndex) {
//     return [this.starterMenu[starterIndex], this.mainMenu[mainIndex]];
//   },

//   openingHours: {
//     thu: {
//       open: 12,
//       close: 22,
//     },
//     fri: {
//       open: 11,
//       close: 23,
//     },
//     sat: {
//       open: 0, // Open 24 hours
//       close: 24,
//     },
//   },
//   orderDelivery: function ({
//     time: deliveryTime = 1,
//     starterIndex: starterNumber = 1,
//     mainIndex: mainNumber = 1,
//     address: addressDelivery = 1,
//   }) {
//     console.log(
//       `Order has been received, delivery time is ${deliveryTime}, ${this.starterMenu[starterNumber]} and  ${this.mainMenu[mainNumber]} is the order, to be delivered to  ${addressDelivery}`
//     );
//   },
//   // function to demo how to pass arguements into a function using a spread operator
//   orderPasta: function (ing1, ing2, ing3) {
//     console.log(
//       `Here is your pasta chutiye with ${ing1}, ${ing2}, and ${ing3}! abb khao motu`
//     );
//   },
//   orderPizza: function (mainIngredient, ...otherStuff) {
//     console.log(mainIngredient);
//     console.log(otherStuff);
//     console.log(
//       `Here is your pizza chomu, main ingredient is ${mainIngredient} , and the rest of the shit contains`,
//       ...otherStuff
//     );
//   },
// };
// restaurant.orderDelivery({
//   time: 2230,
//   starterIndex: 2,
//   mainIndex: 2,
//   address: 'goa hai behenchod',
// });

// restaurant.orderDelivery({
//   time: 420,
//   starterIndex: 1,
// });

// // ASSIGNMENT OPERATORS
// // or assignment operator

// const rest1 = {
//   name: 'Dominos',
//   numGuests: 0,
// };
// const rest2 = {
//   name: 'Poppeye',
//   owner: 'Ramesh',
// };

// // OR assignment operator
// // the OR ||= assignment operator assigns a value to a variable if it is FALSEY

// rest1.numGuests ||= '#bug#bug#bug#bug#bug';
// rest2.numGuests ||= 10;
// console.log(rest1);
// console.log(rest2);

// // Nullish assignment operator
// // the NULLISH ??= assignment operator assigns a value to a variable if it is NULLISH
// rest1.numGuests ??= 10;
// rest2.numGuests ??= 10;
// console.log(rest1);
// console.log(rest2);

// // AND assignment operator
// // the AND &&= assignment operator assigns a value to a variable if it is TRUTHY

// rest1.owner &&= 'annonymous';
// rest2.owner &&= 'annonymous';
// console.log(rest1);
// console.log(rest2);

//
//
// the NULLISH COALESCING OPERATOR - ??

// // example using OR operator and solving the bug that if the value is zero, it should not return 10
// restaurant.numGuests = 0;

// const guest = restaurant.numGuests || 10;
// console.log(guest);

// // the nullish coalescean operator works with nullish values just like the OR Operator
// // the nullish values are  - null and undefined
// // nullish value does not inclue 0 or the empty string

// const guestCorrect = restaurant.numGuests ?? 10;
// console.log(guestCorrect);

// //..
// //..
// //..
// //..
// //..
// //..
// //..
// //..
// //

// // SHORT CIRCUITING - using AND / OR OPERATORS
// // Logical operators can use ANY DATA TYPE, and can RETURN ANY DATA TYPE,
// // they are also used for something called short circuiting

// console.log(3 || 'Abhishek');
// // for the OR operator, when we compare two values, if the first value is a TRUTHY value, it will return that immediately - short circuiting for OR operator
// console.log('' || 4);
// console.log('' || 'ASD');
// console.log('ASDF' || '');
// console.log(0 || 3);
// console.log(4 || 0);
// console.log(undefined || 0);
// console.log(undefined || 1);
// console.log(null || 12);
// console.log(
//   null || undefined || undefined || null || '' || 0 || 'HELLO' || 123
// );

// // example using OR operator
// restaurant.numGuests = 23;
// const guests1 = restaurant.numGuests ? restaurant.numGuests : 10;
// console.log(guests1);

// const guests2 = restaurant.numGuests || 10;
// console.log(guests2);

// //
// //
// //
// // SHORT CIRCUIT    - using AND operator &&

// console.log(3 && 'Abhishek');
// // for the AND operator, when we compare two values, if the first value is a FALSEY value, it will return that immediately - short circuiting for AND operator
// // if the first value is TRUTHY then it will keep checking till it reaches a falsey value and return that else, it will return the last thing to be checked

// console.log('' && 4);
// console.log(123 && 'ASD');
// console.log('ASDF' && '');
// console.log(1 && 3);
// console.log(0 && undefined);
// console.log(undefined && 0);
// console.log(undefined && 1);
// console.log(null && 12);
// console.log(
//   null && undefined && undefined && null && '' && 0 && 'HELLO' && 123
// );
// //
// //
// //
// //
// if (restaurant.orderPizza) {
//   restaurant.orderPizza('bacon', 'chicken ham', ' perpperoni');
// }
// const newOrder =
//   null || restaurant.orderPizza
//     ? restaurant.orderPizza('gobhi', 'matar')
//     : null;

// restaurant.orderPizza && restaurant.orderPizza('fish', 'red meat');

// //..
// //..
// //..
// //..// //..
// //..
// //..
// //..// //..
// //..
// //..
// //..// //..
// //..
// //..
// //..
// // Rest Operators and Rest operator parameters

// //..
// //..
// //..
// //..
// // REST OPERATOR FOR RESTRUCTURING

// //..
// //..
// //..
// //..

// restaurant.orderPizza('mushrooms', 'chicken', 'pepperoni');
// restaurant.orderPizza('mushrooms');

// // the rest operator is the oppsite of spread operator , the spread operator takes elements out of the array and the REST operator takes elements and puts them in an Array

// // the spread operator is used on the RIGHT SIde of = to take out elements
// const arr = [1, 2, 3];
// const newArr = [7, 8, 9, ...arr];
// console.log(newArr);

// // but we can use the same syntax as the spread operator ... on LEFT side of the = and this BECOMES The REST OPERATOR

// const [a, b, ...others] = newArr;
// console.log(a, b, others);

// // we can use  ... on both sides of the =
// // example we create a new menu containing all the shit together and store it in a array

// const [focaccia, , garlicBread, ...otherFood] = [
//   ...restaurant.starterMenu,
//   ...restaurant.mainMenu,
// ];
// console.log(focaccia, garlicBread, otherFood);
// // the rest pattern must be the last in restructiring assignment because it does not include the variables or the skipped variables

// //..
// //..
// //..
// //..

// // REST OPERATOR FOR OBJECTS , here the rest of the properties are stored into a NEW OBJECT

// const { sat, ...weekdays } = { ...restaurant.openingHours };
// console.log(sat, weekdays);

// //..
// //..
// //..
// //..
// //..

// // REST operator for FUNCTIONS
// // when we use rest operator in functions then it is called REST ARGUEMENTS

// const add = function (...numbers) {
//   let sum = 0;
//   for (let i = 0; i < numbers.length; i++) {
//     sum += numbers[i];
//   }
//   console.log(sum);
// };
// add(2, 3);
// add(5, 6, 3);
// add(1, 2, 5, 6, 32, 53, 12);

// const x = [20, 30, 50];
// // here we use spread operator to pass the values of the array into the add function, where we takes these as input and put them into an array called numbers

// add(...x);

//..
//..
//..
//..
//..
//..

// The SPREAD OPERATOR - what this does is basically takes out the elements from an array and gives it to you, so you can use it to add data points to an existing array or include data from an aray into a new array
// the spread operator can be used on all ilerables and not just arrays - iterables are  - strings, maps, arrays, sets. BUT NOT ON OBJECTS

// PASSING elements into a function using the spread operator

// const ingredients = [
//   // prompt("Let's make pasta chomu, kya mangta ingredient1?"),
//   // prompt("Let's make pasta chomu, kya mangta ingredient2?"),
//   // prompt("Let's make pasta chomu, kya mangta ingredient3?"),
// ];
// console.log(ingredients);
// // now we call the order pasta function and pass the array into the function as the arguements
// //oldway
// restaurant.orderPasta(ingredients[0], ingredients[1], ingredients[2]);
// //new way using spread operator
// restaurant.orderPasta(...ingredients);

// //basics
// const arr = [1, 2, 3];
// const badNewArray = [7, 8, arr[0], arr[1], arr[2]];
// console.log(badNewArray);

// // syntax of the spread operator is ...
// // if we did not use the spread operator then the newgood array would have an array inside the array and not just the elements of the array

// let goodNewArray = [7, 8, ...arr];
// console.log(goodNewArray);
// // we can also use the spread operator to pass data into functions, when we use spread operator and log the array, then we get all the elements
// console.log(...goodNewArray);

// // using spread operator we want to expand the restaurant menu
// const newMenu = [...restaurant.mainMenu, 'Gnocci'];
// console.log(newMenu);

// // the spread operator does take out the elements from an array but it does not store them in a variable, so we can use this where we have to write the elements seperated by commas
// // the spread operator can be used to create shallow copies of arrays and to merge two arrays together

// // creating a shallow copy of an array
// const mainMenuCopy = [...restaurant.mainMenu];
// console.log(mainMenuCopy);
// // Joining 2 arrays
// const menu = [...restaurant.starterMenu, ...restaurant.mainMenu];
// console.log(menu);

// // example of using spread operator on strings

// const str = 'Abhishek';
// const letters = [...str, '', 'Ho Gaya lodu'];
// console.log(letters);
// console.log(...str);
// // it would not make sense to use spread operator in a temperate literal because it does not expect input seperated by commas, the most likely use of it is 1) PASSING ARGUEMENTS INTO FUNCTIONS 2) MUTATING ARRAYs

// //using the spread operator on Objects - we can use it to make a copy of an old object and add properties to it
// const newRestaurant = {
//   foundedIn: 1998,
//   ...restaurant,
//   founder: 'Naam mai kya rakha hai',
// };
// console.log(newRestaurant);

// // but using spread operator when we create a copy of an OBJECT. so when you change 1 property in the copy, it does NOT change in the original, hence this is better to use that assign method
// const restaurantCopy = { ...restaurant };
// restaurantCopy.name = 'Naya Chutiyapa';

// console.log(restaurant);
// console.log(restaurantCopy);

// // see if things create when you mutate arrays within the object

// restaurantCopy.mainMenu = [...restaurantCopy.mainMenu, 'sasta vadapav'];
// console.log(restaurant);
// console.log(restaurantCopy);

//..
//..
//..
//..
//..
//..
//..
//..
//..
//..

// // Destructuring objects

// const { name, openingHours, categories } = restaurant;
// console.log(name, openingHours, categories);

// //  but what if we want the variable to be called by a new name rather than the name in the object, then we can give it a new variable name by doing this

// const {
//   name: restaurantName,
//   openingHours: hours,
//   categories: tags,
// } = restaurant;
// console.log(restaurantName, hours, tags);

// /// we can also give default values to destructuring the object because if we do not then if we are looking for a property which is not present in the object, an undifenied value is returned
// // hence we should always give default values

// const { menu = [], starterMenu: starters = [] } = restaurant;
// console.log(menu, starters);

// // we need to mutate variables, but it works differently as compared to arrays
// // MUTATING VARIABLES

// let a = 111;
// let b = 222;
// const obj = { a: 23, b: 7, c: 32 };

// // to mutate variables we need to wrap them in parenthesis becasue when we start a line of javascript with { then Javascript expects a code block
// // hence we have to wrap the re structuring of the object in parenthesis

// ({ a, b } = obj);
// console.log(a, b);

// // Re structuring NESTED OBJECTS
// // opening hours in an object inside the object called restaurant, and each each is itself an object too
// // so we want to re strucutre the friday and save it to a variable

// const {
//   fri: { open: o = 1, close: c = 1 },
// } = openingHours;
// console.log(o, c);

//..
//..
//..
//..
//..
//..
//..
//..
//..

//DESTRUCTURING ARRAYs

// const arr = [2, 3, 4];
// const a = arr[0];
// const b = arr[1];
// const c = arr[2];

// /// when you see  [ ] brackets on the left side then javascript knows you mean that you are de structuring the arry
// // also the original array is left untouched
// // while de structuring an array if we want to skip a particular value/positino from the array we leave it as black spot seperated by commas

// const [x, y, z] = arr;
// console.log(x, y, z);

// let [main, , secondary] = restaurant.categories;
// console.log(main, secondary);

// // if we want to switch first and third category, how to do it

// // const temp = main;
// // main = secondary;
// // secondary = temp;

// // console.log(main, secondary);

// // swithcing first and third using DE STRUCTURING
// [main, secondary] = [secondary, main];
// console.log(main, secondary);

// // food ordering because , from a function we can return an array and then immediately de structure it
// //given below we are able to receive two values from a function

// const [starterOrder, mainOrder] = restaurant.order(2, 0);
// console.log(starterOrder, mainOrder);

// // destructuring a nested array is possible, an array inside an array

// const nestedArray = [4, 7, [3, 4]];
// // const [i, , j] = nestedArray;
// // console.log(i, j);

// // but what if we want all the individual values from the array to be stored, then we do de structuring inside of destructuring

// const [i, , [j, k]] = nestedArray;
// console.log(i, j, k);

// // default values while destructuring
// const [p = 1, q = 1, r = 1] = [8, 9];
// console.log(p, q, r);
