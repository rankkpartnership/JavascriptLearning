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
