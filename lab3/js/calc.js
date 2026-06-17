// Калькулятор. Розмітку і всі стилі будуємо прямо з JavaScript, без css файлу.

// ---- поточний стан ----
let shown = '0';          // те, що бачимо на екрані
let savedValue = null;    // перший збережений операнд
let action = null;        // обраний знак дії
let resetOnType = false;  // чи треба почати ввід заново

// ---- готуємо сторінку ----
let page = document.body.style;
page.margin = '0';
page.minHeight = '100vh';
page.display = 'flex';
page.justifyContent = 'center';
page.alignItems = 'center';
page.background = '#eef1f6';
page.fontFamily = '"Segoe UI", Tahoma, sans-serif';

// корпус калькулятора
let box = document.createElement('div');
box.style.width = 'min(330px, 90vw)';
box.style.background = '#ffffff';
box.style.borderRadius = '20px';
box.style.padding = '20px';
box.style.boxShadow = '0 12px 30px rgba(80, 100, 140, 0.18)';
document.body.appendChild(box);

// табло
let panel = document.createElement('div');
panel.textContent = shown;
panel.style.background = '#f3f5f9';
panel.style.color = '#1f2a44';
panel.style.fontSize = '36px';
panel.style.fontWeight = '600';
panel.style.textAlign = 'right';
panel.style.padding = '18px 14px';
panel.style.borderRadius = '14px';
panel.style.marginBottom = '18px';
panel.style.border = '1px solid #dfe4ee';
panel.style.overflow = 'hidden';
panel.style.whiteSpace = 'nowrap';
box.appendChild(panel);

// сітка під кнопки
let board = document.createElement('div');
board.style.display = 'grid';
board.style.gridTemplateColumns = 'repeat(4, 1fr)';
board.style.gap = '10px';
box.appendChild(board);

// рядки кнопок, по чотири в кожному
let rows = [
    ['C', '←', '%', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '=']
];

// підбираємо колір кнопки під її роль
function pickColors(label) {
    if ('+-*/%'.indexOf(label) !== -1) {
        return { bg: '#4a7bf7', fg: '#ffffff' };   // знаки дій
    }
    if (label === '=') {
        return { bg: '#f5a623', fg: '#ffffff' };    // дорівнює
    }
    if (label === 'C' || label === '←') {
        return { bg: '#e9edf5', fg: '#54607a' };    // службові
    }
    return { bg: '#ffffff', fg: '#1f2a44' };        // цифри і крапка
}

rows.forEach(function (row) {
    row.forEach(function (label) {
        let key = document.createElement('button');
        key.textContent = label;
        key.style.fontSize = '21px';
        key.style.fontWeight = '500';
        key.style.padding = '17px 0';
        key.style.borderRadius = '14px';
        key.style.cursor = 'pointer';
        key.style.transition = 'filter 0.1s';

        let colors = pickColors(label);
        key.style.background = colors.bg;
        key.style.color = colors.fg;
        // цифрові кнопки лишаємо з тонкою рамкою, решта без неї
        key.style.border = (colors.bg === '#ffffff') ? '1px solid #dfe4ee' : 'none';

        // нуль займає дві колонки в нижньому ряду
        if (label === '0') {
            key.style.gridColumn = 'span 2';
        }

        // легке затемнення під час наведення
        key.addEventListener('mouseenter', function () {
            key.style.filter = 'brightness(0.95)';
        });
        key.addEventListener('mouseleave', function () {
            key.style.filter = 'none';
        });

        key.addEventListener('click', function () {
            handle(label);
        });
        board.appendChild(key);
    });
});

// ---- обробка натискань ----
function handle(label) {
    if (label >= '0' && label <= '9') {
        typeDigit(label);
    } else if (label === '.') {
        typeDot();
    } else if (label === 'C') {
        resetAll();
    } else if (label === '←') {
        eraseLast();
    } else if (label === '=') {
        finish();
    } else {
        setAction(label);
    }
    panel.textContent = shown;
}

// додаємо цифру до табло
function typeDigit(d) {
    if (resetOnType) {
        shown = d;
        resetOnType = false;
    } else {
        shown = (shown === '0') ? d : shown + d;
    }
}

// додаємо десяткову крапку, якщо її ще немає
function typeDot() {
    if (resetOnType) {
        shown = '0.';
        resetOnType = false;
        return;
    }
    if (shown.indexOf('.') === -1) {
        shown += '.';
    }
}

// запам'ятовуємо знак дії і перший операнд
function setAction(sign) {
    let current = parseFloat(shown);
    // якщо щойно обрали дію і ще нічого не ввели, просто міняємо знак
    if (action !== null && resetOnType) {
        action = sign;
        return;
    }
    if (savedValue === null) {
        savedValue = current;
    } else if (action) {
        let out = compute(savedValue, current, action);
        shown = String(out);
        savedValue = out;
    }
    action = sign;
    resetOnType = true;
}

// рахуємо результат при натисканні дорівнює
function finish() {
    if (action === null || resetOnType) {
        return;
    }
    let current = parseFloat(shown);
    let out = compute(savedValue, current, action);
    shown = String(out);
    savedValue = null;
    action = null;
    resetOnType = true;
}

// саме обчислення для двох чисел
function compute(a, b, sign) {
    let res;
    if (sign === '+') {
        res = a + b;
    } else if (sign === '-') {
        res = a - b;
    } else if (sign === '*') {
        res = a * b;
    } else if (sign === '/') {
        res = (b === 0) ? 'Помилка' : a / b;
    } else if (sign === '%') {
        res = a % b;
    }
    // прибираємо довгий хвіст у дробів
    if (typeof res === 'number') {
        res = Math.round(res * 1e8) / 1e8;
    }
    return res;
}

// повне очищення
function resetAll() {
    shown = '0';
    savedValue = null;
    action = null;
    resetOnType = false;
}

// стираємо останній символ
function eraseLast() {
    if (shown === 'Помилка') {
        resetAll();
        return;
    }
    shown = (shown.length > 1) ? shown.slice(0, -1) : '0';
}
