// Dodatkove zavdannia: server na Express.
// Storinky gry viddaiutsia okremymy routamy.
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// statyka (style.css, game.js, kartynky)
app.use(express.static(__dirname));

// golovna storinka
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// storinka z groiu
app.get('/game', (req, res) => {
    res.sendFile(path.join(__dirname, 'game.html'));
});

app.listen(PORT, () => {
    console.log(`Server zapushcheno: http://localhost:${PORT}`);
});
