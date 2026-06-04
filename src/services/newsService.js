const axios = require("axios");

async function getNews(query) {
  // Проверим, что в окружении есть ключ
  if (!process.env.NEWS_API_KEY) {
    throw new Error("Missing NEWS_API_KEY in environment (.env)");
  }

  try {
    // Отправляем запрос на newsapi
    const response = await axios.get("https://newsapi.org/v2/everything", {
      // Передаем в запрос:
      params: {
        q: query, // Что мы ищем
        apiKey: process.env.NEWS_API_KEY, // api ключ
        pageSize: 10, // Сколько новостей нужно
      },
    });

    // Из всего ответа от newsapi нам нужны только articles (новости)
    return response.data.articles;
  } catch (error) {
    // Упростим сообщение об ошибке для контроллера
    if (error.response && error.response.data) {
      const msg = error.response.data.message || JSON.stringify(error.response.data);
      throw new Error(`NewsAPI error: ${error.response.status} ${msg}`);
    }
    throw new Error(error.message || "Failed to fetch news");
  }
}

// Экспортируем функцию
// Чтобы ее можно было вызвать из другого файла
module.exports = { getNews };