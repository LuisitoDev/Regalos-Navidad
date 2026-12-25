if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
document.documentElement.style.scrollBehavior = "auto";
window.scrollTo(0, 0);
requestAnimationFrame(() => document.documentElement.style.removeProperty("scroll-behavior"));

const params = new URLSearchParams(window.location.search);
const giftKey = params.get("gift")?.toLowerCase() || "mama";
const gift = gifts[giftKey] || gifts.mama;
document.documentElement.classList.toggle("large-text", gift === gifts.mama || gift === gifts.papa);
const voucherAmount = gift.voucherAmount.toLocaleString("es-MX");

const $ = (selector) => document.querySelector(selector);
const openButton = $("#open-gift");
const revealSection = $("#reveal");
const letterButton = $("#open-letter");
const letterContent = $("#letter-content");
const experienceList = $("#experience-list");
const surpriseRevealButton = $("#show-surprise");
const surpriseSection = $("#sorpresa");
const restaurantsSection = $("#restaurantes");
const restaurantList = $("#restaurant-list");
const selectionStatus = $("#selection-status");
const acceptanceCard = $("#acceptance-card");
const acceptanceMessage = $("#acceptance-message");
const acceptButton = $("#accept-gift");
const confetti = $("#confetti");
const toast = $("#toast");
const lightbox = $("#lightbox");

document.title = `Un regalo para ${gift.name}`;
$("#welcome-message").textContent = `${gift.name}, ${gift.welcome}`;
$("#closing-message").textContent = gift.closing;
$("#surprise-message").textContent = gift.surpriseMessage;
$("#voucher-amount").textContent = voucherAmount;
$("#letter-preview-name").textContent = gift.name;
$("#letter-greeting").textContent = gift.letter.greeting;
$("#letter-message").textContent = gift.letter.message;
$("#letter-memories").innerHTML = (gift.letter.memories || [])
  .map((memory) => `<p><span aria-hidden="true">✦</span>${memory}</p>`)
  .join("");

function renderExperiences() {
  experienceList.innerHTML = gift.experiences
    .map(
      (experience) => `
        <article class="experience-card experience-card--${experience.id}" data-experience="${experience.id}">
          <img src="${experience.image}" alt="" loading="lazy" />
          <div class="experience-card__content">
            <p class="experience-label">${experience.label}</p>
            <h3>${experience.title}</h3>
            <p>${experience.description.replace(/\{voucherAmount\}/g, voucherAmount)}</p>
            ${experience.detail ? `<p class="experience-detail">${experience.detail.replace(/\{voucherAmount\}/g, voucherAmount)}</p>` : ""}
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
          <img src="${photo.src}" alt="${photo.alt}" loading="lazy"
            style="object-position: ${photo.objectPosition || "center"}" />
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

surpriseRevealButton.addEventListener("click", () => {
  surpriseSection.hidden = false;
  restaurantsSection.hidden = false;
  surpriseRevealButton.hidden = true;
  window.setTimeout(() => surpriseSection.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
});

letterButton.addEventListener("click", () => {
  const isOpen = letterButton.classList.toggle("is-open");
  letterButton.setAttribute("aria-expanded", String(isOpen));
  letterContent.classList.toggle("is-visible", isOpen);
  letterContent.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) {
    window.setTimeout(() => letterContent.scrollIntoView({ behavior: "smooth", block: "center" }), 350);
  }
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
const savedRestaurant = localStorage.getItem(`christmas-gift-${giftKey}`);
if (savedRestaurant && gift.restaurants.some(({ name }) => name === savedRestaurant)) {
  showSelection(savedRestaurant);
}
if (localStorage.getItem(`christmas-accepted-${giftKey}`) === "true") {
  celebrateAcceptance();
}
