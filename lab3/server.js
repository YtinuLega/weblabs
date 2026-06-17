// Додаткове завдання: сервер на Express. Сторінку віддаємо через окремі роути.
// Запуск: спершу npm install, далі node server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// статичні файли з теки js (тут лежить calc.js)
app.use('/js', express.static(path.join(__dirname, 'js')));

// корінь сайту
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// окрема адреса для калькулятора
app.get('/calculator', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Сервер працює: http://localhost:${PORT}`);
});
