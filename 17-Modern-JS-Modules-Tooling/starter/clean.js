"use strict";
//
const budget = Object.freeze([
  { value: 250, description: "Sold old TV 📺", user: "jonas" },
  { value: -45, description: "Groceries 🥑", user: "jonas" },
  { value: 3500, description: "Monthly salary 👩‍💻", user: "jonas" },
  { value: 300, description: "Freelancing 👩‍💻", user: "jonas" },
  { value: -1100, description: "New iPhone 📱", user: "jonas" },
  { value: -20, description: "Candy 🍭", user: "matilda" },
  { value: -125, description: "Toys 🚂", user: "matilda" },
  { value: -1800, description: "New Laptop 💻", user: "jonas" },
]);

const spendingLimits = Object.freeze({
  jonas: 1500,
  matilda: 100,
});
// spendingLimits.jay = 200;
console.log(spendingLimits);

const getLimit = (limit, user) => limit?.[user] ?? 0;

//
// pure function
const addExpense = function (
  state,
  limits,
  value,
  description,
  user = "jonas",
) {
  // if (!user) user = 'jonas';
  // cause you can add a default parameter in the parameter ka jagah only
  const cleanUser = user.toLowerCase();

  // let lim;
  // if (spendingLimits[user]) {
  //   lim = spendingLimits[user];
  // } else {
  //   lim = 0;
  // }
  // the code above checks if there is a user then adds the expense if user exists
  // if user doesnt exist then that user's limit is set to zero and they cannot record an expense
  // we use a ternary operator rahter than a nested if else loop
  // const limit = spendingLimits[user] ? spendingLimits[user] : 0;
  // but we can use optional chaining also , optional chaining ?. and ?? if it is true it returns full value else undefined
  // const limit = getLimit(user);

  return value <= getLimit(limits, cleanUser)
    ? [...state, { value: -value, description, user: cleanUser }]
    : state;
  // budget.push({ value: -value, description, user : cleanUser });
  // if PROPERTY NAME IS SAME AS VARIABLE NAME we dont need to to write it
};

//
//
const addNewBudget1 = addExpense(budget, spendingLimits, 10, "Pizza 🍕");
console.log(addNewBudget1);
const addNewBudget2 = addExpense(
  addNewBudget1,
  spendingLimits,
  100,
  "Going to movies 🍿",
  "Matilda",
);
console.log(addNewBudget2);
const addNewBudget3 = addExpense(
  addNewBudget2,
  spendingLimits,
  200,
  "Stuff",
  "Jay",
);
// console.log(budget);
//

//
// another pure funciton, cause it doesnt mutate shizz
// pure function is pimp cause you have plans for react and node and angular and nodejs
//
// pure function below
const checkExpenses = (state, limits) =>
  state.map((entry) =>
    entry.value < -getLimit(limits, entry.user)
      ? { ...entry, flag: "limit" }
      : entry,
  );

// for (const entry of addNewBudget3)
//   // let lim;
//   // if (spendingLimits[el.user]) {
//   //   lim = spendingLimits[el.user];
//   // } else {
//   //   lim = 0;
//   // }
//   // const limit = spendingLimits?.[entry.user] ?? 0;

//   if (entry.value < -getLimit(limits, user)) entry.flag = 'limit';
const finalBudget = checkExpenses(addNewBudget3, spendingLimits);

console.log(finalBudget);

const logBigExpenses = function (state, bigLimit) {
  const bigExpenses = state
    .filter((entry) => entry.value <= bigLimit)
    .map((entry) => entry.description.slice(-2))
    .join(" / ");
  // .reduce((str, cur) => `${str} / ${cur.description.slice(-2)} , `, '');
  console.log(bigExpenses);
  // let output = '';
  // for (const entry of budget)
  //   if (entry.value <= -bigLimit)
  //     output +=
  //       entry.value <= -bigLimit
  //         ? `${entry.description.slice(-2)} + ' / '`
  //         : '';
  // //  output += `${entry.description.slice(-2)} + ' / '`;
  // // Emojis are 2 chars
  // output = output.slice(0, -2); // Remove last '/ '
  // console.log(output);
};
//
logBigExpenses(finalBudget, 500);

//
// lect 293 starting
// keep going buddy
//
// lect 293 completed
// ternary operator
// optional chaining
//
// declarative coding
// no if else

//
//
// lect 294 starting
//
// ben chod lecture 295 bhi complete ho gaya
// cleaned code remembered arrays
// completed section
// just for kicks
console.log("lecture 295 completed");
//
// RANKK Github claude AI login all compeleted
// Start setting up AI Power and integrating it all together
// All the best budy
// removed old prasad repositary too
// fuck it is all about to start now
//
