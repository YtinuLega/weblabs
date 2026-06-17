// Гра "Числовий пошук" на jQuery.
// Гравець клікає числа за зростанням від 1 до 25 за обмежений час.

const CELL_COUNT = 25;                  // поле 5 на 5
const MATCH_SEC = 60;                   // тривалість однієї партії
const fontScale = [16, 22, 28, 34, 42]; // п'ять варіантів розміру шрифту

let target;       // число яке очікуємо натиснути зараз
let secLeft;      // секунди що лишились до кінця партії
let clockId;      // ідентифікатор таймера
let tryNo = 0;    // лічильник спроб для таблиці
let topRow;       // рядок таблиці з найкращим часом

// ціле число в діапазоні від lo до hi включно
function pickInt(lo, hi) {
    return Math.floor(Math.random() * (hi - lo + 1)) + lo;
}

// насичений випадковий колір тексту
function pickColor() {
    return 'rgb(' + pickInt(20, 160) + ',' + pickInt(20, 160) + ',' + pickInt(20, 160) + ')';
}

// перемішування масиву за алгоритмом Фішера Йейтса
function mix(items) {
    for (let i = items.length - 1; i > 0; i--) {
        const j = pickInt(0, i);
        const tmp = items[i];
        items[i] = items[j];
        items[j] = tmp;
    }
    return items;
}

// формуємо сітку з клітинок чисел у випадковому порядку
function makeGrid() {
    const order = [];
    for (let v = 1; v <= CELL_COUNT; v++) {
        order.push(v);
    }
    mix(order);

    const grid = $('#grid').empty();
    order.forEach(function (value) {
        $('<div class="tile"></div>')
            .text(value)
            .data('value', value)
            .css('font-size', fontScale[pickInt(0, fontScale.length - 1)] + 'px')
            .css('color', pickColor())
            .appendTo(grid);
    });
}

// запуск нової партії
function launch() {
    target = 1;
    secLeft = MATCH_SEC;
    $('#goal').text(target);
    $('#clock').text('Залишилось: ' + secLeft);
    makeGrid();

    clearInterval(clockId);
    clockId = setInterval(countdown, 1000);
}

// крок таймера раз на секунду
function countdown() {
    secLeft--;
    $('#clock').text('Залишилось: ' + secLeft);
    if (secLeft <= 0) {
        clearInterval(clockId);
        recordTry(MATCH_SEC, 'Час вийшов');
        alert('Час вийшов. Починаємо знову.');
        launch();
    }
}

// додавання рядка у таблицю статистики
function recordTry(seconds, outcome) {
    tryNo++;
    const row = $('<tr></tr>');
    row.append('<td>' + tryNo + '</td>');
    row.append('<td>' + seconds + '</td>');
    row.append('<td>' + outcome + '</td>');
    $('#scoreTable tbody').append(row);

    // позначаємо найшвидшу переможну партію
    if (outcome === 'Перемога') {
        if (!topRow || seconds < topRow.data('seconds')) {
            if (topRow) {
                topRow.removeClass('top');
            }
            row.addClass('top').data('seconds', seconds);
            topRow = row;
        }
    }
}

// реакція на клік по клітинці
function handleTile() {
    const tile = $(this);
    if (tile.hasClass('hit')) {
        return;
    }

    const value = tile.data('value');
    if (value === target) {
        tile.addClass('hit');
        target++;
        $('#goal').text(target <= CELL_COUNT ? target : '-');

        if (target > CELL_COUNT) {
            clearInterval(clockId);
            const used = MATCH_SEC - secLeft;
            recordTry(used, 'Перемога');
            alert('Вітаємо. Ви зібрали всі числа за ' + used + ' с.');
            launch();
        }
    } else {
        alert('Не вірна цифра');
    }
}

$(function () {
    $('#grid').on('click', '.tile', handleTile);
    $('#resetBtn').on('click', launch);
    launch();
});
