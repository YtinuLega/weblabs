// назви днів тижня (getDay повертає 0 для неділі) та місяців у родовому відмінку
const weekdayNames = ['неділя', 'понеділок', 'вівторок', 'середа', 'четвер', "п'ятниця", 'субота'];
const monthNames = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня',
    'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];

// доповнення числа нулем до двох розрядів
function twoDigits(value) {
    return String(value).padStart(2, '0');
}


// ===== Завдання 1. Поточний час =====

function formatNow() {
    const now = new Date();
    const clock = twoDigits(now.getHours()) + ':' + twoDigits(now.getMinutes()) + ':' + twoDigits(now.getSeconds());
    return clock + ', ' + weekdayNames[now.getDay()] + ', ' + twoDigits(now.getDate()) + ' ' +
        monthNames[now.getMonth()] + ' ' + now.getFullYear() + ' року';
}

function showNow() {
    const line = formatNow();
    document.getElementById('clockBox').textContent = line;
    console.log(line);
}


// ===== Завдання 2. Гра «Вгадай число» =====

// мітка дати та часу для запису в консоль у вигляді 02.03.2025 16:01:33
function timeMark() {
    const now = new Date();
    return twoDigits(now.getDate()) + '.' + twoDigits(now.getMonth() + 1) + '.' + now.getFullYear() + ' ' +
        twoDigits(now.getHours()) + ':' + twoDigits(now.getMinutes()) + ':' + twoDigits(now.getSeconds());
}

// підказка залежно від модуля відхилення
function temperature(gap) {
    if (gap <= 2) return 'гаряче';
    if (gap <= 8) return 'тепло';
    return 'холодно';
}

function startGame() {
    do {
        const target = Math.floor(Math.random() * 51); // діапазон 0..50
        let attempts = 0;
        let guessed = false;

        while (true) {
            const reply = prompt('Введіть число від 0 до 50:');
            if (reply === null) return; // користувач натиснув «Скасувати»
            const value = Number(reply);
            if (!Number.isInteger(value) || value < 0 || value > 50) {
                alert('Потрібне ціле число в межах від 0 до 50');
                continue;
            }

            attempts++;
            if (value === target) {
                console.log(timeMark() + ' Спроба ' + attempts + ': число ' + value + ' - вірно');
                guessed = true;
                break;
            }

            const gap = Math.abs(value - target);
            console.log(timeMark() + ' Спроба ' + attempts + ': число ' + value + ' - не вірно');
            alert('Поки що мимо, ' + temperature(gap) + '. Спробуйте знову.');
        }

        if (guessed) {
            alert('За ' + attempts + ' спроб ви вгадали число ' + target);
        }
    } while (confirm('Бажаєте зіграти ще раз?'));
}
