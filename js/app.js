const params = new URLSearchParams(window.location.search);
const giftKey = params.get("gift")?.toLowerCase() || "mama";
const gift = gifts[giftKey] || gifts.mama;

const $ = (selector) => document.querySelector(selector);
const openButton = $("#open-gift");
const revealSection = $("#reveal");
const experienceList = $("#experience-list");
const experienceStatus = $("#experience-status");
const restaurantList = $("#restaurant-list");
const selectionStatus = $("#selection-status");
const toast = $("#toast");
const lightbox = $("#lightbox");

document.title = `Un regalo para ${gift.name}`;
$("#welcome-message").textContent = `${gift.name}, ${gift.welcome}`;
$("#closing-message").textContent = gift.closing;

function renderExperiences() {
  experienceList.innerHTML = gift.experiences
    .map(
      (experience) => `
        <article class="experience-card experience-card--${experience.id}" data-experience="${experience.id}">
          <img src="${experience.image}" alt="" loading="lazy" />
          <div class="experience-card__content">
            <p class="experience-label">${experience.label}</p>
            <h3>${experience.title}</h3>
            <p>${experience.description}</p>
            <p class="experience-detail">${experience.detail}</p>
            ${
              experience.id === "aventura"
                ? `<div class="adventure-options">
                    <p class="adventure-title">Elige la actividad:</p>
                    ${gift.adventures
                      .map(
                        (adventure) => `
                          <button class="adventure-option" type="button" data-adventure="${adventure.name}">
                            <strong>${adventure.name}</strong><span>${adventure.description}</span>
                          </button>
                        `
                      )
                      .join("")}
                  </div>`
                : ""
            }
            <button class="experience-button" type="button">Elegir esta opción</button>
          </div>
        </article>
      `
    )
    .join("");
}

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

function showExperienceSelection(id) {
  document.querySelectorAll(".experience-card").forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.experience === id);
  });
  const selected = gift.experiences.find((experience) => experience.id === id);
  if (!selected) return;
  experienceStatus.textContent = `Elegiste: ${selected.label}.`;
  localStorage.setItem(`christmas-experience-${giftKey}`, id);
}

function showAdventureSelection(name) {
  document.querySelectorAll(".adventure-option").forEach((option) => {
    option.classList.toggle("is-selected", option.dataset.adventure === name);
  });
  const adventure = gift.adventures.find((option) => option.name === name);
  if (!adventure) return;
  showExperienceSelection("aventura");
  experienceStatus.textContent = `Aventura elegida: ${adventure.name}.`;
  localStorage.setItem(`christmas-adventure-${giftKey}`, name);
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

experienceList.addEventListener("click", (event) => {
  const adventureOption = event.target.closest(".adventure-option");
  if (adventureOption) {
    showAdventureSelection(adventureOption.dataset.adventure);
    showToast(`Elegiste ${adventureOption.dataset.adventure}`);
    return;
  }

  const button = event.target.closest(".experience-button");
  if (!button) return;
  const card = button.closest(".experience-card");
  showExperienceSelection(card.dataset.experience);
  showToast(`Elegiste ${card.querySelector(".experience-label").textContent}`);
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

renderExperiences();
renderRestaurants();
renderGallery();
const savedExperience = localStorage.getItem(`christmas-experience-${giftKey}`);
if (savedExperience && gift.experiences.some(({ id }) => id === savedExperience)) {
  showExperienceSelection(savedExperience);
}
const savedAdventure = localStorage.getItem(`christmas-adventure-${giftKey}`);
if (savedAdventure && gift.adventures.some(({ name }) => name === savedAdventure)) {
  showAdventureSelection(savedAdventure);
}
const savedRestaurant = localStorage.getItem(`christmas-gift-${giftKey}`);
if (savedRestaurant && gift.restaurants.some(({ name }) => name === savedRestaurant)) {
  showSelection(savedRestaurant);
}
