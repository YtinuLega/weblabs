// Завдання 1.1. Клік по картинці пише ширину в консоль
let pictures = document.querySelectorAll('.gallery img');
pictures.forEach(function (pic) {
    pic.addEventListener('click', function () {
        console.log(this.width);
    });
});

// Завдання 1.2. Наведення копіює href у title.
// Прапорець не дає перезаписувати title повторно
let refs = document.querySelectorAll('.refs a');
refs.forEach(function (link) {
    let saved = false;
    link.addEventListener('mouseover', function () {
        if (saved) return;
        link.title = link.href;
        saved = true;
    });
});

// Завдання 1.3. Клік по полю показує value в абзаці #output
let plainFields = document.querySelectorAll('.field-set input');
plainFields.forEach(function (field) {
    field.addEventListener('click', function () {
        document.getElementById('output').textContent = this.value;
    });
});

// Завдання 1.4. Лічильник кліків: 0 -> консоль, далі -> alert
let countFields = document.querySelectorAll('.field-pack input');
countFields.forEach(function (field) {
    let hits = 0;
    field.addEventListener('click', function () {
        if (hits === 0) {
            console.log(this.value);
        } else {
            alert(this.value);
        }
        hits++;
    });
});

// Завдання 1.5. Слово-число замінюємо його квадратом
let wordToNum = {
    'нуль': 0, 'один': 1, 'два': 2, 'три': 3, 'чотири': 4, 'п\'ять': 5,
    'шість': 6, 'сім': 7, 'вісім': 8, 'дев\'ять': 9, 'десять': 10
};

let digitParas = document.querySelectorAll('.digits p');
digitParas.forEach(function (para) {
    let replaced = false;
    para.addEventListener('click', function () {
        if (replaced) return;
        let key = this.textContent.trim().toLowerCase();
        let value = wordToNum[key];
        this.textContent = key + ' → ' + value * value;
        replaced = true;
    });
});

// Завдання 2. Плитка перемикає колір через прапорець
let tiles = document.querySelectorAll('.tile');
tiles.forEach(function (tile) {
    let isRed = false;
    tile.addEventListener('click', function () {
        isRed = !isRed;
        this.style.background = isRed ? '#dc2626' : '#16a34a';
    });
});
