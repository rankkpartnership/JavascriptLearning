'use strict';

///////////////////////////////////////
// Modal window

const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.btn--close-modal');
const btnsOpenModal = document.querySelectorAll('.btn--show-modal');

const openModal = function (e) {
  e.preventDefault();
  modal.classList.remove('hidden');
  overlay.classList.remove('hidden');
};

const closeModal = function () {
  modal.classList.add('hidden');
  overlay.classList.add('hidden');
};

btnsOpenModal.forEach(btn => btn.addEventListener('click', openModal));

btnCloseModal.addEventListener('click', closeModal);
overlay.addEventListener('click', closeModal);

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});
//
//
//
//
//
//
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//////////////////////////////////   Lecture 184 - PROJECT BANKIST WEBSITE
//
//
//
//
//
// we have earlier worked on opening and closing modal
// that part has already been implemented in the code
// in this section we will implement a lot of things which are available on third party plug ins
// but to REALLY learn and understand javascript you should know how to code the FUNCTIONALITY on your OWN
//
//
//
//
//
//
//////////////////////////////////   FINISH ////
//
//
//
//
//
//
//////////////////////////////////   Lecture 185 -- how the DOM works behind the scene works
//
//
//
//
//
