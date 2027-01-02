import { async } from "regenerator-runtime";
import { API_URL, RES_PER_PAGE } from "./config";
import { getJSON } from "./helpers";
//
//
export const state = {
  recipe: {},
  search: {
    query: "",
    results: [],
    page: 1,
    resultsPerPage: RES_PER_PAGE,
  },
};
export const loadRecipe = async function (id) {
  try {
    const data = await getJSON(`${API_URL}${id}`);

    // }
    //
    const { recipe } = data.data;
    state.recipe = {
      id: recipe.id,
      title: recipe.title,
      publisher: recipe.publisher,
      sourceUrl: recipe.source_url,
      image: recipe.image_url,
      servings: recipe.servings,
      cookingTime: recipe.cooking_time,
      ingredients: recipe.ingredients,
    };
    // console.log(state.recipe);
    //
  } catch (err) {
    console.error(`${err} catching error catch wala🐶 `);
    throw err;
  }
};
//
//
export const loadSearchResults = async function (query) {
  try {
    state.search.query = query;
    const data = await getJSON(`${API_URL}?search=${query}`);
    //console.log(data.data);
    state.search.results = data.data.recipes.map((rec) => {
      return {
        id: rec.id,
        title: rec.title,
        publisher: rec.publisher,
        image: rec.image_url,
      };
    });
  } catch (err) {
    console.error(`${err} catching error catch wala🐱 `);
    throw err;
  }
};
// loadSearchResults();
// RANKK PArtnership Github Debut
//
// now making a function for pagination // imagine so we get al the results but demo mai it has only 10 pages for 1st page. so we can plan that we pass only ten there na chutiye
// so kaat kaat ke bhejega ye chomu
// keep in mind its a function which needs to be exported so can be used as a concept
// this is not an ASYNC functino because at the stage below we already have the data in the state and this function just needs to get that data
export const getSearchResultPage = function (page = state.search.page) {
  state.search.page = page;

  const start = (page - 1) * state.search.resultsPerPage;
  const end = page * state.search.resultsPerPage;
  return state.search.results.slice(startTransition, end);
};
//
//
// serving ka full logic to keep data related shit together
// SERVINGS
export const updateServings = function (newServings) {
  state.recipe.ingredients.forEach((ing) => {
    ing.quantity = (ing.quantity * newServings) / state.recipe.servings;
  });
  state.recipe.servings = newServings;
};
