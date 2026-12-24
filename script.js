const catalog = [
    {
        title: 'Каталог товаров',
        children: [
            {
                title: 'Мойки',
                children: [
                    {
                        title: 'Ulgran',
                        children: [
                            { title: 'Модель 1' },
                            { title: 'Модель 2' }
                        ]
                    },
                    { title: 'Vigro Mramor' },
                    {
                        title: 'Handmade',
                        children: [
                            { title: 'Модель 1' },
                            { title: 'Модель 2' }
                        ]
                    },
                    { title: 'Vigro Glass' }
                ]
            },
            {
                title: 'Фильтры',
                children: [
                    {
                        title: 'Ulgran',
                        children: [
                            { title: 'Модель 1' },
                            { title: 'Модель 2' }
                        ]
                    },
                    { title: 'Vigro Mramor' }
                ]
            }
        ]
    }
];

function createMenu(items) {
    let html = '<ul>';

    for (let item of items) {
        html += '<li>';

        if (item.children) {
            html += '<button type="button" class="section" aria-expanded="false">' +
                '<img class="arrow" src="img/chevron-down.png" alt=""><img class="folder" src="img/folder.png" alt="">' +
                item.title + '</button>';

            // Рекурсивный вызов для вложенных пунктов.
            html += createMenu(item.children);
        } else {
            html += '<span class="leaf"><img class="folder" src="img/folder.png" alt="">' +
                item.title + '</span>';
        }

        html += '</li>';
    }

    return html + '</ul>';
}

const menu = document.getElementById('catalog');
menu.innerHTML = createMenu(catalog);

// Сначала открыт только главный раздел.
const root = menu.querySelector('.section');
root.parentElement.classList.add('open');
root.setAttribute('aria-expanded', 'true');

// Один обработчик для всего меню: событие всплывает от кнопки к каталогу.
menu.addEventListener('click', function (event) {
    const button = event.target.closest('.section');

    if (button) {
        const section = button.parentElement;
        section.classList.toggle('open');
        button.setAttribute('aria-expanded', section.classList.contains('open'));
    }
});
