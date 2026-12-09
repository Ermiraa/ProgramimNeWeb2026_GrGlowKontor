"use strict";

function initializeMobileNavigation() {
  const menuButton = document.querySelector(".menu-toggle");
  const primaryNav = document.querySelector("#primary-nav");

  if (!menuButton || !primaryNav) return;

  function closeNavigation() {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    primaryNav.classList.toggle("is-open", !isOpen);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeNavigation();
  });
}

function initializeProductSearch() {
  const searchInput = document.querySelector("#product-search");
  const cards = Array.from(document.querySelectorAll(".product-card"));
  const emptyMessage = document.querySelector("#empty-results");
  const resultCount = document.querySelector("#result-count");
  const showAllButton = document.querySelector("#clear-search");

  if (!searchInput || cards.length === 0) return;

  function filterProducts() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const title = card.dataset.productTitle || card.querySelector("h3")?.textContent || "";
      const matches = title.toLocaleLowerCase().includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (emptyMessage) emptyMessage.hidden = visibleCount !== 0;
    if (resultCount) {
      resultCount.textContent = visibleCount === 1
        ? "Showing 1 product"
        : `Showing ${visibleCount} products`;
    }
  }

  searchInput.addEventListener("input", filterProducts);

  if (showAllButton) {
    showAllButton.addEventListener("click", () => {
      searchInput.value = "";
      filterProducts();
      searchInput.focus();
    });
  }
}

function initializeFavorites() {
  const favoriteButtons = Array.from(document.querySelectorAll("[data-favorite]"));
  const favoriteCount = document.querySelector("#favorites-count");
  const favoriteList = document.querySelector("#favorites-list");
  const emptyMessage = document.querySelector("#favorites-empty");

  if (favoriteButtons.length === 0 || !favoriteCount || !favoriteList || !emptyMessage) return;

  const favorites = new Set();

  function renderFavorites() {
    favoriteCount.textContent = String(favorites.size);
    favoriteList.replaceChildren();

    favorites.forEach((productName) => {
      const item = document.createElement("li");
      const name = document.createElement("span");
      const removeButton = document.createElement("button");

      name.textContent = productName;
      removeButton.type = "button";
      removeButton.textContent = "Remove";
      removeButton.setAttribute("aria-label", `Remove ${productName} from favourites`);
      removeButton.addEventListener("click", () => toggleFavorite(productName));
      item.append(name, removeButton);
      favoriteList.append(item);
    });

    const hasFavorites = favorites.size > 0;
    favoriteList.hidden = !hasFavorites;
    emptyMessage.hidden = hasFavorites;
  }

  function toggleFavorite(productName) {
    if (!productName) return;

    if (favorites.has(productName)) favorites.delete(productName);
    else favorites.add(productName);

    favoriteButtons.forEach((button) => {
      if (button.dataset.favorite !== productName) return;
      const isFavorite = favorites.has(productName);
      button.setAttribute("aria-pressed", String(isFavorite));
      button.textContent = isFavorite ? "Remove from favourites" : "Add to favourites";
    });

    renderFavorites();
  }

  favoriteButtons.forEach((button) => {
    button.addEventListener("click", () => toggleFavorite(button.dataset.favorite));
  });

  renderFavorites();
}

function initializeRegistrationForm() {
  const form = document.querySelector("#registration-form");
  if (!form) return;

  const fields = {
    company: form.querySelector("#company-name"),
    email: form.querySelector("#contact-email"),
    type: form.querySelector("#business-type"),
    message: form.querySelector("#enquiry-message"),
  };
  const errors = {
    company: form.querySelector("#company-error"),
    email: form.querySelector("#email-error"),
    type: form.querySelector("#type-error"),
    message: form.querySelector("#message-error"),
  };
  const summary = form.querySelector("#form-summary");

  if (Object.values(fields).some((field) => !field)
    || Object.values(errors).some((error) => !error)
    || !summary) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const values = {
      company: fields.company.value.trim(),
      email: fields.email.value.trim(),
      type: fields.type.value.trim(),
      message: fields.message.value.trim(),
    };

    Object.entries(values).forEach(([key, value]) => {
      fields[key].value = value;
    });

    const messages = {
      company: values.company.length < 3 ? "Enter a company name with at least 3 characters." : "",
      email: values.email && fields.email.validity.valid ? "" : "Enter a valid email address.",
      type: values.type ? "" : "Choose a business type.",
      message: values.message.length < 10 ? "Add a message with at least 10 characters." : "",
    };
    let hasErrors = false;

    Object.keys(errors).forEach((key) => {
      errors[key].textContent = messages[key];
      fields[key].setAttribute("aria-invalid", String(Boolean(messages[key])));
      if (messages[key]) hasErrors = true;
    });

    if (hasErrors) {
      summary.hidden = true;
      const firstInvalidField = Object.keys(errors).find((key) => messages[key]);
      fields[firstInvalidField].focus();
      return;
    }

    summary.replaceChildren();
    const heading = document.createElement("h2");
    const note = document.createElement("p");
    const details = document.createElement("ul");

    heading.textContent = "Enquiry summary";
    note.textContent = "Your details are shown here for this demonstration only. Nothing has been sent or saved.";

    [
      ["Company", values.company],
      ["Business email", values.email],
      ["Business type", values.type],
      ["Enquiry", values.message],
    ].forEach(([label, value]) => {
      const item = document.createElement("li");
      item.textContent = `${label}: ${value}`;
      details.append(item);
    });

    summary.append(heading, note, details);
    summary.hidden = false;
    summary.focus();
  });
}

initializeMobileNavigation();
initializeProductSearch();
initializeFavorites();
initializeRegistrationForm();
