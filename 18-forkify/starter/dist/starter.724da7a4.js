const recipeContainer=document.querySelector(".recipe");console.log(recipeContainer);const timeout=function(e){return new Promise(function(s,i){setTimeout(function(){i(Error(`Request took too long! Timeout after ${e} second`))},1e3*e)})};console.log("lecture 300 starting with live server");const showRecipe=async function(){try{let e=await fetch("https://forkify-api.jonas.io/api/v2/recipes/664c8f193e7aa067e94e8a12"),s=await e.json();console.log(e,s);let{recipe:i}=s.data;i={id:i.id,title:i.title,publisher:i.publisher,sourceUrl:i.source_url,image:i.image_url,servings:i.servings,cookingTime:i.cooking_time,ingredients:i.ingredients},console.log(i);let n=`
        <figure class="recipe__fig">
              <img src="${i.image}" alt="${i.title} " class="recipe__img" />
              <h1 class="recipe__title">
                <span>${i.title}</span>
              </h1>
            </figure>

            <div class="recipe__details">
              <div class="recipe__info">
                <svg class="recipe__info-icon">
                  <use href="src/img/icons.svg#icon-clock"></use>
                </svg>
                <span class="recipe__info-data recipe__info-data--minutes">${i.cookingTime}</span>
                <span class="recipe__info-text">minutes</span>
              </div>
              <div class="recipe__info">
                <svg class="recipe__info-icon">
                  <use href="src/img/icons.svg#icon-users"></use>
                </svg>
                <span class="recipe__info-data recipe__info-data--people">${i.servings}</span>
                <span class="recipe__info-text">servings</span>

                <div class="recipe__info-buttons">
                  <button class="btn--tiny btn--increase-servings">
                    <svg>
                      <use href="src/img/icons.svg#icon-minus-circle"></use>
                    </svg>
                  </button>
                  <button class="btn--tiny btn--increase-servings">
                    <svg>
                      <use href="src/img/icons.svg#icon-plus-circle"></use>
                    </svg>
                  </button>
                </div>
              </div>

              <div class="recipe__user-generated">
                <svg>
                  <use href="src/img/icons.svg#icon-user"></use>
                </svg>
              </div>
              <button class="btn--round">
                <svg class="">
                  <use href="src/img/icons.svg#icon-bookmark-fill"></use>
                </svg>
              </button>
            </div>

            <div class="recipe__ingredients">
              <h2 class="heading--2">Recipe ingredients</h2>
              <ul class="recipe__ingredient-list">
              ${i.ingredients.map(e=>`
                 <li class="recipe__ingredient">
                  <svg class="recipe__icon">
                    <use href="src/img/icons.svg#icon-check"></use>
                  </svg>
                  <div class="recipe__quantity">${e.quantity}</div>
                  <div class="recipe__description">
                    <span class="recipe__unit">${e.unit}</span>
                    ${e.description}
                  </div>
                </li>
                `).join(" ")}
               
            </div>

            <div class="recipe__directions">
              <h2 class="heading--2">How to cook it</h2>
              <p class="recipe__directions-text">
                This recipe was carefully designed and tested by
                <span class="recipe__publisher">${i.publisher}</span>. Please check out
                directions at their website.
              </p>
              <a
                class="btn--small recipe__btn"
                href="${i.sourceUrl}"
                target="_blank"
              >
                <span>Directions</span>
                <svg class="search__icon">
                  <use href="src/img/icons.svg#icon-arrow-right"></use>
                </svg>
              </a>
            </div>`;console.log(recipeContainer),recipeContainer.innerHTML=" ",console.log(n),recipeContainer.insertAdjacentHTML("afterbegin",n)}catch(e){alert(e)}};showRecipe();
//# sourceMappingURL=starter.724da7a4.js.map
