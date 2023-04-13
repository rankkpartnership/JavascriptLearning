'use strict';
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btncloseModal = document.querySelector('.close-modal');
const btnsshowModal = document.querySelectorAll('.show-modal');

const modalHide = function () {
  overlay.classList.add('hidden');
  modal.classList.add('hidden');
};

const openModal = function () {
  console.log('the button works asswipe');
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

console.log(btnsshowModal);

for (let i = 0; i < btnsshowModal.length; i++) {
  btnsshowModal[i].addEventListener('click', openModal);
  btncloseModal.addEventListener('click', modalHide);
  overlay.addEventListener('click', modalHide);
}

document.addEventListener('keydown', function (e) {
  // here we tell javascript that you are listening for an event na, so when an event occurs javascript creates an object
  // so when an event occurs, javascript calls the function 'e' . But we need to understand that we only define the function, and tell javascript to call the function 'e' when an event occurs, understand the dynamics of who is calling the function
  console.log('a key was dabao-fied');
  console.log(e.key);
  //this is because we use '.' to prpertyname to use any property from an object
  // the obect is called KeyBoard event which is created by Javascript

  /*
  if (e.key === 'Escape') {
    console.log('escape was pressed by noobie');

    // now we wanted to check if when escape is pressed, is the modal open or not
    // so we add another if statement, where we check the status of the class modal contains hidden or not
    // if it is hidden then we do not need to do anything, but hence we use the '!' NOT, to convert the boolean value to the opposite
    if (!modal.classList.contains('hidden')) {
      modalHide();
    }
  }
  */
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    modalHide();
  }
});
