
/*
const dolphinsMatch1Score1 = 6;
const dolphinsMatch1Score2 = 08;
const dolphinsMatch1Score3 = 9;
const dolphinsMatch2Score1 = 7;
const dolphinsMatch2Score2 = 12;
const dolphinsMatch2Score3 = 01;
const dolphinsMatch3Score1 = 7;
const dolphinsMatch3Score2 = 12;
const dolphinsMatch3Score3 = 01;

const koalasMatch1Score1 = 8;
const koalasMatch1Score2 = 1;
const koalasMatch1Score3 = 10;
const koalasMatch2Score1 = 09;
const koalasMatch2Score2 = 95;
const koalasMatch2Score3 = 23;
const koalasMatch3Score1 = 19;
const koalasMatch3Score2 = 5;
const koalasMatch3Score3 = 16;


const dolphinsAverageScore = ((dolphinsMatch1Score1 + dolphinsMatch1Score2 + dolphinsMatch1Score3 + dolphinsMatch2Score1 + dolphinsMatch2Score2 + dolphinsMatch2Score3 + dolphinsMatch3Score1 + dolphinsMatch3Score2 + dolphinsMatch3Score3) / 9);
console.log(dolphinsAverageScore, 'Dolphine Average Score')

const minScore = 100;

const koalasAverageScore = ((koalasMatch1Score1 + koalasMatch1Score2 + koalasMatch1Score3 + koalasMatch2Score1 + koalasMatch2Score2 + koalasMatch2Score3 + koalasMatch3Score1 + koalasMatch3Score2 + koalasMatch3Score3) / 9);
console.log(koalasAverageScore, 'Koalas Average Score')

if (dolphinsAverageScore == koalasAverageScore && dolphinsAverageScore >= minScore) { console.log('both are champions') }
else if (dolphinsAverageScore > koalasAverageScore && dolphinsAverageScore >= minScore) { console.log('Dolphins are the champions') }
else if (koalasAverageScore >= minScore && koalasAverageScore > dolphinsAverageScore) { console.log('Koalas are champions with min 100') }
else (console.log('everyone loses'))



/*
const dolphinsMatch1Avg = ((dolphinsMatch1Score1 + dolphinsMatch1Score2 + dolphinsMatch1Score3) / 3);
console.log(dolphinsMatch1Avg, 'HELLO BITCH1');
const dolphinsMatch2Avg = ((dolphinsMatch2Score1 + dolphinsMatch2Score2 + dolphinsMatch2Score3) / 3);
console.log(dolphinsMatch2Avg, 'HELLO BITCH2');
const dolphinsMatch3Avg = ((dolphinsMatch3Score1 + dolphinsMatch3Score2 + dolphinsMatch3Score3) / 3);
console.log(dolphinsMatch3Avg, 'HELLO BITCH3');

const dolphinTotalAverage = ((dolphinsMatch1Avg + dolphinsMatch2Avg + dolphinsMatch3Avg) / 3);
console.log(dolphinTotalAverage, 'HELLO BITCH4');
*/


/*
const koalasMatch11Avg = 1;
*/

// this is switch statement learning and coding 

/*
const day = 'monday';
switch (day) {
    case 'monday': // this basically means day === 'monday'
        console.log('I plan my course structure');
        console.log('two lines of code get executed');
        break;
    case 'tuesday':
        console.log('tuesday is strictly equal to the hardcoded day');
        break;
    case 'wednesday':
    case 'thursday':
        console.log('wedneday or thursday both show us this');
        break;
    case 'friday':
        console.log('Friday test');
        break;
    case 'saturday':
    case 'sunday':
        console.log('weekend test');
        break;
    default:
        console.log('not a weekday');
}

*/

// Comparing the switch staetment, and converting it to an If Else Statement;

/*
const day = 'january';

if (day === 'monday') {
    console.log('I plan my course structure');
}
else if (day === 'tuesday') {
    console.log('fuck you');
}
else if (day === 'wednesday' || day === 'thursday') {
    console.log('wednesday or thursday will print this');
}
else if (day === 'friday') {
    console.log('friday fuckers')
}
else if (day === 'saturday' || day === 'sunday') {
    console.log('its weekend bitches');
}
else {
    console.log('not a valid day')
}

*/
/*
const age = 18;
age >= 18 ? console.log('sharabi') : console.log('Tea Totaller');

// in the above code, the console part is an expression, and an expression always returns a value. Hence we can store that value 

const drink = age >= 18 ? console.log('naya sharabo') : console.log('teaTotaller Sala');

// this cool thing exists called template literals, you can only put expressions in template literals and not statements;

*/

/*
const age = 21;
console.log(`I am a drinker ${age >= 18 ? 'sharabi' : 'teatoller sale ka sala'} `)

console.log(`ma ki naka saki naka`)
console.log('bhootnike')
*/

//coding challenge

const billValue = 200;
console.log(`You should tip asshole itna sara ${billValue >= 50 && billValue <= 300 ? (billValue * 15) / 100 : (billValue * 20) / 100} ${console.log(billValue)}  `)

