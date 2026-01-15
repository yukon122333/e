// Данные для Эко-справочника
const guideData = [
    {
        id: 1,
        title: "Загрязнение воздуха",
        icon: "fas fa-smog",
        content: "Основные источники загрязнения атмосферы и их влияние на здоровье и экосистемы.",
        facts: [
            "Транспорт - основной источник загрязнения в городах",
            "Промышленные выбросы содержат токсичные вещества",
            "Загрязнение воздуха связано с респираторными заболеваниями",
            "Растения помогают очищать воздух"
        ]
    },
    {
        id: 2,
        title: "Водные ресурсы",
        icon: "fas fa-tint",
        content: "Важность сохранения чистоты воды и рационального использования водных ресурсов.",
        facts: [
            "Только 2.5% воды на Земле является пресной",
            "Загрязнение воды влияет на всю пищевую цепь",
            "Экономия воды начинается с каждого человека",
            "Очистные сооружения - необходимость для городов"
        ]
    },
    {
        id: 3,
        title: "Переработка отходов",
        icon: "fas fa-recycle",
        content: "Принципы циркулярной экономики и важность сортировки мусора.",
        facts: [
            "Стекло можно перерабатывать бесконечно",
            "Пластик разлагается сотни лет",
            "Органические отходы превращаются в компост",
            "Переработка экономит энергию и ресурсы"
        ]
    },
    {
        id: 4,
        title: "Альтернативная энергия",
        icon: "fas fa-sun",
        content: "Возобновляемые источники энергии и их роль в устойчивом развитии.",
        facts: [
            "Солнечные панели работают даже в пасмурную погоду",
            "Ветряные электростанции не производят выбросов",
            "Гидроэнергия - стабильный источник энергии",
            "Биомасса - возобновляемый источник энергии"
        ]
    }
];

// Игровые здания
const buildings = {
    energy: [
        {
            id: "coal_plant",
            name: "Угольная ТЭЦ",
            cost: 200000,
            monthlyCost: 20000,
            monthlyIncome: 50000,
            workers: 100,
            energy: 150,
            ecoImpact: { air: -25, water: -10, co2: 100 },
            description: "Дешёвая энергия, но сильное загрязнение",
            icon: "fas fa-industry",
            color: "#795548"
        },
        {
            id: "gas_plant",
            name: "Газовая ТЭЦ",
            cost: 400000,
            monthlyCost: 25000,
            monthlyIncome: 60000,
            workers: 80,
            energy: 120,
            ecoImpact: { air: -15, water: -5, co2: 60 },
            description: "Чище угля, умеренная стоимость",
            icon: "fas fa-fire",
            color: "#FF9800"
        },
        {
            id: "solar_farm",
            name: "Солнечная ферма",
            cost: 600000,
            monthlyCost: 10000,
            monthlyIncome: 40000,
            workers: 20,
            energy: 80,
            ecoImpact: { air: 5, co2: -20 },
            description: "Чистая энергия, зависит от погоды",
            icon: "fas fa-solar-panel",
            color: "#FFD600"
        }
    ],
    
    industry: [
        {
            id: "factory",
            name: "Промышленный завод",
            cost: 300000,
            monthlyCost: 30000,
            monthlyIncome: 80000,
            workers: 150,
            ecoImpact: { air: -20, water: -15, waste: 30 },
            description: "Много рабочих мест, но сильное загрязнение",
            icon: "fas fa-industry",
            color: "#607D8B"
        },
        {
            id: "eco_factory",
            name: "Эко-фабрика",
            cost: 500000,
            monthlyCost: 25000,
            monthlyIncome: 60000,
            workers: 100,
            ecoImpact: { air: -5, water: -3, waste: 10 },
            description: "Современные технологии очистки",
            icon: "fas fa-recycle",
            color: "#4CAF50"
        }
    ],
    
    ecology: [
        {
            id: "park",
            name: "Городской парк",
            cost: 50000,
            monthlyCost: 5000,
            workers: 10,
            ecoImpact: { air: 15, biodiversity: 20, happiness: 25 },
            description: "Улучшает качество жизни и экологию",
            icon: "fas fa-tree",
            color: "#388E3C"
        },
        {
            id: "water_plant",
            name: "Водоочистные сооружения",
            cost: 300000,
            monthlyCost: 15000,
            workers: 30,
            ecoImpact: { water: 40, air: 5 },
            description: "Очищает сточные воды города",
            icon: "fas fa-filter",
            color: "#2196F3"
        }
    ],
    
    residential: [
        {
            id: "apartment",
            name: "Жилой комплекс",
            cost: 250000,
            monthlyCost: 10000,
            population: 1000,
            energy: -50,
            ecoImpact: { waste: 10, happiness: 5 },
            description: "Жильё для новых горожан",
            icon: "fas fa-home",
            color: "#9C27B0"
        }
    ]
};

// Состояние игры
let gameState = {
    playerName: "",
    playerAge: 0,
    
    // Основные ресурсы
    money: 1000000,
    ecoPoints: 100,
    population: 5000,
    happiness: 70,
    
    // Экология
    airQuality: 85,
    waterQuality: 90,
    wasteLevel: 30,
    biodiversity: 75,
    co2Level: 100,
    
    // Энергетика
    energyProduction: 0,
    energyConsumption: 200,
    
    // Прогресс
    year: 1,
    month: 1,
    buildings: [],
    achievements: [],
    
    // Статистика
    decisionsMade: 0,
    ecoBuildings: 0,
    pollutionBuildings: 0
};

// DOM элементы
const gameModal = document.getElementById('gameModal');
const loginModal = document.getElementById('loginModal');
const startGameBtn = document.getElementById('startGameBtn');
const playBtn = document.getElementById('playBtn');
const loginBtn = document.getElementById('loginBtn');
const closeGameModal = document.getElementById('closeGameModal');
const closeLoginModal = document.getElementById('closeLoginModal');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.querySelector('.nav-menu');
const guideCards = document.getElementById('guideCards');
const loginForm = document.getElementById('loginForm');
const fullGame = document.getElementById('fullGame');
const demoGame = document.getElementById('demoGame');

// Инициализация при загрузке
document.addEventListener('DOMContentLoaded', function() {
    initGame();
    loadGuideCards();
    setupEventListeners();
    initDemoGame();
});

// Инициализация игры
function initGame() {
    // Восстановить состояние из localStorage
    const savedGame = localStorage.getItem('ecoMayorGame');
    if (savedGame) {
        gameState = JSON.parse(savedGame);
    }
}

// Загрузка карточек справочника
function loadGuideCards() {
    guideCards.innerHTML = '';
    
    guideData.forEach(item => {
        const card = document.createElement('div');
        card.className = 'guide-card';
        card.innerHTML = `
            <div class="guide-header">
                <i class="${item.icon}"></i>
                <h3>${item.title}</h3>
            </div>
            <div class="guide-body">
                <p>${item.content}</p>
                <ul>
                    ${item.facts.map(fact => `<li>${fact}</li>`).join('')}
                </ul>
            </div>
        `;
        guideCards.appendChild(card);
    });
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Навигация
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.innerHTML = navMenu.classList.contains('active') ? 
            '<i class="fas fa-times"></i>' : 
            '<i class="fas fa-bars"></i>';
    });

    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            // Обновляем активную ссылку
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Закрываем меню на мобильных
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            
            // Прокрутка к секции
            if (targetId !== '#') {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Кнопки игры
    startGameBtn.addEventListener('click', showLoginModal);
    playBtn.addEventListener('click', showLoginModal);
    loginBtn.addEventListener('click', showLoginModal);

    // Закрытие модальных окон
    closeGameModal.addEventListener('click', () => {
        gameModal.classList.remove('active');
    });

    closeLoginModal.addEventListener('click', () => {
        loginModal.classList.remove('active');
    });

    // Закрытие по клику вне окна
    window.addEventListener('click', function(e) {
        if (e.target === gameModal) {
            gameModal.classList.remove('active');
        }
        if (e.target === loginModal) {
            loginModal.classList.remove('active');
        }
    });

    // Форма входа
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value;
        const age = parseInt(document.getElementById('age').value);
        
        if (!username || !age) {
            alert('Пожалуйста, заполните все поля');
            return;
        }
        
        gameState.playerName = username;
        gameState.playerAge = age;
        
        localStorage.setItem('ecoMayorGame', JSON.stringify(gameState));
        
        loginModal.classList.remove('active');
        showGameModal();
    });

    // Плавная прокрутка для якорных ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Показать модальное окно входа
function showLoginModal() {
    loginModal.classList.add('active');
}

// Показать игровое модальное окно
function showGameModal() {
    loadFullGame();
    gameModal.classList.add('active');
}

// Демо-версия игры
function initDemoGame() {
    demoGame.innerHTML = `
        <div class="demo-game-content">
            <h3>Прими первое решение как мэр</h3>
            <p>Выбери тип электростанции для твоего города:</p>
            
            <div class="demo-options">
                <div class="demo-option" onclick="makeDemoDecision('coal')">
                    <div class="option-icon" style="background: #795548;">
                        <i class="fas fa-industry"></i>
                    </div>
                    <h4>Угольная ТЭЦ</h4>
                    <p>Дешёвая, но загрязняет воздух</p>
                    <div class="option-stats">
                        <span><i class="fas fa-coins"></i> 200,000 ₽</span>
                        <span><i class="fas fa-smog"></i> -25 воздуха</span>
                    </div>
                </div>
                
                <div class="demo-option" onclick="makeDemoDecision('solar')">
                    <div class="option-icon" style="background: #FFD600;">
                        <i class="fas fa-solar-panel"></i>
                    </div>
                    <h4>Солнечная ферма</h4>
                    <p>Чистая энергия, но дорогая</p>
                    <div class="option-stats">
                        <span><i class="fas fa-coins"></i> 600,000 ₽</span>
                        <span><i class="fas fa-wind"></i> +5 воздуха</span>
                    </div>
                </div>
            </div>
            
            <div class="demo-result" id="demoResult"></div>
        </div>
    `;
}

// Принять решение в демо
function makeDemoDecision(type) {
    const result = document.getElementById('demoResult');
    
    if (type === 'coal') {
        result.innerHTML = `
            <div class="result-message error">
                <h4><i class="fas fa-exclamation-triangle"></i> Внимание!</h4>
                <p>Угольная ТЭЦ снизит качество воздуха на 25 пунктов. Это вызовет рост респираторных заболеваний среди жителей.</p>
                <p class="tip"><i class="fas fa-lightbulb"></i> Совет: Рассмотрите варианты чистой энергии для долгосрочного развития города.</p>
            </div>
        `;
    } else {
        result.innerHTML = `
            <div class="result-message success">
                <h4><i class="fas fa-check-circle"></i> Отличный выбор!</h4>
                <p>Солнечная ферма обеспечит чистую энергию и улучшит экологию города. Хотя строительство дороже, в долгосрочной перспективе это окупится.</p>
                <p class="tip"><i class="fas fa-lightbulb"></i> Совет: Инвестиции в чистые технологии всегда выгодны для города.</p>
            </div>
        `;
    }
    
    result.style.display = 'block';
    result.scrollIntoView({ behavior: 'smooth' });
}

// Загрузка полной версии игры
function loadFullGame() {
    fullGame.innerHTML = `
        <div class="game-container">
            <div class="game-header">
                <div class="player-info">
                    <h3>Город: Экоград</h3>
                    <p>Мэр: ${gameState.playerName} (${gameState.playerAge} лет)</p>
                </div>
                <div class="game-stats">
                    <div class="stat-item">
                        <i class="fas fa-coins"></i>
                        <span>${gameState.money.toLocaleString()} ₽</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-leaf"></i>
                        <span>${gameState.ecoPoints} эко-очков</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-users"></i>
                        <span>${gameState.population} жителей</span>
                    </div>
                </div>
            </div>
            
            <div class="game-main">
                <div class="game-map">
                    <div class="map-grid" id="mapGrid">
                        <!-- Карта города будет здесь -->
                    </div>
                    <div class="map-controls">
                        <button class="btn btn-small" onclick="buildRandomBuilding()">
                            <i class="fas fa-plus"></i> Случайная постройка
                        </button>
                        <button class="btn btn-small" onclick="nextMonth()">
                            <i class="fas fa-forward"></i> Следующий месяц
                        </button>
                    </div>
                </div>
                
                <div class="game-controls">
                    <div class="control-tabs">
                        <button class="control-tab active" data-tab="build">
                            <i class="fas fa-hammer"></i> Строительство
                        </button>
                        <button class="control-tab" data-tab="ecology">
                            <i class="fas fa-leaf"></i> Экология
                        </button>
                        <button class="control-tab" data-tab="stats">
                            <i class="fas fa-chart-bar"></i> Статистика
                        </button>
                    </div>
                    
                    <div class="tab-content active" id="buildTab">
                        <div class="building-categories">
                            <button class="category-btn active" data-category="all">Все</button>
                            <button class="category-btn" data-category="energy">Энергия</button>
                            <button class="category-btn" data-category="industry">Промышленность</button>
                            <button class="category-btn" data-category="ecology">Экология</button>
                        </div>
                        
                        <div class="buildings-list" id="buildingsList">
                            <!-- Список зданий будет здесь -->
                        </div>
                    </div>
                    
                    <div class="tab-content" id="ecologyTab">
                        <div class="ecology-stats">
                            <div class="ecology-meter">
                                <label>Качество воздуха</label>
                                <div class="meter">
                                    <div class="meter-fill" style="width: ${gameState.airQuality}%"></div>
                                </div>
                                <span>${gameState.airQuality}%</span>
                            </div>
                            <div class="ecology-meter">
                                <label>Чистота воды</label>
                                <div class="meter">
                                    <div class="meter-fill" style="width: ${gameState.waterQuality}%"></div>
                                </div>
                                <span>${gameState.waterQuality}%</span>
                            </div>
                            <div class="ecology-meter">
                                <label>Уровень отходов</label>
                                <div class="meter">
                                    <div class="meter-fill" style="width: ${100 - gameState.wasteLevel}%"></div>
                                </div>
                                <span>${100 - gameState.wasteLevel}%</span>
                            </div>
                        </div>
                        
                        <button class="btn btn-block" onclick="generateEcoReport()">
                            <i class="fas fa-file-alt"></i> Получить эко-отчёт
                        </button>
                    </div>
                    
                    <div class="tab-content" id="statsTab">
                        <div class="stats-list">
                            <div class="stat-card">
                                <h4><i class="fas fa-calendar"></i> Прогресс</h4>
                                <p>Год: ${gameState.year}, Месяц: ${gameState.month}</p>
                                <p>Решений принято: ${gameState.decisionsMade}</p>
                            </div>
                            <div class="stat-card">
                                <h4><i class="fas fa-building"></i> Здания</h4>
                                <p>Всего построек: ${gameState.buildings.length}</p>
                                <p>Эко-зданий: ${gameState.ecoBuildings}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="game-messages" id="gameMessages">
                <!-- Сообщения игры будут здесь -->
            </div>
        </div>
    `;
    
    renderMap();
    loadBuildingsList();
    setupGameControls();
}

// Рендер карты города
function renderMap() {
    const mapGrid = document.getElementById('mapGrid');
    mapGrid.innerHTML = '';
    
    // Создаем сетку 8x8
    for (let i = 0; i < 64; i++) {
        const cell = document.createElement('div');
        cell.className = 'map-cell';
        cell.dataset.index = i;
        
        // Добавляем некоторые здания для примера
        if (i === 10) {
            cell.classList.add('has-building');
            cell.innerHTML = '<i class="fas fa-home"></i>';
            cell.title = 'Жилой дом';
        } else if (i === 25) {
            cell.classList.add('has-building');
            cell.innerHTML = '<i class="fas fa-tree"></i>';
            cell.title = 'Парк';
        } else if (i === 40) {
            cell.classList.add('has-building');
            cell.innerHTML = '<i class="fas fa-industry"></i>';
            cell.title = 'Завод';
        }
        
        cell.addEventListener('click', () => selectMapCell(i));
        mapGrid.appendChild(cell);
    }
}

// Загрузка списка зданий
function loadBuildingsList() {
    const buildingsList = document.getElementById('buildingsList');
    buildingsList.innerHTML = '';
    
    // Добавляем здания из всех категорий
    Object.keys(buildings).forEach(category => {
        buildings[category].forEach(building => {
            const buildingCard = document.createElement('div');
            buildingCard.className = 'building-card';
            buildingCard.innerHTML = `
                <div class="building-card-header" style="background: ${building.color}">
                    <i class="${building.icon}"></i>
                    <h4>${building.name}</h4>
                </div>
                <div class="building-card-body">
                    <p>${building.description}</p>
                    <div class="building-stats">
                        <div class="stat">
                            <i class="fas fa-coins"></i>
                            <span>${building.cost.toLocaleString()} ₽</span>
                        </div>
                        ${building.workers ? `
                            <div class="stat">
                                <i class="fas fa-users"></i>
                                <span>${building.workers} рабочих</span>
                            </div>
                        ` : ''}
                        ${building.energy ? `
                            <div class="stat">
                                <i class="fas fa-bolt"></i>
                                <span>${building.energy} энергии</span>
                            </div>
                        ` : ''}
                    </div>
                    <button class="btn btn-small btn-block build-btn" data-building-id="${building.id}">
                        <i class="fas fa-plus"></i> Построить
                    </button>
                </div>
            `;
            buildingsList.appendChild(buildingCard);
        });
    });
    
    // Добавляем обработчики кнопок строительства
    document.querySelectorAll('.build-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const buildingId = this.dataset.buildingId;
            buildBuilding(buildingId);
        });
    });
}

// Настройка игровых контролов
function setupGameControls() {
    // Переключение вкладок
    document.querySelectorAll('.control-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            
            // Обновляем активные вкладки
            document.querySelectorAll('.control-tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Показываем соответствующий контент
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabId + 'Tab').classList.add('active');
        });
    });
    
    // Переключение категорий зданий
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.dataset.category;
            
            // Обновляем активные кнопки
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Фильтруем здания (упрощённая версия)
            // В реальной игре здесь была бы полноценная фильтрация
        });
    });
}

// Построить здание
function buildBuilding(buildingId) {
    // Находим здание
    let building;
    for (const category in buildings) {
        building = buildings[category].find(b => b.id === buildingId);
        if (building) break;
    }
    
    if (!building) return;
    
    if (gameState.money < building.cost) {
        showGameMessage(`Недостаточно средств! Нужно ${building.cost.toLocaleString()} ₽`, 'error');
        return;
    }
    
    // Строим здание
    gameState.money -= building.cost;
    gameState.buildings.push({
        ...building,
        id: Date.now(),
        position: gameState.buildings.length
    });
    
    // Обновляем статистику
    gameState.decisionsMade++;
    
    if (building.ecoImpact) {
        const isEco = Object.values(building.ecoImpact).some(v => v > 0);
        if (isEco) gameState.ecoBuildings++;
        else gameState.pollutionBuildings++;
    }
    
    // Применяем эффекты здания
    if (building.ecoImpact) {
        if (building.ecoImpact.air) gameState.airQuality += building.ecoImpact.air;
        if (building.ecoImpact.water) gameState.waterQuality += building.ecoImpact.water;
        if (building.ecoImpact.waste) gameState.wasteLevel += building.ecoImpact.waste;
        if (building.ecoImpact.co2) gameState.co2Level += building.ecoImpact.co2;
        if (building.ecoImpact.biodiversity) gameState.biodiversity += building.ecoImpact.biodiversity;
        if (building.ecoImpact.happiness) gameState.happiness += building.ecoImpact.happiness;
    }
    
    // Обновляем энергию
    if (building.energy) {
        if (building.energy > 0) {
            gameState.energyProduction += building.energy;
        } else {
            gameState.energyConsumption += Math.abs(building.energy);
        }
    }
    
    // Обновляем население
    if (building.population) {
        gameState.population += building.population;
    }
    
    // Показываем сообщение
    showGameMessage(`Построено: ${building.name}`, 'success');
    
    // Сохраняем игру
    saveGame();
    
    // Обновляем интерфейс
    loadFullGame();
}

// Показать сообщение в игре
function showGameMessage(text, type) {
    const messages = document.getElementById('gameMessages');
    if (!messages) return;
    
    const message = document.createElement('div');
    message.className = `game-message ${type}`;
    message.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${text}</span>
    `;
    
    messages.appendChild(message);
    
    // Автоматическое удаление через 5 секунд
    setTimeout(() => {
        message.remove();
    }, 5000);
}

// Следующий месяц
function nextMonth() {
    gameState.month++;
    
    if (gameState.month > 12) {
        gameState.month = 1;
        gameState.year++;
        
        // Генерируем годовой отчёт
        generateEcoReport();
    }
    
    // Начисляем доход от зданий
    gameState.buildings.forEach(building => {
        if (building.monthlyIncome) {
            gameState.money += building.monthlyIncome;
        }
        if (building.monthlyCost) {
            gameState.money -= building.monthlyCost;
        }
    });
    
    // Обновляем интерфейс
    showGameMessage(`Прошёл месяц ${gameState.month} года ${gameState.year}`, 'info');
    saveGame();
    loadFullGame();
}

// Генерация эко-отчёта
function generateEcoReport() {
    const totalEcoScore = Math.round(
        (gameState.airQuality + gameState.waterQuality + 
         (100 - gameState.wasteLevel) + gameState.biodiversity) / 4
    );
    
    alert(`
        ===== ЭКО-ОТЧЁТ ЗА ${gameState.year} ГОД =====
        
        📊 Общий эко-балл: ${totalEcoScore}/100
        ${totalEcoScore >= 80 ? '🌟 Отличный результат!' : 
          totalEcoScore >= 60 ? '👍 Хорошо, но можно лучше' : 
          '⚠️  Требуются срочные меры!'}
        
        📈 Показатели:
        • Качество воздуха: ${gameState.airQuality}%
        • Чистота воды: ${gameState.waterQuality}%
        • Уровень отходов: ${100 - gameState.wasteLevel}%
        • Биоразнообразие: ${gameState.biodiversity}%
        • Выбросы CO₂: ${gameState.co2Level} единиц
        
        🏢 Статистика:
        • Всего зданий: ${gameState.buildings.length}
        • Эко-зданий: ${gameState.ecoBuildings}
        • Население: ${gameState.population} жителей
        • Уровень счастья: ${gameState.happiness}%
        
        💡 Рекомендации:
        ${getEcoRecommendations()}
    `);
}

// Получить рекомендации
function getEcoRecommendations() {
    const recommendations = [];
    
    if (gameState.airQuality < 70) {
        recommendations.push('Постройте больше парков и зелёных зон');
    }
    
    if (gameState.waterQuality < 80) {
        recommendations.push('Инвестируйте в очистные сооружения');
    }
    
    if (gameState.wasteLevel > 40) {
        recommendations.push('Развивайте систему переработки отходов');
    }
    
    if (gameState.co2Level > 150) {
        recommendations.push('Переходите на чистые источники энергии');
    }
    
    if (recommendations.length === 0) {
        return 'Продолжайте в том же духе! Ваш город развивается устойчиво.';
    }
    
    return recommendations.map(rec => `• ${rec}`).join('\n');
}

// Вспомогательные функции
function selectMapCell(index) {
    showGameMessage(`Выбрана клетка ${index}`, 'info');
}

function buildRandomBuilding() {
    const categories = Object.keys(buildings);
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const randomBuilding = buildings[randomCategory][Math.floor(Math.random() * buildings[randomCategory].length)];
    
    buildBuilding(randomBuilding.id);
}

function saveGame() {
    localStorage.setItem('ecoMayorGame', JSON.stringify(gameState));
}

// Добавляем дополнительные CSS для игры
const gameStyles = document.createElement('style');
gameStyles.textContent = `
    .demo-game-content {
        text-align: center;
        max-width: 600px;
        margin: 0 auto;
    }
    
    .demo-options {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 20px;
        margin: 30px 0;
    }
    
    .demo-option {
        background: white;
        border-radius: 12px;
        padding: 20px;
        border: 2px solid #e0e0e0;
        cursor: pointer;
        transition: all 0.3s ease;
    }
    
    .demo-option:hover {
        transform: translateY(-5px);
        border-color: #2E8B57;
        box-shadow: 0 5px 20px rgba(46, 139, 87, 0.2);
    }
    
    .option-icon {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 24px;
        margin: 0 auto 15px;
    }
    
    .option-stats {
        display: flex;
        justify-content: space-between;
        margin-top: 15px;
        font-size: 14px;
        color: #666;
    }
    
    .demo-result {
        margin-top: 30px;
        display: none;
    }
    
    .result-message {
        padding: 20px;
        border-radius: 12px;
        text-align: left;
    }
    
    .result-message.success {
        background: #E8F5E9;
        border-left: 4px solid #4CAF50;
    }
    
    .result-message.error {
        background: #FFEBEE;
        border-left: 4px solid #F44336;
    }
    
    .result-message h4 {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-bottom: 10px;
    }
    
    .tip {
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px solid rgba(0,0,0,0.1);
        color: #666;
    }
    
    .game-container {
        display: flex;
        flex-direction: column;
        gap: 20px;
        height: 100%;
    }
    
    .game-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-bottom: 15px;
        border-bottom: 2px solid #e0e0e0;
    }
    
    .player-info h3 {
        margin: 0;
        color: #2E8B57;
    }
    
    .player-info p {
        margin: 5px 0 0;
        color: #666;
        font-size: 14px;
    }
    
    .game-stats {
        display: flex;
        gap: 20px;
    }
    
    .stat-item {
        display: flex;
        align-items: center;
        gap: 8px;
        background: #f5f5f5;
        padding: 8px 15px;
        border-radius: 20px;
        font-weight: 600;
    }
    
    .stat-item i {
        color: #2E8B57;
    }
    
    .game-main {
        display: grid;
        grid-template-columns: 1fr 400px;
        gap: 20px;
        flex-grow: 1;
        min-height: 400px;
    }
    
    .game-map {
        background: #E8F5E9;
        border-radius: 12px;
        padding: 20px;
    }
    
    .map-grid {
        display: grid;
        grid-template-columns: repeat(8, 1fr);
        gap: 8px;
        margin-bottom: 20px;
    }
    
    .map-cell {
        aspect-ratio: 1;
        background: white;
        border-radius: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.2s ease;
        border: 2px solid transparent;
    }
    
    .map-cell:hover {
        border-color: #2E8B57;
        transform: scale(1.05);
    }
    
    .map-cell.has-building {
        background: #C8E6C9;
        color: #2E7D32;
    }
    
    .map-controls {
        display: flex;
        gap: 10px;
        justify-content: center;
    }
    
    .game-controls {
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    .control-tabs {
        display: flex;
        background: #f5f5f5;
    }
    
    .control-tab {
        flex: 1;
        padding: 15px;
        border: none;
        background: none;
        cursor: pointer;
        font-family: 'Nunito', sans-serif;
        font-weight: 600;
        color: #666;
        border-bottom: 3px solid transparent;
    }
    
    .control-tab.active {
        color: #2E8B57;
        border-bottom-color: #2E8B57;
        background: white;
    }
    
    .tab-content {
        padding: 20px;
        display: none;
    }
    
    .tab-content.active {
        display: block;
    }
    
    .building-categories {
        display: flex;
        gap: 10px;
        margin-bottom: 20px;
        flex-wrap: wrap;
    }
    
    .category-btn {
        padding: 8px 16px;
        background: #f5f5f5;
        border: none;
        border-radius: 20px;
        cursor: pointer;
        font-family: 'Nunito', sans-serif;
        font-size: 14px;
        color: #666;
    }
    
    .category-btn.active {
        background: #2E8B57;
        color: white;
    }
    
    .buildings-list {
        max-height: 300px;
        overflow-y: auto;
    }
    
    .building-card {
        border: 1px solid #e0e0e0;
        border-radius: 8px;
        margin-bottom: 15px;
        overflow: hidden;
    }
    
    .building-card-header {
        padding: 15px;
        color: white;
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .building-card-header h4 {
        margin: 0;
        font-size: 16px;
    }
    
    .building-card-body {
        padding: 15px;
    }
    
    .building-stats {
        display: flex;
        gap: 15px;
        margin: 10px 0;
        font-size: 14px;
    }
    
    .stat {
        display: flex;
        align-items: center;
        gap: 5px;
    }
    
    .ecology-stats {
        margin-bottom: 20px;
    }
    
    .ecology-meter {
        margin-bottom: 15px;
    }
    
    .ecology-meter label {
        display: block;
        margin-bottom: 5px;
        font-weight: 600;
        color: #666;
    }
    
    .meter {
        height: 10px;
        background: #f0f0f0;
        border-radius: 5px;
        overflow: hidden;
        margin-bottom: 5px;
    }
    
    .meter-fill {
        height: 100%;
        background: linear-gradient(90deg, #4CAF50, #2E8B57);
        transition: width 0.5s ease;
    }
    
    .stats-list {
        display: grid;
        gap: 15px;
    }
    
    .stat-card {
        background: #f9f9f9;
        padding: 15px;
        border-radius: 8px;
        border-left: 4px solid #2E8B57;
    }
    
    .stat-card h4 {
        margin: 0 0 10px;
        color: #2E8B57;
        display: flex;
        align-items: center;
        gap: 10px;
    }
    
    .game-messages {
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 300px;
        z-index: 1000;
    }
    
    .game-message {
        background: white;
        padding: 15px;
        border-radius: 8px;
        margin-bottom: 10px;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideInRight 0.3s ease;
    }
    
    .game-message.success {
        border-left: 4px solid #4CAF50;
    }
    
    .game-message.error {
        border-left: 4px solid #F44336;
    }
    
    .game-message.info {
        border-left: 4px solid #2196F3;
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(gameStyles);