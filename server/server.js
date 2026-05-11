import http from 'http'
import fs from 'fs'

const server = http.createServer((req, res) => {

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Обработка Preflight-запросов (браузер иногда присылает их перед основным)
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // 1. Проверяем путь запроса
  if (req.url === '/data' && req.method === 'GET') {
    
    fs.readFile('server/data.json', 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: "Файл не найден" }));
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(data);
    });

  } else if (req.url === '/') {
    // Ответ для главной страницы
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Это главная страница. Перейдите на /data, чтобы увидеть JSON.');

  } else {
    // Ответ для всех остальных путей (404)
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404: Страница не найдена');
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Сервер запущен. Данные тут: http://localhost:${PORT}/data`);
});
