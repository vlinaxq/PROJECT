# NewsPulse

NewsPulse — прототип новостного сайта, на котором можно искать статьи и сохранять любимые новости в браузере.

## Что делает проект
- поиск новостей через backend
- сохранение избранных новостей в `localStorage`
- красивый интерфейс на HTML/CSS/JS

## Как скачать проект
```bash
git clone https://github.com/vlinaxq/PROJECT.git
cd news-main
npm install
```

## Как запустить проект
1. Создайте файл `.env` в корне проекта.
2. Добавьте в него ключ от NewsAPI и порт:
   ```env
   NEWS_API_KEY=ваш_api_key
   PORT=3000
   ```
3. Запустите сервер:
   ```bash
   npm run dev
   ```
4. Откройте браузер и перейдите на:
   ```
   http://localhost:3000
   ```

## Структура проекта
- `src/` — backend на Node.js и Express
- `public/` — фронтенд: HTML, CSS, JavaScript
- `.env.example` — пример файла с настройками
- `.gitignore` — исключает секреты и `node_modules`

## Примечания
- Сохраненные новости остаются в браузере даже после перезагрузки.
- Если не хотите использовать `npm run dev`, можно запустить `npm start`.
