
document.addEventListener('DOMContentLoaded', () => {

    const skillsData = [
        {
            id: 1,
            title: 'Аналіз графіків',
            category: 'trading',
            description: 'Технічний та фундаментальний аналіз криптовалютного ринку для пошуку оптимальних точок входу.'
        },
        {
            id: 2,
            title: 'Збірка криптопортфеля',
            category: 'investing',
            description: 'Диверсифікація активів, управління ризиками та довгострокове інвестування.'
        },
        {
            id: 3,
            title: 'P2P Арбітраж',
            category: 'trading',
            description: 'Пошук зв\'язок та заробіток на різниці курсів на різних криптовалютних біржах.'
        }
    ];


    let activeFilter = 'all'; // Поточний фільтр


    const container = document.getElementById('skills-container');
    const filterButtons = document.querySelectorAll('.filter-btn');


    function renderSkills() {
        // Очищаємо контейнер перед новим рендером
        container.innerHTML = '';

        // Обробка даних: фільтрація масиву залежно від стану
        const filteredSkills = skillsData.filter(skill => {
            if (activeFilter === 'all') return true;
            return skill.category === activeFilter;
        });

        // Створюємо HTML для кожної картки
        filteredSkills.forEach(skill => {
            const card = document.createElement('div');
            card.className = 'skill-card';

            card.innerHTML = `
                <h3>${skill.title}</h3>
                <p class="skill-desc hidden">${skill.description}</p>
                <button class="toggle-btn">Дізнатися більше</button>
            `;

            // Додаємо обробник події для кожної картки (вимога 2: видимі зміни інтерфейсу)
            const toggleBtn = card.querySelector('.toggle-btn');
            const desc = card.querySelector('.skill-desc');

            toggleBtn.addEventListener('click', () => {
                desc.classList.toggle('hidden'); // Показуємо/ховаємо опис
                toggleBtn.textContent = desc.classList.contains('hidden') ? 'Дізнатися більше' : 'Сховати';
                toggleBtn.classList.toggle('active-btn');
            });

            container.appendChild(card);
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');


            activeFilter = e.target.getAttribute('data-filter');
            renderSkills();
        });
    });


    renderSkills();
});