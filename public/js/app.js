const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const newsContainer = document.getElementById("newsContainer");
const savedContainer = document.getElementById("savedContainer");
const errorMessage = document.getElementById("errorMessage");

const STORAGE_KEY = "savedNews";

function getSavedNews() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveNews(article) {
  const saved = getSavedNews();
  if (!article || !article.url) return;

  const exists = saved.some((item) => item.url === article.url);
  if (exists) {
    showError("Новость уже сохранена.");
    return;
  }

  saved.unshift(article);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  renderSavedNews();
  showError("Новость добавлена в избранное.", true);
}

function removeSavedNews(url) {
  const saved = getSavedNews().filter((item) => item.url !== url);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
  renderSavedNews();
}

function renderSavedNews() {
  const saved = getSavedNews();

  if (!saved.length) {
    savedContainer.innerHTML = "<p class=\"empty\">Здесь будут ваши избранные новости.</p>";
    return;
  }

  savedContainer.innerHTML = saved
    .map(
      (article) => `
        <div class="article">
          <h3>${article.title || "Без названия"}</h3>
          <p>${article.description || ""}</p>
          <div class="article-actions">
            <a href="${article.url || "#"}" target="_blank" rel="noreferrer">Открыть</a>
            <button class="remove-btn" data-url="${article.url}">Удалить</button>
          </div>
        </div>
      `,
    )
    .join("");
}

function showError(message, success = false) {
  if (!errorMessage) return;
  errorMessage.textContent = message;
  errorMessage.className = success ? "success" : "error";
}

function clearError() {
  if (!errorMessage) return;
  errorMessage.textContent = "";
  errorMessage.className = "";
}

function renderNews(articles) {
  if (!Array.isArray(articles) || !articles.length) {
    newsContainer.innerHTML = "<p class=\"empty\">Ничего не найдено. Попробуйте другой запрос.</p>";
    return;
  }

  newsContainer.innerHTML = articles
    .map((article) => {
      const safeArticle = {
        title: article.title || "Без названия",
        description: article.description || "",
        url: article.url || "#",
      };

      const data = encodeURIComponent(JSON.stringify(safeArticle));

      return `
        <div class="article">
          <h3>${safeArticle.title}</h3>
          <p>${safeArticle.description}</p>
          <div class="article-actions">
            <a href="${safeArticle.url}" target="_blank" rel="noreferrer">Читать</a>
            <button class="save-btn" data-article="${data}">Сохранить</button>
          </div>
        </div>
      `;
    })
    .join("");
}

async function searchNews(query) {
  clearError();

  if (!query) {
    showError("Введите тему для поиска.");
    return;
  }

  newsContainer.innerHTML = "<p class=\"loading\">Загрузка...</p>";

  try {
    const res = await fetch(`/api/news?q=${encodeURIComponent(query)}`);
    const data = await res.json();

    if (!res.ok) {
      showError(data.error || "Ошибка получения новостей.");
      newsContainer.innerHTML = "";
      return;
    }

    renderNews(data);
  } catch (error) {
    showError("Сервер недоступен. Попробуйте позже.");
    newsContainer.innerHTML = "";
  }
}

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  searchNews(query);
});

searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    searchBtn.click();
  }
});

newsContainer.addEventListener("click", (event) => {
  if (!event.target.matches(".save-btn")) return;
  const articleData = event.target.dataset.article;

  if (!articleData) return;

  const article = JSON.parse(decodeURIComponent(articleData));
  saveNews(article);
});

savedContainer.addEventListener("click", (event) => {
  if (!event.target.matches(".remove-btn")) return;
  const url = event.target.dataset.url;
  removeSavedNews(url);
});

renderSavedNews();