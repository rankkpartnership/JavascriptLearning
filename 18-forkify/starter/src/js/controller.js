// importing model file ka sab kuch cause import and export ka live connection hota hai
import * as model from './model.js';
import RecipeView from './views/recipeView.js';
//
// all imports

import 'core-js/stable';
import 'regenerator-runtime/runtime';
//
const recipeContainer = document.querySelector('.recipe');
//
const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

// https://forkify-api.herokuapp.com/v2

///////////////////////////////////////
console.log('lecture 300 starting with live server');
// new api at - https://forkify-api.jonas.io/
// keep going buddy, today non stop

//
const controlRecipes = async function () {
  try {
    const id = window.location.hash.slice(1);
    console.log(id);
    //
    // guard clause if id doesnt exist to return
    if (!id) return;
    RecipeView.renderSpinner();
    // 1) STEP 1 - loading recipe
    await model.loadRecipe(id);
    const { recipe } = model.state;
    //
    // STEP 2 - Rendering Recipe
    RecipeView.render(model.state.recipe);

    //

    //
  } catch (err) {
    alert(err);
  }
};
controlRecipes();

// lect 301 completed behen chod
// lect 302 started
// new event listener to listen to change in hash gandu
['hashchange', 'load'].forEach(ev =>
  window.addEventListener(ev, controlRecipes),
);
// window.addEventListener('hashchange', controlRecipes);
// window.addEventListener('load', controlRecipes);
