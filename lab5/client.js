// Клієнтська частина: надсилаємо число на сервер через fetch (AJAX)
// та показуємо повідомлення з результатом.

const valueField = document.getElementById('valueField');
const runBtn = document.getElementById('runBtn');
const output = document.getElementById('output');

// асинхронний запит до сервера на /square
async function requestSquare() {
    const raw = valueField.value.trim();

    // перевірка введення перед відправкою
    if (raw === '' || isNaN(raw)) {
        output.textContent = 'Будь ласка, введіть число';
        return;
    }

    try {
        const response = await fetch('/square?number=' + encodeURIComponent(raw));

        if (!response.ok) {
            output.textContent = 'Сервер не зміг обробити запит';
            return;
        }

        const data = await response.json();
        output.textContent = 'Квадрат числа ' + data.number + ' дорівнює ' + data.square;
    } catch (err) {
        // мережева або інша помилка
        output.textContent = 'Не вдалося звʼязатися із сервером';
    }
}

runBtn.addEventListener('click', requestSquare);
