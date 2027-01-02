// all imports
// importing model file ka sab kuch cause import and export ka live connection hota hai
import * as model from "./model.js";
import RecipeView from "./views/recipeView.js";
import SearchView from "./views/searchView.js";
import ResultsView from "./views/resultsView.js";
import PaginationView from "./views/paginationView.js";

//
import "core-js/stable";
import "regenerator-runtime/runtime";
import { async } from "regenerator-runtime";
//
// console.log("lecture 300 starting with live server");
// new api at - https://forkify-api.jonas.io/
//
//
// now we adding some parcel code to enable it to be hot module concept
if (module.hot) {
  module.hot.accept();
}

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
    // updating results view to mark selected search result
    ResultsView.update(model.getSearchResultPage());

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
    // console.log(model.state.search.results);
    // so the above console log would reload the page
    // but now the state is mentained keep in mind that console logg could be cleared but state is maintained
    // psycho cbull shit behenchod
    //
    // ResultsView.render(model.state.search.results); - this was old now below is with pagination
    // now to do pagination this gandu has given kaam to another function that renders per page kind of way
    // rendering search results ka work SCOPE
    ResultsView.render(model.getSearchResultPage());
    //
    //
    // 4 - render initial pagination buttons
    PaginationView.render(model.state.search);
  } catch (err) {
    console.error(err);
  }
};
//controllerSearchResults();
//
//
// we need to make a controller for PAGINATION
// so here is uska chooju function
const controllerPagination = function (goToPage) {
  // rendering NEW PAGE results ka work SCOPE
  ResultsView.render(model.getSearchResultPage(goToPage));
  //
  // 4 - render NEW pagination buttons
  PaginationView.render(model.state.search);
  console.log("ControllerPAGINATION");
};
//
//
const controlServings = function (newServings) {
  // update the recipe servings in (STATE)
  //
  model.updateServings(newServings);
  //
  //
  // update recipe view
  // RecipeView.render(model.state.recipe);
  // we will write a method in view to make sure just text is updated and not all html elements are re rendered everything we fucking update the servings so here goes
  //
  RecipeView.update(model.state.recipe);
  //
};
//
//
const init = function () {
  RecipeView.addHandlerRender(controlRecipes);
  RecipeView.addHandlerUpdateServings(controlServings);
  SearchView.addHandlerSearch(controllerSearchResults);
  PaginationView.addHandlerClick(controllerPagination);
};
init();
//
