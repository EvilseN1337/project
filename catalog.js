document.addEventListener('DOMContentLoaded', function() {
    // Моковые данные товаров (расширенный список)
    const catalogProducts = [
        {
            id: 1,
            title: 'Канальный кондиционер Daikin FDXM25F',
            price: 58900,
            image: 'images/product1.jpg',
            category: 'conditioning',
            brand: 'daikin',
            description: 'Высокопроизводительный канальный кондиционер с инверторным управлением.',
            specs: ['2.5 кВт', '22 дБ', 'A++', 'Wi-Fi управление']
        },
        {
            id: 2,
            title: 'Вентиляционная установка Systemair VXK 200',
            price: 124500,
            image: 'images/product2.jpg',
            category: 'ventilation',
            brand: 'systemair',
            description: 'Компактная приточная установка с рекуператором тепла.',
            specs: ['200 м³/ч', '85% рекуперация', '35 дБ']
        },
        // Добавьте остальные товары из script.js и дополнительные
    ];

    // Элементы DOM
    const catalogGrid = document.querySelector('.catalog-grid');
    const categoryFilter = document.getElementById('category');
    const brandFilter = document.getElementById('brand');
    const priceFilter = document.getElementById('price');
    const resetBtn = document.getElementById('resetFilters');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');
    const pageInfo = document.querySelector('.page-info');

    // Пагинация
    let currentPage = 1;
    const productsPerPage = 9;
    let filteredProducts = [...catalogProducts];

    // Инициализация каталога
    function initCatalog() {
        renderProducts();
        setupFilters();
        updatePagination();
    }

    // Отрисовка товаров
    function renderProducts() {
        catalogGrid.innerHTML = '';
        
        const startIndex = (currentPage - 1) * productsPerPage;
        const endIndex = startIndex + productsPerPage;
        const productsToShow = filteredProducts.slice(startIndex, endIndex);
        
        if (productsToShow.length === 0) {
            catalogGrid.innerHTML = '<div class="no-results">По вашему запросу товаров не найдено</div>';
            return;
        }
        
        productsToShow.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card animate__animated';
            productCard.innerHTML = `
                <div class="product-badge">Новинка</div>
                <img src="${product.image}" alt="${product.title}">
                <div class="product-info">
                    <div class="product-title">${product.title}</div>
                    <div class="product-price">${product.price.toLocaleString()} ₽</div>
                    <div class="product-specs">
                        ${product.specs.map(spec => `<span>${spec}</span>`).join('')}
                    </div>
                    <div class="product-actions">
                        <button class="btn btn-gradient add-to-cart" data-id="${product.id}">
                            <i class="fas fa-shopping-cart"></i>
                            <span>В корзину</span>
                        </button>
                        <button class="btn btn-outline view-details" data-id="${product.id}">
                            <span>Подробнее</span>
                            <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            `;
            catalogGrid.appendChild(productCard);
        });
    }

    // Настройка фильтров
    function setupFilters() {
        categoryFilter.addEventListener('change', applyFilters);
        brandFilter.addEventListener('change', applyFilters);
        priceFilter.addEventListener('change', applyFilters);
        resetBtn.addEventListener('click', resetFilters);
        prevPageBtn.addEventListener('click', goToPrevPage);
        nextPageBtn.addEventListener('click', goToNextPage);
    }

    // Применение фильтров
    function applyFilters() {
        currentPage = 1;
        
        const category = categoryFilter.value;
        const brand = brandFilter.value;
        const price = priceFilter.value;
        
        filteredProducts = catalogProducts.filter(product => {
            return (category === 'all' || product.category === category) &&
                   (brand === 'all' || product.brand === brand) &&
                   checkPriceRange(product.price, price);
        });
        
        renderProducts();
        updatePagination();
    }

    // Проверка диапазона цен
    function checkPriceRange(price, range) {
        if (range === 'all') return true;
        
        const [min, max] = range.split('-').map(Number);
        if (range.endsWith('+')) {
            return price >= min;
        }
        return price >= min && price <= max;
    }

    // Сброс фильтров
    function resetFilters() {
        categoryFilter.value = 'all';
        brandFilter.value = 'all';
        priceFilter.value = 'all';
        applyFilters();
    }

    // Пагинация
    function goToPrevPage() {
        if (currentPage > 1) {
            currentPage--;
            renderProducts();
            updatePagination();
        }
    }

    function goToNextPage() {
        const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderProducts();
            updatePagination();
        }
    }

    function updatePagination() {
        const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
        pageInfo.textContent = `Страница ${currentPage} из ${totalPages}`;
        
        prevPageBtn.disabled = currentPage === 1;
        nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
    }

    // Инициализация каталога
    initCatalog();
});
document.addEventListener('DOMContentLoaded', function() {
    // Моковые данные товаров (расширенный список)
    const catalogProducts = [
        {
            id: 1,
            title: 'Канальный кондиционер Daikin FDXM25F',
            price: 58900,
            image: 'images/product1.jpg',
            category: 'conditioning',
            brand: 'daikin',
            description: 'Высокопроизводительный канальный кондиционер с инверторным управлением. Подходит для скрытого монтажа в подвесных потолках.',
            specs: ['2.5 кВт', '22 дБ', 'A++', 'Wi-Fi управление']
        },
        {
            id: 2,
            title: 'Вентиляционная установка Systemair VXK 200',
            price: 124500,
            image: 'images/product2.jpg',
            category: 'ventilation',
            brand: 'systemair',
            description: 'Компактная приточная установка с рекуператором тепла. Энергоэффективное решение для вентиляции помещений.',
            specs: ['200 м³/ч', '85% рекуперация', '35 дБ']
        },
        {
            id: 3,
            title: 'Система дымоудаления D+H DS 300',
            price: 87500,
            image: 'images/product3.jpg',
            category: 'smoke',
            brand: 'dantherm',
            description: 'Надежная система дымоудаления для коммерческих и промышленных объектов. Соответствует всем нормам безопасности.',
            specs: ['3000 м³/ч', '1.5 кВт', 'IP54', 'Оцинкованная сталь']
        },
        {
            id: 4,
            title: 'Мультизональная система Mitsubishi Electric',
            price: 215000,
            image: 'images/product4.jpg',
            category: 'conditioning',
            brand: 'mitsubishi',
            description: 'Инновационная мультизональная система кондиционирования с возможностью подключения до 8 внутренних блоков.',
            specs: ['VRF система', 'до 8 блоков', '150 м трасса', 'A+++']
        },
        {
            id: 5,
            title: 'Рекуператор воздуха Blauberg Vento Expert A50',
            price: 32500,
            image: 'images/product5.jpg',
            category: 'ventilation',
            brand: 'blauberg',
            description: 'Компактный рекуператор для квартир и небольших офисов. Обеспечивает приток свежего воздуха с рекуперацией тепла.',
            specs: ['50 м³/ч', '76% рекуперация', '25 дБ', 'G4 фильтр']
        },
        {
            id: 6,
            title: 'Вентилятор дымоудаления ВР 80-75',
            price: 42800,
            image: 'images/product6.jpg',
            category: 'smoke',
            brand: 'ventmachine',
            description: 'Мощный радиальный вентилятор для систем дымоудаления. Корпус из оцинкованной стали.',
            specs: ['5000 м³/ч', '2.2 кВт', 'IP55', 'до +250°C']
        },
        {
            id: 7,
            title: 'Приточная установка Mitsubishi Lossnay VL-100',
            price: 142000,
            image: 'images/product7.jpg',
            category: 'ventilation',
            brand: 'mitsubishi',
            description: 'Энергоэффективная приточная установка с рекуперацией тепла и влаги.',
            specs: ['100 м³/ч', 'Керамический рекуператор', '32 дБ']
        },
        {
            id: 8,
            title: 'Кассетный кондиционер Daikin FXFQ25M',
            price: 68900,
            image: 'images/product8.jpg',
            category: 'conditioning',
            brand: 'daikin',
            description: 'Кассетный кондиционер для подвесных потолков с равномерным распределением воздуха.',
            specs: ['2.5 кВт', '19 дБ', 'A++', 'Wi-Fi управление']
        },
        {
            id: 9,
            title: 'Воздуховоды оцинкованные',
            price: 850,
            image: 'images/product9.jpg',
            category: 'accessories',
            brand: 'systemair',
            description: 'Оцинкованные воздуховоды круглого сечения различного диаметра.',
            specs: ['0.5-1.0 мм толщина', 'Ø100-500 мм', 'Оцинкованная сталь']
        }
    ];

    // Элементы DOM
    const catalogGrid = document.querySelector('.catalog-grid');
    const categoryFilter = document.getElementById('category');
    const brandFilter = document.getElementById('brand');
    const priceFilter = document.getElementById('price');
    const resetBtn = document.getElementById('resetFilters');
    const prevPageBtn = document.getElementById('prevPage');
    const nextPageBtn = document.getElementById('nextPage');
    const pageInfo = document.querySelector('.page-info');

    // Пагинация
    let currentPage = 1;
    const productsPerPage = 9;
    let filteredProducts = [...catalogProducts];

    // Инициализация каталога
    function initCatalog() {
        renderProducts();
        setupFilters();
        updatePagination();
        setupEventListeners();
    }

    // Отрисовка товаров
    function renderProducts() {
        catalogGrid.innerHTML = '';
        
        const startIndex = (currentPage - 1) * productsPerPage;
        const endIndex = startIndex + productsPerPage;
        const productsToShow = filteredProducts.slice(startIndex, endIndex);
        
        if (productsToShow.length === 0) {
            catalogGrid.innerHTML = '<div class="no-results">По вашему запросу товаров не найдено</div>';
            return;
        }
        
        productsToShow.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card animate__animated';
            productCard.innerHTML = `
                <div class="product-badge">Новинка</div>
                <div class="product-image-container">
                    <img src="${product.image}" alt="${product.title}" class="product-image">
                </div>
                <div class="product-info">
                    <div class="product-title">${product.title}</div>
                    <div class="product-price">${product.price.toLocaleString()} ₽</div>
                    <div class="product-specs">
                        ${product.specs.map(spec => `<span>${spec}</span>`).join('')}
                    </div>
                    <div class="product-actions">
                        <button class="btn btn-gradient add-to-cart" data-id="${product.id}">
                            <i class="fas fa-shopping-cart"></i>
                            <span>В корзину</span>
                        </button>
                        <button class="btn btn-outline view-details" data-id="${product.id}">
                            <span>Подробнее</span>
                            <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            `;
            catalogGrid.appendChild(productCard);
        });
    }

    // Настройка фильтров
    function setupFilters() {
        categoryFilter.addEventListener('change', applyFilters);
        brandFilter.addEventListener('change', applyFilters);
        priceFilter.addEventListener('change', applyFilters);
        resetBtn.addEventListener('click', resetFilters);
        prevPageBtn.addEventListener('click', goToPrevPage);
        nextPageBtn.addEventListener('click', goToNextPage);
    }

    // Настройка обработчиков событий
    function setupEventListeners() {
        document.addEventListener('click', function(e) {
            // Обработка кликов по кнопкам "В корзину"
            if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
                e.preventDefault();
                const button = e.target.classList.contains('add-to-cart') ? e.target : e.target.closest('.add-to-cart');
                const productId = parseInt(button.getAttribute('data-id'));
                addToCart(productId);
            }
            
            // Обработка кликов по кнопкам "Подробнее"
            if (e.target.classList.contains('view-details') || e.target.closest('.view-details')) {
                e.preventDefault();
                const button = e.target.classList.contains('view-details') ? e.target : e.target.closest('.view-details');
                const productId = parseInt(button.getAttribute('data-id'));
                showProductModal(productId);
            }
        });
    }

    // Добавление товара в корзину
    function addToCart(productId) {
        const product = catalogProducts.find(p => p.id === productId);
        if (!product) return;

        // Используем функцию addToCart из script.js
        if (typeof window.addToCart === 'function') {
            window.addToCart(productId);
        } else {
            console.error('Функция addToCart не найдена в script.js');
        }
    }

    // Показать модальное окно товара
    function showProductModal(productId) {
        const product = catalogProducts.find(p => p.id === productId);
        if (!product) return;
        
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.id = `product${productId}Modal`;
        
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-close-btn">
                    <i class="fas fa-times"></i>
                </div>
                <h2 class="modal-title">${product.title}</h2>
                <div class="modal-product">
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.title}">
                    </div>
                    <div class="product-details">
                        <div class="product-price">${product.price.toLocaleString()} ₽</div>
                        <div class="product-category">Категория: ${getCategoryName(product.category)}</div>
                        <div class="product-brand">Бренд: ${getBrandName(product.brand)}</div>
                        <p class="product-description">${product.description}</p>
                        <div class="product-specs">
                            <h4>Характеристики:</h4>
                            <ul>
                                ${product.specs.map(spec => `<li>${spec}</li>`).join('')}
                            </ul>
                        </div>
                        <button class="btn btn-gradient add-to-cart" data-id="${product.id}">
                            <i class="fas fa-shopping-cart"></i>
                            <span>Добавить в корзину</span>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        openModal(modal);
        
        // Добавление обработчика для кнопки "Добавить в корзину"
        modal.querySelector('.add-to-cart').addEventListener('click', function() {
            addToCart(productId);
        });
        
        // Добавление обработчика для закрытия модального окна
        modal.querySelector('.modal-close-btn').addEventListener('click', function() {
            closeModal(modal);
            setTimeout(() => {
                document.body.removeChild(modal);
            }, 300);
        });
    }

    // Функции для работы с модальными окнами
    function openModal(modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        document.body.style.paddingRight = `${getScrollbarWidth()}px`;
        
        setTimeout(() => {
            modal.classList.add('show');
            modal.querySelector('.modal-content').style.transform = 'translateY(0)';
        }, 10);
    }

    function closeModal(modal) {
        modal.querySelector('.modal-content').style.transform = 'translateY(50px)';
        modal.classList.remove('show');
        
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            document.body.style.paddingRight = '0';
        }, 300);
    }

    function getScrollbarWidth() {
        return window.innerWidth - document.documentElement.clientWidth;
    }

    // Получение названия категории
    function getCategoryName(category) {
        const categories = {
            'conditioning': 'Кондиционирование',
            'ventilation': 'Вентиляция',
            'smoke': 'Дымоудаление',
            'accessories': 'Комплектующие'
        };
        return categories[category] || category;
    }

    // Получение названия бренда
    function getBrandName(brand) {
        const brands = {
            'daikin': 'Daikin',
            'mitsubishi': 'Mitsubishi Electric',
            'systemair': 'Systemair',
            'blauberg': 'Blauberg',
            'dantherm': 'Dantherm',
            'ventmachine': 'Ventmachine'
        };
        return brands[brand] || brand;
    }

    // Применение фильтров
    function applyFilters() {
        currentPage = 1;
        
        const category = categoryFilter.value;
        const brand = brandFilter.value;
        const price = priceFilter.value;
        
        filteredProducts = catalogProducts.filter(product => {
            return (category === 'all' || product.category === category) &&
                   (brand === 'all' || product.brand === brand) &&
                   checkPriceRange(product.price, price);
        });
        
        renderProducts();
        updatePagination();
    }

    // Проверка диапазона цен
    function checkPriceRange(price, range) {
        if (range === 'all') return true;
        
        if (range === '200000+') {
            return price >= 200000;
        }
        
        const [min, max] = range.split('-').map(Number);
        return price >= min && price <= max;
    }

    // Сброс фильтров
    function resetFilters() {
        categoryFilter.value = 'all';
        brandFilter.value = 'all';
        priceFilter.value = 'all';
        applyFilters();
    }

    // Пагинация
    function goToPrevPage() {
        if (currentPage > 1) {
            currentPage--;
            renderProducts();
            updatePagination();
        }
    }

    function goToNextPage() {
        const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderProducts();
            updatePagination();
        }
    }

    function updatePagination() {
        const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
        pageInfo.textContent = `Страница ${currentPage} из ${totalPages}`;
        
        prevPageBtn.disabled = currentPage === 1;
        nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
    }

    // Инициализация каталога
    initCatalog();
});