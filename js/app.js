const params = new URLSearchParams(window.location.search);
const giftKey = params.get("gift")?.toLowerCase() || "mama";
const gift = gifts[giftKey] || gifts.mama;

const $ = (selector) => document.querySelector(selector);
const openButton = $("#open-gift");
const revealSection = $("#reveal");
const letterButton = $("#open-letter");
const letterContent = $("#letter-content");
const experienceList = $("#experience-list");
const experienceStatus = $("#experience-status");
const restaurantList = $("#restaurant-list");
const selectionStatus = $("#selection-status");
const wheel = $("#restaurant-wheel");
const rouletteResult = $("#roulette-result");
const spinButton = $("#spin-roulette");
const acceptanceCard = $("#acceptance-card");
const acceptanceMessage = $("#acceptance-message");
const acceptButton = $("#accept-gift");
const confetti = $("#confetti");
const toast = $("#toast");
const lightbox = $("#lightbox");

document.title = `Un regalo para ${gift.name}`;
$("#welcome-message").textContent = `${gift.name}, ${gift.welcome}`;
$("#closing-message").textContent = gift.closing;
$("#letter-preview-name").textContent = gift.name;
$("#letter-greeting").textContent = gift.letter.greeting;
$("#letter-message").textContent = gift.letter.message;
$("#letter-memories").innerHTML = (gift.letter.memories || [])
  .map((memory) => `<p><span aria-hidden="true">✦</span>${memory}</p>`)
  .join("");

let wheelRotation = 0;
let isSpinning = false;

function renderRestaurantWheel() {
  const segment = 360 / gift.restaurants.length;
  wheel.style.setProperty("--segment", `${segment}deg`);
  wheel.innerHTML = gift.restaurants
    .map(
      (restaurant, index) => `
        <span class="wheel-label" style="--label-angle: ${index * segment + segment / 2}deg">
          <span>${restaurant.name}</span>
        </span>
      `
    )
    .join("");
}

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

function showRouletteResult(restaurant) {
  rouletteResult.innerHTML = `La suerte eligió <strong>${restaurant.name}</strong>.`;
  showSelection(restaurant.name);
  localStorage.setItem(`christmas-roulette-${giftKey}`, restaurant.name);
}

function spinRoulette() {
  if (isSpinning) return;
  isSpinning = true;
  spinButton.disabled = true;
  rouletteResult.textContent = "Girando...";

  const winnerIndex = Math.floor(Math.random() * gift.restaurants.length);
  const segment = 360 / gift.restaurants.length;
  const target = 360 - winnerIndex * segment - segment / 2;
  wheelRotation += 1440 + target - (wheelRotation % 360);
  wheel.style.transform = `rotate(${wheelRotation}deg)`;

  window.setTimeout(() => {
    showRouletteResult(gift.restaurants[winnerIndex]);
    showToast(`La ruleta eligió ${gift.restaurants[winnerIndex].name}`);
    isSpinning = false;
    spinButton.disabled = false;
  }, 2600);
}

function celebrateAcceptance() {
  acceptanceCard.classList.add("is-accepted");
  acceptButton.disabled = true;
  acceptanceMessage.textContent = "¡Qué emoción! El día especial queda pendiente de coordinar conmigo.";
  localStorage.setItem(`christmas-accepted-${giftKey}`, "true");
  confetti.innerHTML = Array.from({ length: 14 }, (_, index) =>
    `<span style="--confetti-index: ${index}"></span>`
  ).join("");
  showToast("¡Regalo aceptado! ✨");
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

letterButton.addEventListener("click", () => {
  const isOpen = letterButton.classList.toggle("is-open");
  letterButton.setAttribute("aria-expanded", String(isOpen));
  letterContent.classList.toggle("is-visible", isOpen);
  letterContent.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) {
    localStorage.setItem(`christmas-letter-${giftKey}`, "true");
    window.setTimeout(() => letterContent.scrollIntoView({ behavior: "smooth", block: "center" }), 350);
  }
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

spinButton.addEventListener("click", spinRoulette);
acceptButton.addEventListener("click", celebrateAcceptance);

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
renderRestaurantWheel();
if (localStorage.getItem(`christmas-letter-${giftKey}`) === "true") {
  letterButton.classList.add("is-open");
  letterButton.setAttribute("aria-expanded", "true");
  letterContent.classList.add("is-visible");
  letterContent.setAttribute("aria-hidden", "false");
}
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
const savedRoulette = localStorage.getItem(`christmas-roulette-${giftKey}`);
if (savedRoulette) {
  const restaurant = gift.restaurants.find(({ name }) => name === savedRoulette);
  if (restaurant) rouletteResult.innerHTML = `Última elección: <strong>${restaurant.name}</strong>.`;
}
if (localStorage.getItem(`christmas-accepted-${giftKey}`) === "true") {
  celebrateAcceptance();
}
