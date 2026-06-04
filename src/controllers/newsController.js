const { getNews } = require("../services/newsService");

async function searchNews(req, res) {
  try {
    
    // Получаем из запроса q
    // Это то, что пользователь введет в поиск
    const query = req.query.q;

    // Если запроса нет - ошибка
    if (!query) {
      return res.status(400).json({ error: "Query required" });
    }
    
    // Вызываем сервис
    const articles = await getNews(query);

    // Прикрепляем к ответу полученные новости
    res.json(articles);
  } catch (error) {
    // Возвращаем понятное сообщение об ошибке клиенту для отладки
    const message = error && error.message ? error.message : "Failed to fetch news";
    res.status(500).json({ error: message });
  }
}

// Экспортируем
module.exports = { searchNews };