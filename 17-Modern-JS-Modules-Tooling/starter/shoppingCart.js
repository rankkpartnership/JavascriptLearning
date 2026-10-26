//
//
// exporting module
//
console.log('exporting module');
//
//
//blocking code to show imported ka import bhi blocking karta hai await mai bhi
console.log('start time pass work');
// await fetch('https://jsonplaceholder.typicode.com/users');
console.log('finished useless timepass fetching ka kaam now will go ahead');
//
//
const shippingCost = 10;
export const cart = [];
export const addToCart = function (product, quantity) {
  cart.push({ product, quantity });
  console.log(
    `${quantity} quantitttttty & ${product} prooooduuuuuuct added to cart `,
  );
};
const totalPrice = 273;
const totalQuantity = 23;

export { totalPrice, totalQuantity as tq };

export default function (product, quantity) {
  cart.push({ product, quantity });
  console.log(
    `${quantity} quantitttttty & ${product} prooooduuuuuuct added to cart `,
  );
}
//
//
//
// lecture 286 starting
//
//
//
