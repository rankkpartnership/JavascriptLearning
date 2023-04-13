// // Remember, we're gonna use strict mode in all scripts now!
// 'use strict';

// const x = '23';
// const calcAge = birthYear => 2022 - birthYear;

// console.log(x);
// console.log('godi');
// console.log(calcAge(1992));

// BUG CODING EXAMPLE

// PROBLEM 1:
// We work for a company building a smart home thermometer. Our most recent task is this: "Given an array of temperatures of one day, calculate the temperature amplitude. Keep in mind that sometimes there might be a sensor error."

// 1) Understanding the problem
// - What is temp amplitude? Answer: difference between highest and lowest temp
// - How to compute max and min temperatures?
// - What's a sensor error? And what do do?

// 2) Breaking up into sub-problems
// - How to ignore errors?
// - Find max value in temp array
// - Find min value in temp array
// - Subtract min from max (amplitude) and return it

// const temperatures = [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5];
// maxFn = function (temperatures) {
//   let max = 0;
//   for (i = 0; i <= temperatures.length - 1; i++) {
//     if (typeof temperatures[i] !== 'number') {
//       continue;
//     }
//     if (max >= temperatures[i]) {
//     } else {
//       max = temperatures[i];
//     }
//   }
//   return max;
// };
// minFn = function (temperatures) {
//   let min = 0;
//   for (i = 0; i <= temperatures.length - 1; i++) {
//     if (min <= temperatures[i]) {
//     } else {
//       min = temperatures[i];
//     }
//   }
//   return min;
// };

// const maxValue = maxFn(temperatures);
// console.log(maxValue);

// const minValue = minFn(temperatures);
// console.log(minValue);

// tempAmplitude = function (temperatures) {
//   const answer = maxFn(temperatures) - minFn(temperatures);
//   return answer;
// };

// const answer1 = tempAmplitude(temperatures);
// console.log(answer1);

// PROBLEM 2:
// the function should be able to handle 2 arrays
// we dont have  to run function on 2 arrays we have to merge them
// we can use a function called concat

// const temperatures1 = [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5];
// const temperatures2 = [3, -2, -6, -1, 'error', 9, 13, 17, 15, 14, 9, 5];

// maxFn = function (temperatures1, temperatures2) {
//   const workingMax = temperatures1.concat(temperatures2);
//   console.log(workingMax);
//   let max = 0;
//   for (i = 0; i <= workingMax.length - 1; i++) {
//     if (typeof workingMax[i] !== 'number') {
//       continue;
//     }
//     if (max >= workingMax[i]) {
//     } else {
//       max = workingMax[i];
//     }
//   }
//   return max;
//   console.log(max);
// };
// minFn = function (temperatures1, temperatures2) {
//   const workingMin = temperatures1.concat(temperatures2);
//   console.log(workingMin);
//   let min = 0;
//   for (i = 0; i <= workingMin.length - 1; i++) {
//     if (min <= workingMin[i]) {
//     } else {
//       min = workingMin[i];
//     }
//   }
//   return min;
//   console.log(min);
// };

// const maxValue = maxFn(temperatures1, temperatures2);
// console.log(maxValue);

// const minValue = minFn(temperatures1, temperatures2);
// console.log(minValue);

// tempAmplitude = function (temperatures1, temperatures2) {
//   const answer =
//     maxFn(temperatures1, temperatures2) - minFn(temperatures1, temperatures2);
//   console.log(answer);
//   return answer;
// };

// const answer1 = tempAmplitude(temperatures1, temperatures2);
// console.log(answer1);

/*
const measurement = function () {
  const temperature = {
    type: 'temp',
    unit: 'celcius',
    //value: Number(prompt('degrees celcuis:')),
    value: 10,
  };
  console.log(temperature);
  console.table(temperature);
  console.log(typeof temperature.value);
  // console.warn(temperature.value);
  // console.error(temperature.value);
  const kelvin = temperature.value + 273;
  console.log(temperature.value);

  return kelvin;
};
console.log(measurement());

const temperaturesBug = [3, 2, 1, 6, 1, 'error', 9, 13, 17, 15, 14, 9, 5];
maxFn = function (temperatures) {
  let max = 0;
  for (i = 0; i <= temperaturesBug.length - 1; i++) {
    if (typeof temperaturesBug[i] !== 'number') {
      continue;
    }
    if (max >= temperaturesBug[i]) {
    } else {
      max = temperaturesBug[i];
    }
  }
  return max;
};
minFn = function (temperaturesBug) {
  let min = 0;
  for (i = 0; i <= temperaturesBug.length - 1; i++) {
    if (min <= temperaturesBug[i]) {
    } else {
      min = temperaturesBug[i];
    }
  }
  return min;
};

const maxValue = maxFn(temperaturesBug);
console.log(maxValue);

const minValue = minFn(temperaturesBug);
console.log(minValue);

tempAmplitude = function (temperaturesBug) {
  const answer = maxFn(temperaturesBug) - minFn(temperaturesBug);
  return answer;
};

const answer1 = tempAmplitude(temperaturesBug);
console.log(answer1);


*/
// Coding Challenge #1

/*
Given an array of forecasted maximum temperatures, the thermometer displays a string with these temperatures.

Example: [17, 21, 23] will print "... 17ºC in 1 days ... 21ºC in 2 days ... 23ºC in 3 days ..."

Create a function 'printForecast' which takes in an array 'arr' and logs a string like the above to the console.

Use the problem-solving framework: Understand the problem and break it up into sub-problems!

TEST DATA 1: [17, 21, 23]
TEST DATA 2: [12, 5, -5, 0, 4]
*/

// 1) Understanding the problem
// - Array transformed to string, separated by ...
// - What is the X days? Answer: index + 1

// 2) Breaking up into sub-problems
// - Transform array into string
// - Transform each element to string with ºC
// - Strings needs to contain day (index + 1)
// - Add ... between elements and start and end of string
// - Log string to console

//const data2 = [12, 5, -5, 0, 4];
//const working = data1.concat(data2);
//console.log(working);
// printForecast = function (data) {
//   for (i = 0; i <= data.length - 1; i++) {
//     //   if (typeof data[i] !== 'Number') {
//     //     continue;
//     //   }
//     let printerStatement = [];
//     printerStatement[i] = `... ${data[i]} degrees celciius in ${
//       data.indexOf(data[i]) + 1
//     } days...`;
//     console.log();

//     //let printer = `... ${data[i]} degrees celciius in ${findIndex(i)} days...`;
//     //console.log(printer);
//     console.log(printerStatement);
//     //    return printerStatement;
//   }
// };

// THIS CODE WORKS WHEN ALL ITEMS INSIDE THE ARRAY ARE UNIQUE
// BUT IF THERE ARE REPETITIONS THEN THE COMPUTER GETS CONFUSED TO FIND THE INDEXOF()
// const data1 = [17, 21, 23, 12, 13, 34, 32, 8, 73, 2, 37, 67, 81, 57, 22];
// console.log(data1);
// let printString = '';
// printForecast = function (data) {
//   for (let i = 0; i < data.length; i++) {
//     //   if (typeof data[i] !== 'Number') {
//     //     continue;
//     //   }
//     let printerStatement = [];
//     printerStatement[i] = `... ${data[i]} degrees celciius in ${
//       data.indexOf(data[i]) + 1
//     } days`;
//     printString += printerStatement[i];
//     console.log(typeof printString);
//     // console.log(indexOf(data[i]));
//     // return printString;
//   }
//   console.log(printString);
// };
// printForecast(data1);

// THIS CODE WORKS FOR ALL ARRAYS SINCE IT DOES NOT NEED TO COMPUTE THE INDEX OF THE ARRAY

const data1 = [17, 21, 23, 12, 13, 34, 32, 8, 73, 2, 37, 67, 81, 57, 22];
console.log(data1);
let printString = '';
printForecast = function (data) {
  for (let i = 0; i < data.length; i++) {
    //   if (typeof data[i] !== 'Number') {
    //     continue;
    //   }
    let printerStatement = [];
    printerStatement[i] = `... ${data[i]} degrees celciius in ${i + 1} days`;
    printString += printerStatement[i];
    console.log(typeof printString);
    // console.log(indexOf(data[i]));
    // return printString;
  }
  console.log(printString);
};
printForecast(data1);
console.log('mother fucking yeah!! ');
