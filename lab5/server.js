// Серверна частина на Express.
// Отримує число через AJAX, обчислює його квадрат і повертає JSON.
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// роздаємо статичні файли (index.html, client.js, style.css)
app.use(express.static(__dirname));

// головна сторінка
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// обчислення квадрату числа
app.get('/square', (req, res) => {
    const number = Number(req.query.number);

    // якщо параметр не є числом, повертаємо помилку
    if (Number.isNaN(number)) {
        return res.status(400).json({ error: 'Передано некоректне число' });
    }

    res.json({
        number: number,
        square: number * number
    });
});

app.listen(PORT, () => {
    console.log(`Сервер працює на http://localhost:${PORT}`);
});
