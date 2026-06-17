// Завдання 1. Прості числа 0..100 (цикл while)
function showPrimes() {
    let primes = [];
    let num = 2;
    while (num <= 100) {
        let prime = true;
        let div = 2;
        // достатньо перевіряти дільники до кореня з num
        while (div <= Math.sqrt(num)) {
            if (num % div === 0) {
                prime = false;
                break;
            }
            div++;
        }
        if (prime) {
            primes.push(num);
        }
        num++;
    }
    document.getElementById('box1').textContent = primes.join(', ');
    console.log(primes);
}

// Завдання 2. Парність чисел 0..10 (do..while)
function evenOdd() {
    let value = 0;
    let lines = '';
    do {
        if (value === 0) {
            lines += '0 – це нуль\n';
        } else if (value % 2 !== 0) {
            lines += value + ' – непарне число\n';
        } else {
            lines += value + ' – парне число\n';
        }
        value++;
    } while (value <= 10);
    document.getElementById('box2').textContent = lines;
    console.log(lines);
}

// Завдання 3. Ділення 10000 на 2 з підрахунком кроків
function halveDown() {
    let value = 10000;
    let steps = 0;
    while (value >= 50) {
        value /= 2;
        steps++;
    }
    console.log('значення =', value);
    console.log('кроків =', steps);
    document.getElementById('box3').textContent =
        'значення = ' + value + '\nкроків = ' + steps + '\n(подробиці у консолі)';
}

// Завдання 4. Назва місяця та пора року
function seasonInfo() {
    let n = Number(prompt('Введіть номер місяця (1-12):'));
    if (!n || n < 1 || n > 12) {
        alert('Невірне число');
        return;
    }

    let months = [
        'січень', 'лютий', 'березень', 'квітень', 'травень', 'червень',
        'липень', 'серпень', 'вересень', 'жовтень', 'листопад', 'грудень'
    ];

    let season;
    if (n >= 3 && n <= 5) {
        season = 'весна';
    } else if (n >= 6 && n <= 8) {
        season = 'літо';
    } else if (n >= 9 && n <= 11) {
        season = 'осінь';
    } else {
        season = 'зима';
    }

    alert('Місяць ' + months[n - 1] + ', пора року — ' + season);
}

// Завдання 5. Цельсій у Фаренгейт
function cToF() {
    let celsius = Number(prompt('Введіть температуру в градусах Цельсія:'));
    let fahrenheit = celsius * 9 / 5 + 32;
    alert(celsius + ' °C = ' + fahrenheit + ' °F');
}

// Завдання 6. День тижня за номером
function dayByNumber() {
    let n = Number(prompt('Введіть число від 1 до 7:'));
    let days = ['понеділок', 'вівторок', 'середа', 'четвер', "п'ятниця", 'субота', 'неділя'];
    let box = document.getElementById('box6');

    if (n >= 1 && n <= 7) {
        box.textContent = 'День тижня: ' + days[n - 1];
    } else {
        box.textContent = 'Число повинно бути від 1 до 7';
    }
}
