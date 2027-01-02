// all imports
// importing model file ka sab kuch cause import and export ka live connection hota hai
import * as model from "./model.js";
import RecipeView from "./views/recipeView.js";
import SearchView from "./views/searchView.js";
import ResultsView from "./views/resultsView.js";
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
    RecipeView.renderSpinner();
    // render spinner ma ki naka na ki naka
    // 1) STEP 1 - loading recipe
    await model.loadRecipe(id);
    //const { recipe } = model.state;
    //
    // STEP 2 - Rendering Recipe
    RecipeView.render(model.state.recipe);
    console.log("dekho yeh potty chal raha hai");
    // const recipeView = new RecipeView(model.state.recipe);
    //
  } catch (err) {
    RecipeView.renderError();
  }
};
// controlRecipes();
//
const controllerSearchResults = async function () {
  try {
    //
    // 1) Render the spinner
    //console.log(resultsView);
    ResultsView.renderSpinner();
    console.log(ResultsView);
    // so here we can be that controller is dam aalcee so he just wants to control and inherit shit
    // so if you see resultsView, you will see it inherited spinner from view class
    // thats the whole point, understand how promise is thrown and extends class allows you to initiate and put event handlers in view but control from from controller only
    // samaj mai aaya bhosidike
    // 1- get search query
    const query = SearchView.getQuery();
    if (!query) return;
    console.log(query);
    //
    // 2 - load search results
    await model.loadSearchResults(query);
    //
    // render results
    console.log(model.state.search.results);
    ResultsView.render(model.state.search.results);
  } catch (err) {
    console.error(err);
  }
};
//controllerSearchResults();
//
const init = function () {
  RecipeView.addHandlerRender(controlRecipes);
  SearchView.addHandlerSearch(controllerSearchResults);
};
init();
//
