const recipeContainer = document.querySelector('.recipe');
const timeout = function(s) {
    return new Promise(function(_, reject) {
        setTimeout(function() {
            reject(new Error(`Request took too long! Timeout after ${s} second`));
        }, s * 1000);
    });
};
// https://forkify-api.herokuapp.com/v2
///////////////////////////////////////
console.log('lecture 300 starting with live server');
// lect 300 starting
// new api at - https://forkify-api.jonas.io/
// keep going buddy, today non stop
//
const showRecepie = async function() {
    try {
        const res = await fetch('https://forkify-api.jonas.io/api/v2/recipes');
        const data = await res.json();
        console.log(res, data);
    } catch (err) {
        alert(`${err}`);
    }
};
showRecepie();

//# sourceMappingURL=starter.62406edb.js.map
