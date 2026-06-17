// Виводить готовий текст у блок під завданням
function print(id, text) {
    document.getElementById(id).textContent = text;
}

// 1. Скільки секунд лишається понад цілі хвилини
function leftoverSeconds(total) {
    return total % 60;
}
function task1() {
    print('res1', 'leftoverSeconds(125) = ' + leftoverSeconds(125) + '\nleftoverSeconds(60) = ' + leftoverSeconds(60));
}

// 2. Периметр правильного багатокутника
function polygonPerimeter(side, count) {
    return side * count;
}
function task2() {
    print('res2', 'polygonPerimeter(5, 6) = ' + polygonPerimeter(5, 6));
}

// 3. Гра FizzBuzz від 1 до n
function buildFizzBuzz(n) {
    const result = [];
    for (let i = 1; i <= n; i++) {
        if (i % 15 === 0) {
            result.push('fizzbuzz');
        } else if (i % 3 === 0) {
            result.push('fizz');
        } else if (i % 5 === 0) {
            result.push('buzz');
        } else {
            result.push(i);
        }
    }
    return result;
}
function task3() {
    const seq = buildFizzBuzz(20);
    console.log(seq.join('\n'));
    print('res3', seq.join(', '));
}

// 4. Середнє арифметичне трьох чисел
function averageOfThree(a, b, c) {
    return (a + b + c) / 3;
}
function task4() {
    print('res4', 'averageOfThree(10, 20, 30) = ' + averageOfThree(10, 20, 30));
}

// 5. Перевірка подільності трьома різними способами
function divisibleBranch(n, x, y) {
    if (n % x === 0 && n % y === 0) {
        return true;
    } else {
        return false;
    }
}
function divisibleTernary(n, x, y) {
    return (n % x === 0 && n % y === 0) ? true : false;
}
function divisibleDirect(n, x, y) {
    return n % x === 0 && n % y === 0;
}
function task5() {
    const n = 24, x = 2, y = 3;
    print('res5',
        'через if:          ' + divisibleBranch(n, x, y) + '\n' +
        'тернарний оператор: ' + divisibleTernary(n, x, y) + '\n' +
        'прямий вираз:       ' + divisibleDirect(n, x, y));
}

// 6. Генерація масиву та його статистика
function makeRandomArray(size) {
    const arr = [];
    for (let i = 0; i < size; i++) {
        // числа в діапазоні від -20 до 20
        arr.push(Math.floor(Math.random() * 41) - 20);
    }
    return arr;
}
function task6() {
    const arr = makeRandomArray(10);
    // сума через reduce
    const total = arr.reduce((acc, value) => acc + value, 0);
    // max та min через сортування копії масиву
    const sorted = arr.slice().sort((a, b) => a - b);
    const minValue = sorted[0];
    const maxValue = sorted[sorted.length - 1];
    const odds = arr.filter((value) => value % 2 !== 0);
    print('res6',
        'Масив:    [' + arr.join(', ') + ']\n' +
        'Максимум: ' + maxValue + '\n' +
        'Мінімум:  ' + minValue + '\n' +
        'Сума:     ' + total + '\n' +
        'Середнє:  ' + (total / arr.length) + '\n' +
        'Непарні:  [' + odds.join(', ') + ']');
}

// 7. Матриця 5x5 та обробка головної діагоналі
function renderMatrix(matrix) {
    return matrix
        .map((row) => row.map((value) => String(value).padStart(3, ' ')).join(' '))
        .join('\n');
}
function task7() {
    const size = 5;
    const matrix = [];
    for (let i = 0; i < size; i++) {
        const row = [];
        for (let j = 0; j < size; j++) {
            // числа від -9 до 9
            row.push(Math.floor(Math.random() * 19) - 9);
        }
        matrix.push(row);
    }

    const original = renderMatrix(matrix);

    for (let i = 0; i < size; i++) {
        const diagonal = matrix[i][i];
        if (diagonal < 0) {
            matrix[i][i] = 0;
        } else if (diagonal > 0) {
            matrix[i][i] = 1;
        }
    }

    print('res7', 'До:\n' + original + '\n\nПісля:\n' + renderMatrix(matrix));
}

// 8. Чотири арифметичні дії
function sum(a, b) {
    return a + b;
}
function diff(a, b) {
    return a - b;
}
function product(a, b) {
    return a * b;
}
function quotient(a, b) {
    if (b === 0) {
        return 'Ділення на нуль неможливе';
    }
    return a / b;
}
function task8(operation) {
    const a = Number(document.getElementById('valA').value);
    const b = Number(document.getElementById('valB').value);
    let result;
    switch (operation) {
        case '+':
            result = sum(a, b);
            break;
        case '-':
            result = diff(a, b);
            break;
        case '*':
            result = product(a, b);
            break;
        default:
            result = quotient(a, b);
    }
    print('res8', a + ' ' + operation + ' ' + b + ' = ' + result);
}

// 9. Аналіз введеного числа
function checkPrime(n) {
    if (n < 2) {
        return false;
    }
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}
function task9() {
    const n = Number(document.getElementById('val9').value);
    const divisors = [2, 5, 3, 6, 9].filter((d) => n % d === 0);
    let sign;
    if (n > 0) {
        sign = 'позитивне';
    } else if (n < 0) {
        sign = 'негативне';
    } else {
        sign = 'нуль';
    }
    print('res9',
        'Число: ' + n + '\n' +
        'Знак: ' + sign + '\n' +
        'Просте: ' + (checkPrime(n) ? 'так' : 'ні') + '\n' +
        'Ділиться без залишку на: ' + (divisors.length ? divisors.join(', ') : 'жодне з 2,5,3,6,9'));
}

// 10. Перевернути масив та піднести числа до квадрату
function flipAndSquare(arr) {
    const flipped = [...arr].reverse();
    return flipped.map((item) => (typeof item === 'number' ? item * item : item));
}
function task10() {
    const arr = [4, 'world', 7, false, 2];
    print('res10',
        'Вхід:  [' + arr.join(', ') + ']\n' +
        'Вихід: [' + flipAndSquare(arr).join(', ') + ']');
}

// 11. Прибрати повторювані елементи з масиву
function uniqueValues(arr) {
    return [...new Set(arr)];
}
function task11() {
    const arr = [3, 1, 1, 5, 9, 5, 2, 8, 2, 4, 6];
    print('res11',
        'Вхід:  [' + arr.join(', ') + ']\n' +
        'Вихід: [' + uniqueValues(arr).join(', ') + ']');
}
