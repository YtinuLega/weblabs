// React підключений з CDN без збірки, тому пишемо через React.createElement.
const el = React.createElement;

// Класова компонента: коротко про захоплення
class GuitarIntro extends React.Component {
    render() {
        return el('section', { className: 'panel' },
            el('h1', null, 'Моє захоплення - гра на гітарі'),
            el('p', null,
                'Гітару взяв до рук три роки тому і відтоді граю майже щовечора. ' +
                'Починав з простих акордів, тепер розбираю улюблені пісні на слух ' +
                'і потроху пробую фінгерстайл.')
        );
    }
}

// Функціональна компонента: список того, що дає це захоплення (дані через props)
function GuitarFacts(props) {
    return el('section', { className: 'panel' },
        el('h2', null, 'Що мені це дає'),
        el('ul', null,
            props.items.map((line, idx) => el('li', { key: idx }, line))
        )
    );
}

// Головна компонента
function Page() {
    const facts = [
        'Гарний спосіб відпочити після пар',
        'Можна зібратися з друзями і пограти разом',
        'Тренує слух, відчуття ритму і терпіння'
    ];
    return el('main', { className: 'middle' },
        el(GuitarIntro, null),
        el(GuitarFacts, { items: facts })
    );
}

const root = ReactDOM.createRoot(document.getElementById('app'));
root.render(el(Page, null));
