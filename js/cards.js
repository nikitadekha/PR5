import { getData } from './api.js';
import { getLogin, openModal } from './auth.js';

const cardsRestaurants = document.querySelector('.cards-restaurants');
const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const cardsMenu = document.querySelector('.cards-menu');
const logo = document.querySelector('.logo');

const restaurantName = document.querySelector('.restaurant-name');
const restaurantRating = document.querySelector('.restaurant-rating');
const restaurantPrice = document.querySelector('.restaurant-price');
const restaurantKitchen = document.querySelector('.restaurant-kitchen');

const inputSearch = document.querySelector('.input-search');

function createCardRestaurant({image, kitchen, name, price, products, stars, time_of_delivery: timeOfDelivery, }) {
  const card = document.createElement('a');
  card.className = 'card card-restaurant';
  card.dataset.products = products;
  card.dataset.name = name;
  card.dataset.stars = stars;
  card.dataset.price = price;
  card.dataset.kitchen = kitchen;

  card.insertAdjacentHTML('beforeend', `
    <img src="${image}" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title">${name}</h3>
        <span class="card-tag tag">${timeOfDelivery} хв</span>
      </div>
      <div class="card-info">
        <div class="rating">${stars}</div>
        <div class="price">від ${price} ₴</div>
        <div class="category">${kitchen}</div>
      </div>
    </div>
  `);

  cardsRestaurants.insertAdjacentElement('beforeend', card);
}

function createCardGood({ description, id, image, name, price }) {
  const card = document.createElement('div');
  card.className = 'card';
  card.id = id;

  card.insertAdjacentHTML('beforeend', `
    <img src="${image}" alt="image" class="card-image" />
    <div class="card-text">
      <div class="card-heading">
        <h3 class="card-title card-title-reg">${name}</h3>
      </div>
      <div class="card-info">
        <div class="ingredients">${description}</div>
      </div>
      <div class="card-buttons">
        <button class="button button-primary button-add-cart" id="${id}">
          <span class="button-card-text">У кошик</span>
          <span class="button-cart-svg"></span>
        </button>
        <strong class="card-price-bold card-price">${price} ₴</strong>
      </div>
    </div>
  `);

  cardsMenu.insertAdjacentElement('beforeend', card);
}

function openGoods(event) {
  event.preventDefault();
  const restaurant = event.target.closest('.card-restaurant');

  if (restaurant) {
    if (!getLogin()) {
      openModal();
      return;
    }

    restaurantName.textContent = restaurant.dataset.name;
    restaurantRating.textContent = restaurant.dataset.stars;
    restaurantPrice.textContent = `від ${restaurant.dataset.price} ₴`;
    restaurantKitchen.textContent = restaurant.dataset.kitchen;

    cardsMenu.textContent = '';
    containerPromo.classList.add('hide');
    restaurants.classList.add('hide');
    menu.classList.remove('hide');

    getData(`./db/${restaurant.dataset.products}`).then(function (data) {
      data.forEach(createCardGood);
    });
  }
}

function searchGoods(event) {
  if (event.charCode === 13) {
      const value = event.target.value.trim();

      if (!value) {
        event.target.style.backgroundColor = 'red';
        event.target.value = '';
        setTimeout(function () {
          event.target.style.backgroundColor = '';
        }, 1500);
        return;
      }

    cardsMenu.textContent = '';
    containerPromo.classList.add('hide');
    restaurants.classList.add('hide');
    menu.classList.remove('hide');

    restaurantName.textContent = 'Результат пошуку';
    restaurantRating.textContent = '';
    restaurantPrice.textContent = '';
    restaurantKitchen.textContent = 'різна кухня';

    getData('./db/partners.json').then(function (data) {
      const linksProduct = data.map(function (partner) {
        return partner.products;
      });

      linksProduct.forEach(function (link) {
        getData(`./db/${link}`).then(function (goodsData) {
          const resultSearch = goodsData.filter(function (item) {
            return item.name.toLowerCase().includes(value.toLowerCase());
          });

          resultSearch.forEach(createCardGood);
        });
      });
    });

    event.target.value = '';
  }
}

export function initCards() {
  cardsRestaurants.addEventListener('click', openGoods);
  inputSearch.addEventListener('keypress', searchGoods);

  logo.addEventListener('click', function () {
    containerPromo.classList.remove('hide');
    restaurants.classList.remove('hide');
    menu.classList.add('hide');
  });

  getData('./db/partners.json').then(function (data) {
    data.forEach(createCardRestaurant);
  });
}
