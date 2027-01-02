import View from "./View.js";
import icons from "url:../../img/icons.svg"; // parcel - 2
//
//

class ResultsView extends View {
  _parentElement = document.querySelector(".results");
  _errorMessage = "ResultsView ka PROPERTY DIRECT yeh seach mai chutiya mila";
  _message = "REsultsView ka meszage property samjha lulu";
  // console.log(this._parentElement);
  //
  _generateMarkUp() {
    return this._data.map(this._generateMarkUpPreview).join();
  }
  _generateMarkUpPreview(result) {
    const id = window.location.slice(1);
    return ` <li class="preview">
            <a class="preview__link ${result.id === id ? "preview__link--active" : ""}" href="#${result.id}">
              <figure class="preview__fig">
                <img src="${result.image}" alt="${result.title}" />
              </figure>
              <div class="preview__data">
                <h4 class="preview__title">${result.title}</h4>
                <p class="preview__publisher">${result.publisher}</p>
              </div>
            </a>
          </li>`;
  }
}
export default new ResultsView();
// testing
