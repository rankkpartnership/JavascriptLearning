'use strict';
// this has to be the first line of the code to activate strict mode, if there is any other line of code before this then it will not work
// comments are allowed but NO CODE


// you can also use strict mode for a particular block or a function but it does not make sense to do that, hence we should always use it for the entire script.

//strict mode does 2 major things, one it  forbids us from doing certain things and two, sctrict mode helps us see visible errors in developer console

// strict mode does not allow certain restricted words to be used for naming variables. we cannot do const private, const interface, its the same logic that we cannot name a variable IF


//FUNCTION TOPIC 
/*
function loggertimepass() {
    console.log('time pass posting')
}

loggertimepass()
loggertimepass()

function shandy(beer, cocacola) {
    console.log(beer, cocacola);
    const shandyDrink = `Everyone drinks ${beer} and everyone hates ${cocacola}`;
    return shandyDrink;
    console.log(shandyDrink);
}
shandy(222222, 9999);
const drinkType = shandy(12, 34);
console.log(drinkType);
*/




// FUNCTION TYPE VARIATIONS

/*
//USING THIS METHOD OF FUNCTIONS IS CALLED FUNCTION DECLARATION
//when you use function declaration, then you can call the function even before it is declared in the code,
function ageCal1(birthYear) {
    console.log(birthYear);
    return 2022 - birthYear;
}

const currentAgeE1 = ageCal1(1991);
console.log(currentAgeE1);


//FUNCTION EXPRESSION
//here in this method, we cannot call the function before it is initialized!!
// we should try and use this, so that when we code we can write all the functions on the top of the code and then call them throughout. but it makes your code more structured.

const ageCal2 = function (birthYear1) {
    return 2022 - birthYear1;
}
const currentAgeE2 = ageCal2(1992);
console.log(currentAgeE1, currentAgeE2);

// ARROW FUNCTION - This is a special type of FUNCTION EXPRESSION, its a smaller way to write a function

const ageCal3 = birthYear2 => 2021 - birthYear2;
const currentAgeE3 = ageCal3(1993);
console.log(currentAgeE3);

// this is easier to use when you have one parameter and basically one direct operation to perform, the time you start adding parameters, it gets more complex..

// when you add lines of code and multiple operations which are being calculated, the arrow function format also changes and you have to explicitly code RETURN

const ageCal4 = birthdYear3 => {
    const currentAgeE4 = 2022 - birthdYear3;
    const retirement = 65 - currentAgeE4;
    return retirement;
}
const arrowFunctionDemo = ageCal4(1994);
console.log(` returement ke liye itne saal bahi ${arrowFunctionDemo}`);

// if you have more parameters than 1, then you need to wrap the parameters in parathesis

const ageCal5 = (birthdYear4, firstName) => {
    const currentAgeE5 = 2022 - birthdYear4;
    const retirement = 65 - currentAgeE5;

    return `Retirement age is 65, ${firstName} will retire in ${retirement}`;
}
const arrowFunctionDemo1 = ageCal5(1995, 'Potty');
console.log(ageCal5(1995, 'Potty Use'));
*/



// FUNCTION CODING CHALLENGE

/*
const dolphinsScore1 = 85;
const dolphinsScore2 = 54;
const dolphinsScore3 = 41;
const koalasScore1 = 23;
const koalasScore2 = 34;
const koalasScore3 = 27;


function calcAvg(score1, score2, score3) {
    const Avg1 = ((score1 + score2 + score3) / 3);
    // console.log(Avg1);
    return Avg1;
}

function checkWinner(dolphinsAvg, koalasAvg) {
    if (dolphinsAvg > koalasAvg) {
        if (dolphinsAvg > koalasAvg * 2) {
            return console.log('Dolphins are the winners')
        }
        else {
            return (console.log('No one Wins!! LOSERS'))
        }
    }
    else {
        if (koalasAvg > dolphinsAvg * 2) {
            return console.log('koalas won the shizz')
        }
        else {
            return console.log('No one Wins!! Losers2')
        }
    }
}

function checkWinner2(dolphinsAvg, koalasAvg) {
    if (dolphinsAvg >= koalasAvg && dolphinsAvg >= (koalasAvg * 2)) {
        return console.log('dolphins won biteches')
    }
    else if (koalasAvg >= dolphinsAvg && koalasAvg >= (dolphinsAvg * 2)) {
        return console.log('koalas are victorious bitches')
    }

    else if (koalasAvg > 0 && dolphinsAvg > 0) {
        return console.log('No one Wins GAANDU')
    }
}

//return (console.log('useless'));


const calculateAvergae = (score1, score2, score3) => {
    const arrowAverage = ((score1 + score2 + score3) / 3);
    // console.log(arrowAverage);
    return arrowAverage;
}

const dolphinsAvg1 = calcAvg(dolphinsScore1, dolphinsScore2, dolphinsScore3);
console.log(dolphinsAvg1);

const koalasAvg1 = calcAvg(koalasScore1, koalasScore2, koalasScore3);
console.log(koalasAvg1);

const dolphinsAvg2 = calculateAvergae(dolphinsScore1, dolphinsScore2, dolphinsScore3);
console.log(dolphinsAvg2);

const koalasAvg2 = calculateAvergae(koalasScore1, koalasScore2, koalasScore3);
console.log(koalasAvg2);

const winner = checkWinner(dolphinsAvg1, koalasAvg1);
console.log(`${winner} `);

const winner2 = checkWinner2(dolphinsAvg2, koalasAvg2);
console.log(winner2);
*/


// ARRAY DATA STRUCTURES


/*
const friend = ['micheal', 'Rohan', 'parrot'];
console.log(friend);

const friend1 = new Array('zone1', 'zone2', 'zone3,')
console.log(friend1);

console.log(friend1[2]);
console.log(friend.length);
console.log(friend[friend.length - 1]);

// .length is a property . this is related to objects and will be explained later. yo mofoz

// for an array when we use console log then we dont have to write a number for the array we can write an expression and it will be calculated
// understand the difference between statement and expression. in paranthesis we can put an expression and not a statement

friend1[2] = 'GANDU';
console.log(friend1[2]);
console.log(friend1);

// only primitive values are immuatable . ARRAYS are not PRIMITIVE values hence can be mutated or changed
// this is cause we defined the array with const and const values cannot be changed. hence the question how can a const value be mutated.
// arrays are not primitive values hence even though declared with const, they can be mutated.

// though we can assign new values in an array, we can mutate individual values from the array.. BUT WHAT WE CANNOT DO IS REPLACE THE ENTIRE ARRAY with a new array. IF we try this, an ERROR/ BUG should be displayed. Assignment to const variable
// you can also add an ARRAY Inside an ARRAY

const friend2 = ['abe', 'mahagandu', 2022 - 19, friend];
console.log(friend2);

// we cannot do operations with arrays . Like you cannot do array +10. When you do + 10 what is does is, it converts the entire array to a sring and then added 10s then as the last spot on the last cell of  the ARRny wayy

const ageCal2 = function (birthYear1) {
    return 2022 - birthYear1;
}
const arrrayTest = [ageCal2(friend[0]), ageCal2(friend[1]), ageCal2(friend[4])];
console.log(arrrayTest);
*/

//ARRAY METHODS ARE  BASICALLY LIKE ARRAY METHODS WHICH ARE PREDEFINED IN JAVASCRIPT
// COUNTLESS ARRAY METHODS
// ENTIRE SECTION ON ARRAYS THATS HOW IMPORTANT THEY ARE
// WE SHOULD GET USED TO USING METHODS WITH ARRAYS

/*
const friend = ['micheal', 'Rohan', 'parrot'];
console.log(friend);

//PUSH METHOD ADDS ELEMENTS TO THE END OF THE ARRAY
friend.push('BADA GANDU');

//push is basically a function that we call but it is only used when attached to the ARRAY
console.log(friend.length);
console.log(friend);

//since push is a function it can also return somthing

const newFriendLength = friend.push('maha gandu');
console.log(newFriendLength);

// method to add elements to the start of the ARRAY

friend.unshift('sabse bada gandu');
console.log(friend);

// unshift method also returns the length of the array, as it also works like a FUNCTION

// to remove elements we use POP method , POP will remove the last element of the ARRAY

const removefriend1 = friend.pop();
const removefriend2 = friend.pop();
console.log(friend);
console.log(removefriend1, removefriend2);

// pop returns the REMOVED ELEMENT, it DOES NOT return the length

// SHIFT is to remove the first element of the array

friend.shift();
console.log(friend);

//indexOf is a function which returns the position of that particular element in the array. The index number basically of sorts
//  if the element is not present in the ARRAY then it will return a -1 indicating it is false. and not present in the array

console.log(friend.indexOf('parrot'));


// includes method just checks the array if the element is there, then it returns TRUE and if it is not there then will return FALSE
// includes does a  STRICT EQUALITY check

console.log(friend.includes('Rohan'));
console.log(friend.includes('GAANDU'));

// includes does a  STRICT EQUALITY check

friend.push(23);
console.log(friend.includes('23'));

if (friend.includes(23)) {
    console.log('bohot sahi lodu')
}


// coding CHALLENGE

/*
Steven is still building his tip calculator, using the same rules as before: Tip 15% of the bill if the bill value is between 50 and 300, and if the value is different, the tip is 20%.

1. Write a function 'calcTip' that takes any bill value as an input and returns the corresponding tip, calculated based on the rules above (you can check out the code from first tip calculator challenge if you need to). Use the function type you like the most. Test the function using a bill value of 100.
2. And now let's use arrays! So create an array 'bills' containing the test data below.
3. Create an array 'tips' containing the tip value for each bill, calculated from the function you created before.
4. BONUS: Create an array 'total' containing the total values, so the bill + tip.

TEST DATA: 125, 555 and 44

HINT: Remember that an array needs a value in each position, and that value can actually be the returned value of a function! So you can just call a function as array values (so don't store the tip values in separate variables first, but right in the new array) 😉

GOOD LUCK 😀
*/


/*
const calcTip = function (bill) {
    return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
}
// const calcTip = bill => bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;

const bills = [125, 55, 44];
const tips = [calcTip(125), calcTip(55), calcTip(44)];
const totals = [bills[0] + tips[0], bills[1] + tips[1], bills[2] + tips[2]];
console.log(bills);
console.log(tips);
console.log(totals);

*/

// IMPORTANT SHIT CALLED OBJECTS
// ITS ANOTHER DATA STRUCTURE
// LIKE ARRAYS BUT IN THIS TYPE OF DATA STRUCTURE YOU CAN IDENTIFY THE THINGS THAT ARE STORED INSIDE

// CHIECK THIS OUT

///////////////////////////////////////
// Dot vs. Bracket Notation

/*
const jonas = {
    firstName: 'Jonas',
    lastName: 'Schmedtmann',
    age: 2037 - 1991,
    job: 'teacher',
    friends: ['Michael', 'Peter', 'Steven']
  };
  console.log(jonas);

  console.log(jonas.lastName);
  console.log(jonas['lastName']);

  const nameKey = 'Name';
  console.log(jonas['first' + nameKey]);
  console.log(jonas['last' + nameKey]);

  // console.log(jonas.'last' + nameKey)

  const interestedIn = prompt('What do you want to know about Jonas? Choose between firstName, lastName, age, job, and friends');

  if (jonas[interestedIn]) {
    console.log(jonas[interestedIn]);
  } else {
    console.log('Wrong request! Choose between firstName, lastName, age, job, and friends');
  }

  jonas.location = 'Portugal';
  jonas['twitter'] = '@jonasschmedtman';
  console.log(jonas);

  // Challenge
  // "Jonas has 3 friends, and his best friend is called Michael"
  console.log(`${jonas.firstName} has ${jonas.friends.length} friends, and his best friend is called ${jonas.friends[0]}`);

  */
///////////////////////////////////////


/*
const torduo = ['abcd', 'wxyz', 2022 - 1991, ' coder', ['ola', 'bola', 'cocacola']];

// in an object you can have a key to define the data inside the oject
// object is created using curly brackets
// an object can have KEY VALUE PAIRS

const toerduo2 = {
    firstName: 'aabcd',
    lastName: 'wwxyz',
    birthYear: 1991,
    profession: 'coder',
    friends: ['ola', 'bola', 'cocacola'],
    hasDriverLicence: true,
    calcAge: function () {
        return 2022 - this.birthYear;
        // this little shit above 2 lines of code is ALMOST the same way, we write a normal function which was
        // const calcAge = function(birthYEar){
        //       return 2022 -birthYear;}
        // this is a FUNCTION DECLARATION HENCE WILL NOT WORK INSIDE THE OBJECT
        // INSIDE THE OBJECT ONLY FUNCTION EXPRESSIONS WORK
    }
}

/*
A METHOD IS ALSO A PROPERTY BUT IT HAS A FUNCTION VALUE
SO A LOT OF TYPES OF VALUES CAN BE STORED IN THE PROPERTY OF AN OBJECT - Number, BOOLEAN , FUNCTION , EXPRESSION , STRING , ARRAY VALUE
*/

/*
console.log(toerduo2.calcAge(1991));
console.log(toerduo2['calcAge'](1991));

//these are two different ways to access the property of an object
// dot notation and braket notation
// when you use braket notation it checks the string value input to if the object has any corresponding methods and returns the property

console.log(toerduo2.calcAge());

// BUT WE ARE PASSING 1991 AGAIN HARDCODED WHICH IS NOT A GOOD THING TO DO
// HENCE TO USE A VARIABLE THAT IS DEFINED IN THE OBJECT ITSELF USE IS 'THIS' KEYWORD
// REMEMBER THIS PHRASE - THE 'THIS' KEYWORD IS BASICALLY EQUAL TO THE OBJECT ON WHICH IT IS CALLED
// or - THE 'THIS' KEYWORD IS EQUAL TO THE OBJECT CALLING THE METHOD

*/



/*
const toerduo2 = {
    firstName: 'aabcd',
    lastName: 'wwxyz',
    birthYear: 1991,
    profession: 'coder',
    friends: ['ola', 'bola', 'cocacola'],
    hasDriverLicence: false,
    challenge: function () {
        if (this.hasDriverLicence === true) {
            return 'a';
        }
        else {
            return 'no';
        }
    },
    calcAge: function () {
        this.age = 2022 - this.birthYear;
        return this.age;
    },
    summary: function () {
        console.log(this.firstName);
        console.log(this.lastName);
        console.log(this.age);
        console.log(this.friends);
        console.log(`${this.firstName} is a ${this.calcAge()} year old oldie, and is a ${this.profession} and ${this.challenge()} drivers licence`);
        console.log(`${this.firstName} is a ${this.calcAge()} year old oldie, and is a ${this.profession} and ${this.hasDriverLicence ? 'a' : 'no'} drivers licence`);
        // using ternary operator is very important, see the difference here about how the change is happening that I am able to execute the expression without having to create an alternate method
        return;
    }
}
console.log(toerduo2.calcAge());
console.log(toerduo2.challenge());
console.log(toerduo2.summary());

// ARRAYS ARE OBJECTS BUT SPECIAL KIND OF OBJECTS. HENCE THEY HAVE PREDEFINED METHODS THAT WE USE ON ARRAYS TO EXTRACT DATA

*/


// Coding Challenge #3

/*
Let's go back to Mark and John comparing their BMIs! This time, let's use objects to implement the calculations! Remember: BMI = mass / height ** 2 = mass / (height * height). (mass in kg and height in meter)

1. For each of them, create an object with properties for their full name, mass, and height (Mark Miller and John Smith)
2. Create a 'calcBMI' method on each object to calculate the BMI (the same method on both objects). Store the BMI value to a property, and also return it from the method.
3. Log to the console who has the higher BMI, together with the full name and the respective BMI. Example: "John Smith's BMI (28.3) is higher than Mark Miller's (23.9)!"

TEST DATA: Marks weights 78 kg and is 1.69 m tall. John weights 92 kg and is 1.95 m tall.

GOOD LUCK 😀

*/

// coding challenege

/*

const mark = {
    firstNAme: 'Mark Lodu',
    lastName: 'Chand',
    weight: 78,
    height: 1.69,
    calcBMI: function () {
        this.bmi = (this.weight) / (this.height ** 2);
        return this.bmi;
    }
}
const john = {
    firstNAme: 'john Lodu',
    lastName: 'Chandu',
    weight: 92,
    height: 1.95,
    calcBMI: function () {
        this.bmi = (this.weight) / (this.height ** 2);
        return this.bmi;
    }
}
const bmiComp = function () {
    if (mark.calcBMI > john) {
        return `${mark.firstNAme}'s BMI is higher which is ${mark.calcBMI()} and ${john.firstNAme}'s is ${john.calcBMI()}`
    }
    else {
        return `${john.firstNAme}'s BMI is higher which is ${john.calcBMI()} ${mark.firstNAme}'s BMI is ${mark.calcBMI()}`
    }
}

console.log(bmiComp());

*/

// for loop and while loop is one of the most important shizz
// so when we need to create a look and it will run it over and over again untill we tell it to stop

/*
console.log('i go to gym rep 1')
// for loop keeps running while condition is TRUE
for (let a = 1; a < 11; a++) {
    console.log(`gandu gym gandu ${a}`)
}
*/

/*
const torduo = ['abcd', 'wxyz', 2022 - 1991, ' coder', ['ola', 'bola', 'cocacola']];
for (let i = 0; i < torduo.length; i++) {
    console.log(torduo[i], typeof torduo[i]);
}

const potty1 = [];
for (let b = 0; b < torduo.length; b++) {
    potty1.push(typeof torduo[b])
    // filling array
    // potty1[b] = typeof torduo[b];
}
console.log(potty1)

const years = [1991, 2001, 1969, 2020];
const age = [];

for (let i = 0; i < years.length; i++) {
    age.push(2022 - years[i]);
}
console.log(age);

// two important statements in for and while look is  1) continue 2) break
// continue is to exit the current iteration of the lopp and proceed to the next one
// break is used to completely terminate the whole loop

*/




/*
const torduo = ['abcd', 'wxyz', 2022 - 1991, ' coder', ['ola', 'bola', 'cocacola']];
for (let i = 0; i < torduo.length; i++) {
    console.log(torduo[i], typeof torduo[i]);
}

console.log('-----------strings lodu------------ continue')
const potty1 = [];
for (let b = 0; b < torduo.length; b++) {
    if (typeof torduo[b] !== 'string') continue;
    potty1.push(typeof torduo[b])
    // filling array
    // potty1[b] = typeof torduo[b];
}
console.log(potty1)


console.log('-----------number loduchand------------ break')

const potty2 = [];
for (let b = 0; b < torduo.length; b++) {
    if (typeof torduo[b] === 'number') break;
    potty2.push(typeof torduo[b])
    // filling array
    // potty1[b] = typeof torduo[b];
}
console.log(potty2, torduo);



*/

/*
const torduo = ['abcd',
    'wxyz',
    2022 - 1991,
    'coder',
    ['ola', 'bola', 'cocacola']
];
for (let i = torduo.length - 1; i >= 0; i--) {
    console.log(typeof torduo[i]);
    console.log(i, torduo[i]);
}

for (let exercise = 1; exercise < 4; exercise++) {
    console.log(`----------exercise chomu ${exercise}`)
    for (let rep = 1; rep < 5; rep++) {
        console.log(`---------- exercise ${exercise} ka rep gobar rep ${rep}`);
    }

}

*/

// while loop example
/*

const proAth = ['abcd', 'wxyz', 2022 - 1991, ' coder', ['ola', 'bola', 'cocacola']];
for (let exercise = 1; exercise < 4; exercise++) {
    console.log(`----------exercise chomu ${exercise}`);
    for (let rep = 1; rep < 5; rep++) {
        console.log(`---------- exercise ${exercise} ka rep gobar rep ${rep}`);
    }


    // WHILE loop will run because the condition is true
    let rep = 1;
    while (rep <= 10) {
        console.log(`---------- exercise ${exercise} ka rep gobar rep ${rep}`);
        rep++;
    }

    // a while loop can be used for a larger variety of situations

*/


/*

for (let i = 0; i < 6; i++) {
    console.log(`----- Lifting weights and doing kaam ${i}`)
}
let dice = Math.trunc(Math.random() * 6) + 1;
console.log(dice);

while (dice !== 6) {
    console.log(`you rolled a ${dice}`);
    dice = Math.trunc(Math.random() * 6) + 1;
    if (dice === 6) { console.log('you rolled a 6, the loop is about to exit') }
}
*/


//CODING CHALLENGE 4


// Coding Challenge #4

/*
Let's improve Steven's tip calculator even more, this time using loops!

1. Create an array 'bills' containing all 10 test bill values
2. Create empty arrays for the tips and the totals ('tips' and 'totals')
3. Use the 'calcTip' function we wrote before (no need to repeat) to calculate tips and total values (bill + tip) for every bill value in the bills array. Use a for loop to perform the 10 calculations!

TEST DATA: 22, 295, 176, 440, 37, 105, 10, 1100, 86 and 52

HINT: Call calcTip in the loop and use the push method to add values to the tips and totals arrays 😉

4. BONUS: Write a function 'calcAverage' which takes an array called 'arr' as an argument. This function calculates the average of all numbers in the given array. This is a DIFFICULT challenge (we haven't done this before)! Here is how to solve it:

  Steven is still building his tip calculator, using the same rules as before: Tip 15% of the bill if the bill value is between 50 and 300, and if the value is different, the tip is 20%.
GOOD LUCK 😀
*/

const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tips = [];
const totals = [];
const calcTip = function (bills) {
    if (bills < 300 && bills > 15) {
        const tip = ((bills * 15) / 100);
        return tip;
        console.log(tip);
    }
    else {
        const tip = ((bills * 20) / 100);
        return tip;
        console.log(tip);
    }
}
// console.log(calcTip(bills[7]));

for (let i = 0; i <= bills.length; i++) {
    tips[i] = calcTip(bills[i]);
    totals[i] = tips[i] + bills[i];

}
// console.log(tips, totals);




const test1 = [10, 20, 30];
const calcAverage = function (arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
        //the above is another way of writing sum = sum + arr[i]
        //sum = sum + arr[i];
        //console.log(sum);
    }
    return sum / arr.length;
}
console.log(calcAverage(test1));







/*
const average = (total2(arr)) / arr.length;
console.log(average)


const calcAverage = function () {
    for (let i = 0; i <= arr.length; i++) {
    }
}
*/
