const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const userName = document.querySelector('.user-name');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const cartButton = document.querySelector('#cart-button');

let login = localStorage.getItem('login');

export function getLogin() {
  return login;
}

function clearBorders() {
  loginInput.style.borderColor = '';
  passwordInput.style.borderColor = '';
}

export function openModal() {
  clearBorders();
  modalAuth.classList.add('is-open');
  window.disableScroll();
}

export function closeModal() {
  modalAuth.classList.remove('is-open');
  clearBorders();
  window.enableScroll();
}

function authorized() {
  buttonAuth.style.display = 'none';
  buttonOut.style.display = 'flex';
  userName.textContent = login;
  userName.style.display = 'inline';
  cartButton.style.display = 'flex';
  closeModal();
}

function notAuthorized() {
  login = null;
  localStorage.removeItem('login');
  buttonAuth.style.display = '';
  buttonOut.style.display = 'none';
  userName.textContent = '';
  userName.style.display = 'none';
  cartButton.style.display = 'none';
  logInForm.reset();
}

function logIn(event) {
  event.preventDefault();
  clearBorders();

  const loginValue = loginInput.value.trim();
  const passwordValue = passwordInput.value.trim();

  if (!loginValue) loginInput.style.borderColor = 'red';
  if (!passwordValue) passwordInput.style.borderColor = 'red';
  if (!loginValue || !passwordValue) return;

  login = loginValue;
  localStorage.setItem('login', login);
  authorized();
}

function clickOutsideModal(event) {
  if (event.target.classList.contains('is-open')) {
    closeModal();
  }
}

export function initAuth() {
  buttonAuth.addEventListener('click', openModal);
  closeAuth.addEventListener('click', closeModal);
  modalAuth.addEventListener('click', clickOutsideModal);
  logInForm.addEventListener('submit', logIn);
  buttonOut.addEventListener('click', notAuthorized);

  loginInput.addEventListener('input', function () {
    loginInput.style.borderColor = '';
  });

  passwordInput.addEventListener('input', function () {
    passwordInput.style.borderColor = '';
  });

  if (login) {
    authorized();
  } else {
    notAuthorized();
  }
}