import { getLogin, openModal } from './auth.js';
import { db, formattedPhone } from './firebase.js';

const cartButton = document.querySelector('#cart-button');
const modalCart = document.querySelector('.modal-cart');
const closeCart = modalCart ? modalCart.querySelector('.close') : null;
const modalBody = document.querySelector('.modal-body');
const modalPrice = document.querySelector('.modal-pricetag');
const buttonClearCart = document.querySelector('.clear-cart');
const buttonOrder = document.querySelector('.button-order');
const phoneInput = document.querySelector('#orderPhone');
const addressInput = document.querySelector('.input-address');
const cardsMenu = document.querySelector('.cards-menu');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function openCartModal() {
  if (modalCart) {
    renderCart();
    modalCart.classList.add('is-open');
    window.disableScroll();
  }
}

function closeCartModal() {
  if (modalCart) {
    modalCart.classList.remove('is-open');
    window.enableScroll();
  }
}

function clickOutsideCart(event) {
  if (event.target.classList.contains('is-open')) {
    closeCartModal();
  }
}

function addToCart(event) {
  const target = event.target;
  const buttonAddToCart = event.target.closest('.button-add-cart');

  if (buttonAddToCart) {
    if (!getLogin()) {
    openModal();
    return;
  }

    const card = target.closest('.card');
    const title = card.querySelector('.card-title-reg').textContent;
    const cost = card.querySelector('.card-price').textContent;
    const id = buttonAddToCart.id;

    const food = cart.find(function (item) {
      return item.id === id;
    });

    if (food) {
        food.count += 1;
    } else {
      cart.push({ 
        id: id, 
        title: title, 
        cost: cost, 
        count: 1 
      });
    }
  }

  saveCart();
} 

function getTotalPrice() {
  return cart.reduce(function (result, item) {
    return result + (parseFloat(item.cost) * item.count);
  }, 0);
}

function renderCart() {
  modalBody.textContent = '';

  cart.forEach(function ({ id, title, cost, count }) {
    const itemCart = `
      <div class="food-row">
        <span class="food-name">${title}</span>
        <strong class="food-price">${cost}</strong>
        <div class="food-counter">
          <button class="counter-button counter-minus" data-id="${id}">-</button>
          <span class="counter">${count}</span>
          <button class="counter-button counter-plus" data-id="${id}">+</button>
        </div>
      </div>
    `;

    modalBody.insertAdjacentHTML('afterbegin', itemCart);
  });

  modalPrice.textContent = `${getTotalPrice()} ₴`;
}

function changeCount(event) {
  const target = event.target;
  if (target.classList.contains('counter-button')){
    const food = cart.find(function (item) {
        return item.id === target.dataset.id;
      });
      if (target.classList.contains('counter-minus')) {
        food.count--;
        if (food.count === 0) {
          cart.splice(cart.indexOf(food), 1);
        }
      }

      if (target.classList.contains('counter-plus')) {
        food.count++;
      }

      saveCart();
      renderCart();
  }
}

function clearCart() {
  cart.length = 0;
  saveCart();
  renderCart();
}

function submitOrder() {
  if (cart.length === 0) {
    alert('Кошик порожній. Додайте страви перед оформленням замовлення.');
    return;
  }

  const rawPhone = phoneInput ? phoneInput.value : '';
  const resultFormatted = formattedPhone(rawPhone);

    if (resultFormatted === 'Формат неправильний!') {
      if (phoneInput) {
        phoneInput.style.backgroundColor = 'red';
      }
      alert('Будь ласка, введіть правильний номер телефону!');
      setTimeout(function () {
          phoneInput.style.backgroundColor = '';
        }, 1500);
      return;
    }

  const orderData = {
    phone: resultFormatted,
    items: cart,
    totalPrice: getTotalPrice(),
  };

  buttonOrder.disabled = true;

  db.ref('orders').push(orderData)
    .then(function () {
      alert('Дякуємо за замовлення! Ми зберегли його та незабаром зателефонуємо.');
      phoneInput.value = '';

      clearCart();
      closeCartModal();
    })
    
    .finally(function () {
      buttonOrder.disabled = false;
    });
}

export function initCart() {
  cardsMenu.addEventListener('click', addToCart);
  cartButton.addEventListener('click', openCartModal);
  closeCart.addEventListener('click', closeCartModal);
  modalCart.addEventListener('click', clickOutsideCart);
  buttonClearCart.addEventListener('click', clearCart);
  modalBody.addEventListener('click', changeCount);
  buttonOrder.addEventListener('click', submitOrder);

  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      phoneInput.style.borderColor = '';
    });
  }
}
