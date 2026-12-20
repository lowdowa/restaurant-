// Мобильное меню
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", function () {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.textContent = isOpen ? "✕" : "☰";
});

// Закрываем мобильное меню после перехода по ссылке
document.querySelectorAll(".nav-links a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.textContent = "☰";
  });
});

// Фильтр блюд по категориям и поиску
const categoryButtons = document.querySelectorAll(".category");
const menuSearch = document.getElementById("menuSearch");
const dishes = document.querySelectorAll(".dish-card");
const emptyMessage = document.getElementById("emptyMessage");
let activeCategory = "all";

function filterMenu() {
  const searchText = menuSearch.value.toLowerCase().trim();
  let visibleCount = 0;

  dishes.forEach(function (dish) {
    const matchesCategory = activeCategory === "all" || dish.dataset.category === activeCategory;
    const matchesSearch = dish.dataset.name.toLowerCase().includes(searchText);
    const showDish = matchesCategory && matchesSearch;

    dish.hidden = !showDish;
    if (showDish) visibleCount++;
  });

  emptyMessage.hidden = visibleCount !== 0;
}

categoryButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    categoryButtons.forEach(function (item) {
      item.classList.remove("active");
    });
    button.classList.add("active");
    activeCategory = button.dataset.category;
    filterMenu();
  });
});

menuSearch.addEventListener("input", filterMenu);

// Добавление отзывов на страницу
const reviewForm = document.getElementById("reviewForm");
const reviewList = document.getElementById("reviewList");
const formMessage = document.getElementById("formMessage");

reviewForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const review = document.getElementById("guestReview").value.trim();
  const rating = document.getElementById("guestRating").value;

  if (!name || !review) {
    formMessage.textContent = "Пожалуйста, заполните обязательные поля.";
    return;
  }

  const card = document.createElement("article");
  card.className = "review-card";

  const stars = document.createElement("div");
  stars.className = "review-stars";
  stars.textContent = "★".repeat(Number(rating)) + "☆".repeat(5 - Number(rating));

  const title = document.createElement("h3");
  title.textContent = name;

  const text = document.createElement("p");
  text.textContent = review;

  card.append(stars, title, text);
  reviewList.prepend(card);

  reviewForm.reset();
  formMessage.textContent = "Спасибо! Ваш отзыв добавлен на страницу.";
});

// Построение маршрута с использованием геолокации браузера
const locationButton = document.getElementById("locationButton");
const locationMessage = document.getElementById("locationMessage");

locationButton.addEventListener("click", function () {
  if (!navigator.geolocation) {
    locationMessage.textContent = "Ваш браузер не поддерживает определение местоположения.";
    return;
  }

  locationMessage.textContent = "Определяем ваше местоположение...";

  navigator.geolocation.getCurrentPosition(
    function (position) {
      const latitude = position.coords.latitude;
      const longitude = position.coords.longitude;
      const destination = encodeURIComponent("ул. Центральная, 12");
      const routeUrl = "https://www.google.com/maps/dir/?api=1&origin=" +
        latitude + "," + longitude + "&destination=" + destination;
      window.open(routeUrl, "_blank", "noopener");
      locationMessage.textContent = "Маршрут открыт в Google Картах.";
    },
    function () {
      locationMessage.textContent = "Не удалось определить местоположение. Разрешите доступ к геолокации.";
    }
  );
});
