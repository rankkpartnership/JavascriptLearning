const budget = [
  { value: 250, description: 'Sold old TV 📺', user: 'jonas' },
  { value: -45, description: 'Groceries 🥑', user: 'jonas' },
  { value: 3500, description: 'Monthly salary 👩‍💻', user: 'jonas' },
  { value: 300, description: 'Freelancing 👩‍💻', user: 'jonas' },
  { value: -1100, description: 'New iPhone 📱', user: 'jonas' },
  { value: -20, description: 'Candy 🍭', user: 'matilda' },
  { value: -125, description: 'Toys 🚂', user: 'matilda' },
  { value: -1800, description: 'New Laptop 💻', user: 'jonas' },
];

const spendingLimits = {
  jonas: 1500,
  matilda: 100,
};

const getLimit = user => spendingLimits?.[user] ?? 0;

const addExpense = function (value, description, user = 'jonas') {
  // if (!user) user = 'jonas';
  // cause you can add a default parameter in the parameter ka jagah only
  user = user.toLowerCase();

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

  if (value <= getLimit(user)) {
    budget.push({ value: -value, description, user });
    // if PROPERTY NAME IS SAME AS VARIABLE NAME we dont need to to write it
  }
};
addExpense(10, 'Pizza 🍕');
addExpense(100, 'Going to movies 🍿', 'Matilda');
addExpense(200, 'Stuff', 'Jay');
// console.log(budget);

const checkExpenses = function () {
  for (const entry of budget)
    // let lim;
    // if (spendingLimits[el.user]) {
    //   lim = spendingLimits[el.user];
    // } else {
    //   lim = 0;
    // }
    // const limit = spendingLimits?.[entry.user] ?? 0;

    if (entry.value < -getLimit(entry.user)) entry.flag = 'limit';
};
checkExpenses();

console.log(budget);

const logBigExpenses = function (bigLimit) {
  let output = '';
  for (const entry of budget)
    if (entry.value <= -bigLimit)
      output +=
        entry.value <= -bigLimit
          ? `${entry.description.slice(-2)} + ' / '`
          : '';
  //  output += `${entry.description.slice(-2)} + ' / '`;
  // Emojis are 2 chars

  output = output.slice(0, -2); // Remove last '/ '
  console.log(output);
};
//
logBigExpenses(50);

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
