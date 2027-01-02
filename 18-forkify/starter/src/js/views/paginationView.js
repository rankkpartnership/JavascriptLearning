import View from "./View.js";
import icons from "url:../../img/icons.svg"; // parcel - 2
//
//
//
//
class PaginationView extends View {
  _parentElement = document.querySelector(".pagination");
  _errorMessage =
    "PaginationView ka PROPERTY DIRECT yeh seach mai chutiya mila";
  _message = "PaginationView ka meszage property samjha tutu";
  //
  addHandlerClick(handler) {
    this._parentElement.addEventListener("click", function (e) {
      const btn = e.target.closest(".btn--inline");
      console.log(btn);
      // guard clause if there is no button return immediately
      if (!btn) return;
      //
      //
      const goToPage = btn.dataset.goto;
      console.log(goToPage);
      handler(goToPage);
    });
  }

  //
  //
  _generateMarkUp() {
    const curPage = this._data.page;
    const numPages = Math.ceil(
      this._data.results.length / this._data.resultsPerPage,
    );
    console.log(numPages);
    // 1 we are on page 1 and there are other pages
    if (curPage === 1 && numPages > 1) {
      return `<button data-goto="${curPage + 1}" class="btn--inline pagination__btn--next">
            <span>Page ${curPage + 1}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
          </button>`;
    }
    // 3 last page
    if (curPage === numPages && numPages > 1) {
      return `<button data-goto="${curPage - 1}" class="btn--inline pagination__btn--prev">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-left"></use>
            </svg>
            <span>Page ${curPage - 1}</span>
          </button>`;
    }
    // 4 other page
    if (curPage < numPages) {
      return `<button data-goto="${curPage - 1}"class="btn--inline pagination__btn--prev">
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-left"></use>
            </svg>
            <span>Page ${curPage - 1}</span>
          </button>
          <button data-goto="${curPage + 1}" class="btn--inline pagination__btn--next">
            <span>Page ${curPage + 1}</span>
            <svg class="search__icon">
              <use href="${icons}#icon-arrow-right"></use>
            </svg>
          </button> `;
    }
    // 2 we are on page 1 and ther are no other pages
    return "";
  }
}
export default new PaginationView();
