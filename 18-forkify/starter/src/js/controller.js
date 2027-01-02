// all imports
// importing model file ka sab kuch cause import and export ka live connection hota hai
import * as model from "./model.js";
import View from "./View.js";
import recipeView from "./views/recipeView.js";
import searchView from "./views/searchView.js";
import resultsView from "./views/resultsView.js";
//
import "core-js/stable";
import "regenerator-runtime/runtime";
import { async } from "regenerator-runtime";
//
// console.log("lecture 300 starting with live server");
// new api at - https://forkify-api.jonas.io/
//
//
//
const controlRecipes = async function () {
  try {
    const id = window.location.hash.slice(1);
    //
    // guard clause if id doesnt exist to return
    if (!id) return;
    recipeView.renderSpinner();
    // 1) STEP 1 - loading recipe
    await model.loadRecipe(id);
    //const { recipe } = model.state;
    //
    // STEP 2 - Rendering Recipe
    recipeView.render(model.state.recipe);
    // const recipeView = new RecipeView(model.state.recipe);
    //
  } catch (err) {
    recipeView.renderError();
  }
};
// controlRecipes();
//
const controllerSearchResults = async function () {
  try {
    //
    // 1) Render the spinner
    //console.log(resultsView);
    //resultsView.renderSpinner();
    // 1- get search query
    const query = searchView.getQuery();
    if (!query) return;
    console.log(query);
    console.log(resultsView);
    //
    // 2 - load search results
    await model.loadSearchResults(query);
    //
    // render results
    console.log(model.state.search.results);
    resultsView.render(model.state.search.results);
  } catch (err) {
    console.error(err);
  }
};
//controllerSearchResults();
//
const init = function () {
  recipeView.addHandlerRender(controlRecipes);
  searchView.addHandlerSearch(controllerSearchResults);
};
init();
//
