// ===== Завдання 1. День тижня з єдиного словника =====

const locale = {
    ua: {
        prompt: 'Введіть номер дня тижня (1..7)?',
        error: 'Хибне значення, спробуйте ще раз',
        names: ['Понеділок', 'Вівторок', 'Середа', 'Четвер', "П'ятниця", 'Субота', 'Неділя']
    },
    en: {
        prompt: 'Enter the weekday number (1..7)?',
        error: 'Wrong value, try again',
        names: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
    }
};

function showWeekday() {
    let code;
    // питаємо мову поки не отримаємо ua або en
    while (true) {
        let reply = prompt('Оберіть мову "ua" або "en"?');
        if (reply === null) return;
        reply = reply.trim().toLowerCase();
        if (reply === 'ua' || reply === 'en') {
            code = reply;
            break;
        }
        alert('Хибне значення, спробуйте ще раз');
    }

    // питаємо номер дня з контролем діапазону
    let num;
    while (true) {
        let reply = prompt(locale[code].prompt);
        if (reply === null) return;
        num = Number(reply);
        if (Number.isInteger(num) && num >= 1 && num <= 7) {
            break;
        }
        alert(locale[code].error);
    }

    alert(locale[code].names[num - 1]);
}


// ===== Завдання 2. Електрична мережа (ООП) =====

class Generator {
    constructor(output) {
        this.output = output; // МВт, стабільно вдень і вночі
    }
    supply() {
        return this.output;
    }
}

class SunArray {
    constructor(output) {
        this.output = output; // МВт лише за світла
    }
    supply(period) {
        return period === 'day' ? this.output : 0;
    }
}

class Building {
    constructor(flats) {
        this.flats = flats;
    }
    demand(period) {
        let perFlat = period === 'day' ? 4 : 1;  // кВт на квартиру
        return this.flats * perFlat / 1000;       // у МВт
    }
}

class Cable {
    constructor(throughput, rate) {
        this.throughput = throughput; // МВт через лінію
        this.rate = rate;             // у.о. за МВт
    }
}

class Grid {
    constructor() {
        this.sources = [];
        this.buildings = [];
        this.cables = [];
    }

    attach(unit) {
        if (unit instanceof Building) {
            this.buildings.push(unit);
        } else if (unit instanceof Cable) {
            this.cables.push(unit);
        } else {
            this.sources.push(unit);
        }
    }

    // сумарне виробництво за період
    totalSupply(period) {
        return this.sources.reduce((sum, s) => sum + s.supply(period), 0);
    }

    // сумарне споживання за період
    totalDemand(period) {
        return this.buildings.reduce((sum, b) => sum + b.demand(period), 0);
    }

    // прокачуємо обсяг по впорядкованих лініях
    route(cables, volume) {
        let done = 0;
        let cost = 0;
        for (let cable of cables) {
            if (volume <= 0) break;
            let part = Math.min(cable.throughput, volume);
            done += part;
            cost += part * cable.rate;
            volume -= part;
        }
        return { done, cost };
    }

    settle(period) {
        let supply = this.totalSupply(period);
        let demand = this.totalDemand(period);
        let diff = supply - demand;

        let report = { supply, demand, deal: 'баланс', volume: 0, sum: 0 };

        if (diff < 0) {
            // дефіцит, докуповуємо по найдешевших лініях
            let ordered = this.cables.slice().sort((a, b) => a.rate - b.rate);
            let r = this.route(ordered, -diff);
            report.deal = 'купити';
            report.volume = r.done;
            report.sum = r.cost;
        } else if (diff > 0) {
            // надлишок, продаємо по найдорожчих лініях
            let ordered = this.cables.slice().sort((a, b) => b.rate - a.rate);
            let r = this.route(ordered, diff);
            report.deal = 'продати';
            report.volume = r.done;
            report.sum = r.cost;
        }
        return report;
    }
}

// прибираємо зайві дробові хвости при виводі
function trim(n) {
    return Math.round(n * 1000) / 1000;
}

function calcGrid() {
    let grid = new Grid();

    // склад мережі: вдень буде дефіцит, вночі надлишок
    grid.attach(new Generator(1));
    grid.attach(new SunArray(0.5));
    grid.attach(new Building(300));
    grid.attach(new Building(250));
    grid.attach(new Cable(40, 3));
    grid.attach(new Cable(25, 5));

    let lines = [];
    [['day', 'Вдень'], ['night', 'Вночі']].forEach(function (slot) {
        let period = slot[0];
        let title = slot[1];
        let r = grid.settle(period);

        lines.push(title + ':');
        lines.push('  вироблено: ' + trim(r.supply) + ' МВт');
        lines.push('  спожито:   ' + trim(r.demand) + ' МВт');

        if (r.deal === 'купити') {
            lines.push('  бракує ' + trim(r.volume) + ' МВт, докупівля на ' + trim(r.sum) + ' у.о.');
        } else if (r.deal === 'продати') {
            lines.push('  надлишок ' + trim(r.volume) + ' МВт, продаж на ' + trim(r.sum) + ' у.о.');
        } else {
            lines.push('  мережа збалансована');
        }
        lines.push('');
    });

    let text = lines.join('\n');
    let box = document.getElementById('gridReport');
    if (box) box.textContent = text;
    console.log(text);
}

// експорт класів для перевірки в Node
if (typeof module !== 'undefined') {
    module.exports = { Generator, SunArray, Building, Cable, Grid };
}
