// Додаткове завдання: невеликий сервер на Express.
// Окремі роути віддають головну сторінку та сторінку гри.
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// віддача статичних файлів style.css та game.js
app.use(express.static(__dirname));

// головна сторінка
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// сторінка з ігровим полем
app.get('/game', (req, res) => {
    res.sendFile(path.join(__dirname, 'game.html'));
});

app.listen(PORT, () => {
    console.log(`Сервер працює за адресою http://localhost:${PORT}`);
});
