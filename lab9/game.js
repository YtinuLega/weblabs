// Gra "Pidbery paru" na jQuery ta jQuery UI.
// Pole 5x5 mistyt 25 riznyh kartynok obranogo rozdilu.
// Zverhu pokazana odna z nyh, ii treba peretiagnuty na taku samu.

const POOL = 50;   // skilky kartynok u kozhnomu rozdili
const CELLS = 25;  // pole 5 na 5

let section;     // obranyj rozdil
let boardNums;   // 25 nomeriv kartynok na poli
let solved;      // indeksy vzhe znajdenyh klitynok
let active;      // nomer potochnoi kartynky

function pick(n) {
    return Math.floor(Math.random() * n);
}

// shliah do fajlu kartynky
function srcOf(n) {
    return 'images/' + section + '/' + n + '.png';
}

// vybraty 25 unikalnyh nomeriv z diapazonu 1..POOL
function chooseNumbers() {
    let bag = [];
    for (let i = 1; i <= POOL; i++) bag.push(i);
    for (let i = bag.length - 1; i > 0; i--) {
        let j = pick(i + 1);
        let tmp = bag[i]; bag[i] = bag[j]; bag[j] = tmp;
    }
    return bag.slice(0, CELLS);
}

// zbuduvaty igrove pole
function makeBoard() {
    boardNums = chooseNumbers();
    solved = [];
    $('#counter').text(0);

    let board = $('#board').empty();
    boardNums.forEach(function (n, idx) {
        let cell = $('<div class="square"></div>').data('idx', idx);
        cell.append($('<img>').attr('src', srcOf(n)));
        board.append(cell);
    });

    // kozhna klitynka pryjmaie peretiagnutu kartynku
    $('#board .square').droppable({
        accept: '#active img',
        hoverClass: 'aim',
        drop: function () { handleDrop($(this)); }
    });

    nextActive();
}

// pokazaty potochnu kartynku ta zrobyty ii peretiaguvanoiu
function drawActive() {
    let holder = $('#active').empty();
    let img = $('<img>').attr('src', srcOf(active));
    holder.append(img);
    img.draggable({ revert: 'invalid' });
}

// vziaty novu potochnu kartynku z tyh shcho shche ne znajdeni
function nextActive() {
    let rest = [];
    boardNums.forEach(function (n, i) {
        if (solved.indexOf(i) === -1) rest.push(i);
    });

    if (rest.length === 0) {
        alert('Вітаємо! Усі картинки знайдено. Граємо знову.');
        launch();
        return;
    }

    active = boardNums[rest[pick(rest.length)]];
    drawActive();
}

// obrobka skydannia kartynky na klitynku
function handleDrop(cell) {
    let idx = cell.data('idx');
    if (solved.indexOf(idx) !== -1) return;

    if (boardNums[idx] === active) {
        cell.addClass('hit');
        solved.push(idx);
        $('#counter').text(solved.length);
        nextActive();
    } else {
        alert('Це інша картинка, спробуй ще раз.');
        drawActive(); // povertaiemo kartynku na misce
    }
}

// zapusk gry za obranym rozdilom
function launch() {
    section = $('#section').val();
    makeBoard();
}

$(function () {
    $('#section').on('change', launch);
    $('#reset').on('click', launch);
    launch();
});
