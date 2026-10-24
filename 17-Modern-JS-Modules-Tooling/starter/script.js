'use strict';
//
// importing module
console.log('importing module');
//
// import * as shoppingCart from './shoppingCart.js';
// shoppingCart.addToCart('bread', 5);
// console.log(shoppingCart.totalPrice);

import add, { cart } from './shoppingCart.js';
add('pizza', 2);
add('salmon', 5);
add('eggs', 7);
console.log(cart);
//
//
// const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
// const data = await res.json();
// console.log(data);
// console.log('something here execution blocking');
//
//
const getLastPost = async function () {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  const data = await res.json();
  console.log(data);
  //
  return { title: data.at(-1).title, text: data.at(-1).body };
};
const getLast = getLastPost();
console.log(getLast);

const getLast2 = await getLastPost();
console.log(getLast2);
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
shoppingCart2.addToCart('apple', 2);
//
shoppingCart2.addToCart('banana', 7);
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
