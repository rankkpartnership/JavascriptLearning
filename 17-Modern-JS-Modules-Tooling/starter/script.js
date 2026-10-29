// 'use strict';
//

//
// importing module
console.log('importing module');
//
// import * as shoppingCart from './shoppingCart.js';
// shoppingCart.addToCart('bread', 5);
// console.log(shoppingCart.totalPrice);

import addToCart, { cart } from './shoppingCart.js';
addToCart('pizza', 11);
// addToCart('salmon', 5);
addToCart('bread', 9);
console.log(cart);
//
//
// const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
// const data = await res.json();
// console.log(data);
// console.log('something here execution blocking');
//
//
// const getLastPost = async function () {
//   const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//   const data = await res.json();
//   console.log(data);
//   //
//   return { title: data.at(-1).title, text: data.at(-1).body };
// };
// const getLast = getLastPost();
// console.log(getLast);

// const getLast2 = await getLastPost();
// console.log(getLast2);
//
//
// lect 286 completed
//
//
// iffy function gandu again
// now declaring this as a functional declration
//

// const shoppingcart3 = function(position){
//     await fetch(`https://jsonplaceholder.typicode.com/posts[s://]`)

// }
const shoppingCart2 = (function () {
  const cart = [];
  const shippingCost = 10;
  const totalPrice = 273;
  const totalQuantity = 23;

  const addToCart = function (product, quantity) {
    cart.push({ product, quantity });
    console.log(
      `${quantity} quantitttttty & ${product} prooooduuuuuuct added to cart, but also we want to see more of the data access that has been downloaded  `,
    );
  };
  const orderStock = function (product, quantity) {
    cart.push({ product, quantity });
    console.log(
      `${quantity}  ${product} ordered from supplier yeh bhi dekho bc `,
    );
  };
  return {
    addToCart,
    cart,
    totalPrice,
    totalQuantity,
  };
})();
shoppingCart2.addToCart('pizza', 11);
//
shoppingCart2.addToCart('bread', 9);
console.log(shoppingCart2);
//
//
// lect 286 completed
//
// keep going lect 287 coming up
//
//
// keep going bro
//
//
// learning common JS is super pimp
// so export is a keyword which returns an object in commonJS
//
// EXPORT
// export.addtoCart = function(product, quantity) {
//     cart.push({ product, quantity });
//     console.log(
//       `${quantity} quantitttttty & ${product} prooooduuuuuuct added to cart, but also we want to see more of the data access that has been downloaded  `,
//     );
//   };
// //
// // IMPORT uses .require() function uska use karne ko
// //
// // IMPORT
// const {addToCart} = require('./shoppingCart.js');
//
// lect 287 completed
// keep going buddy one step at a time
//
// lect 288 starting
//
// The default interactive shell is now zsh.
// To update your account to use zsh, please run `chsh -s /bin/zsh`.
// For more details, please visit https://support.apple.com/kb/HT208050.
// Abhisheks-MacBook-Pro:JavaScript-Course abhishek$ ls
// 01-Fundamentals-Part-1          08-Behind-the-Scenes            15-Mapty
// 02-Fundamentals-Part-2          09-Data-Structures-Operators    16-Asynchronous
// 03-Developer-Skills             10-Functions                    17-Modern-JS-Modules-Tooling
// 04-HTML-CSS                     11-Arrays-Bankist               18-forkify
// 05-Guess-My-Number              12-Numbers-Dates-Timers-Bankist CHEM HTML
// 06-Modal                        13-Advanced-DOM-Bankist         README.md
// 07-Pig-Game                     14-OOP                          course-material-v2
// Abhisheks-MacBook-Pro:JavaScript-Course abhishek$ cd 17-Modern-JS-Modules-Tooling/
// Abhisheks-MacBook-Pro:17-Modern-JS-Modules-Tooling abhishek$ ls
// final   starter
// Abhisheks-MacBook-Pro:17-Modern-JS-Modules-Tooling abhishek$ cd starter
// Abhisheks-MacBook-Pro:starter abhishek$ ls
// TEST1           clean.js        index.html      script.js       shoppingCart.js
// Abhisheks-MacBook-Pro:starter abhishek$ cd TEST1/
// Abhisheks-MacBook-Pro:TEST1 abhishek$ ls
// index.html      script.js
// Abhisheks-MacBook-Pro:TEST1 abhishek$ touch mapTy.js Bankist.js
// Abhisheks-MacBook-Pro:TEST1 abhishek$ ls
// Bankist.js      index.html      mapTy.js        script.js
// Abhisheks-MacBook-Pro:TEST1 abhishek$ rm Bankist.js
// Abhisheks-MacBook-Pro:TEST1 abhishek$ ls
// index.html      mapTy.js        script.js
// Abhisheks-MacBook-Pro:TEST1 abhishek$ mv mapTy.js ../
// Abhisheks-MacBook-Pro:TEST1 abhishek$ ls
// index.html      script.js
// Abhisheks-MacBook-Pro:TEST1 abhishek$ cd ..
// Abhisheks-MacBook-Pro:starter abhishek$ ls
// TEST1           clean.js        index.html      mapTy.js        script.js       shoppingCart.js
// Abhisheks-MacBook-Pro:starter abhishek$ rmdi

// key words for commonJS - cd , cd .. , ls , rm , touch , mkdir , mv , rmdir, - flat , using terminal
//
// good learning bro
// keep going
// first NPM lesson
// you got this
// bigMO
//
// lect 289 starting
//
// import cloneDeep from './node_modules/lodash-es/cloneDeep.js';
import cloneDeep from 'lodash-es';
const state = {
  cart: [
    { product: 'pizza', quantity: 11 },
    { product: 'bread', quantity: 9 },
  ],
  user: { loggedIn: true },
};
const stateClone = Object.assign({}, state);
const stateDeepClone = cloneDeep(state);
state.user.loggedIn = true;
console.log(stateClone);
//
console.log(stateDeepClone);
//
// we understood how to use npm to make json file and get node modules but we should
// NEVER include it in our file library cause we can always download it from anywhere
// samaj ja launde
// but you got to make sure you got working file on board
//
// lect 290 startubg
//
// aur behenchod abb more lode lagge cause,
// now we are downloading developper dependencies and then we use npm to manage it
// and the way we manage it is using a bit of javascript but also learning basics of command line
// so now since using npm we downloaded parcel but only locally and not globally
// there are two opetions for us to use pracel npx or npm scripts
// understand both bhosidike, gana bajana hai toh tongue twister seekhna padta hai,
// shayar bane ke liya kayar banna chodna padta hai
// keep going bro
// learning parcel to load scripts together to share live states in different files is pimp
// cause thats how users retain data and we dont let our code break
// also new chutiyap called hot, which is like an await of a return and we can have it refresh like
// a mini js block on the page
// like keeping a user logged in while refresh
// naya gand masti but you got to learn the language to become the shakespeare of creating rankk
// just you man,
// one last fight
//
//
// lect 290 fucking parcels
//
//
console.log('behendchod live server bana diya');
//
if (module.hot) {
  module.hot.accept('module hot accepted ka string');
}
//
//
//
console.log('behenchod live build kar liya parcel ko');
//
//
//
// lect 290 completed fully with module hot and module hot accept
//
//
// lect 291 coding copying
// learning two things
// it transpiles our code
// parcel uses babel and does a lot of transpiling for us
// but we need to be able to add lot of broad overview is that babel changes syntax to get it for old javascript syntax
// but we have babel which uses modules and different level of changes
// like experimental
// or how classes works
// but array ka full list or should we just import only that we need
// or should we import the full shizz
// toh remember babel does the converting but still there are some mid level problems
// syntax change karta hai but kuch naya implementation nahi karta hoga
// jaise promises
// ya array ka find function
// that is why we have to keep updating our import list so that our code does not break
// remember what market share you are taking into account for handling all this shizz
// but we use different additions to add these important things to enable us to transpile our entire code
// so shit like this ..
//
//
//
class Person {
  greeting = 'Hey';
  construction(name) {
    this.name = name;
    console.log(`${this.name} and greeting bhi benchod ${this.greeting}`);
  }
}
const prasad = new Person('Prasad');
//
console.log('Prasad' ?? Null);
//
console.log(cart.find(el => el.quantity >= 2));
// even promise is not transpiled by babel therfore we have to import another library
Promise.resolve('Test').then(x => console.log(x));
//
// import 'core-js/stable/array/find';
// import 'core-js/stable/promise'
import 'core-js/stable';
//
//
//
//
// but to really conver it backto  old shizz you call it polifilling
// so we import this shizz to do polifilling
// and remember shit like this will keep updating
import 'regenerator-runtime/runtime';
//
// lect 291 completed understood babel and polifilling and transpiling
// it is a repeat mechanism
// muscle memory keep going buddy
// you can be the greatest
// you can be the best
// lect 292 starting
//
//
//
//
//
// lect 292 starting
//
//
// lect 294 starting
//
//
