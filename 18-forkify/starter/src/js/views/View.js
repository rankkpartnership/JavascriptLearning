import icons from "url:../../img/icons.svg"; // parcel - 2

export default class View {
  _data;

  render(data) {
    this._data = data;
    if (!data || (Array.isArray(data) && data.length === 0))
      return this.renderError();
    // guard claude, that if data is bull shit we ask to render error and the method render error already has access to the error message in resultsView

    //
    const markup = this._generateMarkUp();
    this._clear();
    this._parentElement.insertAdjacentHTML("afterbegin", markup);
  }

  _clear() {
    console.log(this._parentElement);
    // main learning for npm rub build
    // and then after that npm start
    this._parentElement.innerHTML = "";
  }
  // render spinner loading function
  renderSpinner() {
    const markup = `
                                <div class="spinner">
                                <svg>
                                    <use href="${icons}#icon-loader"></use>
                                </svg>
                                </div> 
                            `;
    this._clear();
    this._parentElement.insertAdjacentHTML("afterbegin", markup);
  }
  //
  //
  // renderError in UI
  renderError(message = this._errorMessage) {
    const markup = `
    <div class="error">
            <div>
              <svg>
                <use href="${icons}#icon-alert-triangle"></use>
              </svg>
            </div>
            <p>${message}</p>
          </div>
    `;
    this._clear();
    this._parentElement.insertAdjacentHTML("afterbegin", markup);
  }
  //
  // render success message
  renderMessage(message = this._message) {
    const markup = `
     <div class="recipe">
        <div class="message">
          <div>
            <svg>
              <use href="${icons}#icon-smile"></use>
            </svg>
          </div>
          <p>${message}</p>
        </div>
    `;
    this._clear();
    this._parentElement.insertAdjacentHTML("afterbegin", markup);
  }
  //
}
