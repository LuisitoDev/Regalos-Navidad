const params = new URLSearchParams(window.location.search);
const giftKey = params.get("gift")?.toLowerCase() || "mama";
const gift = gifts[giftKey] || gifts.mama;

const $ = (selector) => document.querySelector(selector);
const openButton = $("#open-gift");
const revealSection = $("#reveal");
const restaurantList = $("#restaurant-list");
const selectionStatus = $("#selection-status");
const toast = $("#toast");
const lightbox = $("#lightbox");

document.title = `Un regalo para ${gift.name}`;
$("#welcome-message").textContent = `${gift.name}, ${gift.welcome}`;
$("#closing-message").textContent = gift.closing;

function renderRestaurants() {
  restaurantList.innerHTML = gift.restaurants
    .map(
      (restaurant, index) => `
        <article class="restaurant-card" data-restaurant="${restaurant.name}">
          <img src="${restaurant.image}" alt="" loading="lazy" />
          <div class="restaurant-info">
            <p class="restaurant-number">0${index + 1}</p>
            <h3>${restaurant.name}</h3>
            <p class="restaurant-type">${restaurant.type}</p>
            <p>${restaurant.description}</p>
            <button class="choose-button" type="button">Elegir este</button>
          </div>
        </article>
      `
    )
    .join("");
}

function renderGallery() {
  $("#gallery").innerHTML = gift.photos
    .map(
      (photo, index) => `
        <button class="gallery-item gallery-item--${index + 1}" type="button"
          data-src="${photo.src}" data-alt="${photo.alt}" data-caption="${photo.caption}">
          <img src="${photo.src}" alt="${photo.alt}" loading="lazy" />
          <span>${photo.caption}</span>
        </button>
      `
    )
    .join("");
}

function showSelection(name) {
  document.querySelectorAll(".restaurant-card").forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.restaurant === name);
  });
  selectionStatus.textContent = `¡Listo! La comida será en ${name}.`;
  localStorage.setItem(`christmas-gift-${giftKey}`, name);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

openButton.addEventListener("click", () => {
  openButton.classList.add("is-open");
  openButton.disabled = true;
  revealSection.classList.add("is-visible");
  window.setTimeout(() => revealSection.scrollIntoView({ behavior: "smooth", block: "start" }), 500);
});

restaurantList.addEventListener("click", (event) => {
  const button = event.target.closest(".choose-button");
  if (!button) return;
  const card = button.closest(".restaurant-card");
  showSelection(card.dataset.restaurant);
  showToast(`Elegiste ${card.dataset.restaurant}`);
});

$("#surprise-me").addEventListener("click", () => {
  const choice = gift.restaurants[Math.floor(Math.random() * gift.restaurants.length)];
  showSelection(choice.name);
  showToast(`¡La sorpresa será en ${choice.name}!`);
});

$("#gallery").addEventListener("click", (event) => {
  const item = event.target.closest(".gallery-item");
  if (!item) return;
  $("#lightbox-image").src = item.dataset.src;
  $("#lightbox-image").alt = item.dataset.alt;
  $("#lightbox-caption").textContent = item.dataset.caption;
  lightbox.showModal();
});

$("#close-lightbox").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

renderRestaurants();
renderGallery();
const savedRestaurant = localStorage.getItem(`christmas-gift-${giftKey}`);
if (savedRestaurant && gift.restaurants.some(({ name }) => name === savedRestaurant)) {
  showSelection(savedRestaurant);
}
