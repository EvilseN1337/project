document.addEventListener('DOMContentLoaded', function() {
    // Моковые данные товаров
    const products = [
        {
            id: 1,
            title: 'Канальный кондиционер Daikin FDXM25F',
            price: 58900,
            image: 'images/product1.jpg',
            category: 'Кондиционеры',
            description: 'Высокопроизводительный канальный кондиционер с инверторным управлением. Подходит для скрытого монтажа в подвесных потолках.',
            specs: [
                'Производительность: 2.5 кВт',
                'Уровень шума: 22 дБ',
                'Гарантия: 3 года',
                'Площадь обслуживания: до 25 м²',
                'Энергопотребление: A++',
                'Wi-Fi управление: Да'
            ]
        },
        {
            id: 2,
            title: 'Вентиляционная установка Systemair VXK 200',
            price: 124500,
            image: 'images/product2.jpg',
            category: 'Вентиляция',
            description: 'Компактная приточная установка с рекуператором тепла. Энергоэффективное решение для вентиляции помещений.',
            specs: [
                'Производительность: 200 м³/ч',
                'Рекуперация тепла: до 85%',
                'Уровень шума: 35 дБ',
                'Фильтры: G4, F7',
                'Автоматика: встроенная',
                'Габариты: 800x500x300 мм'
            ]
        },
        {
            id: 3,
            title: 'Система дымоудаления D+H DS 300',
            price: 87500,
            image: 'images/product3.jpg',
            category: 'Дымоудаление',
            description: 'Надежная система дымоудаления для коммерческих и промышленных объектов. Соответствует всем нормам безопасности.',
            specs: [
                'Производительность: 3000 м³/ч',
                'Мощность: 1.5 кВт',
                'Защита: IP54',
                'Материал корпуса: оцинкованная сталь',
                'Температура работы: до +400°C',
                'Гарантия: 2 года'
            ]
        },
        {
            id: 4,
            title: 'Мультизональная система Mitsubishi Electric',
            price: 215000,
            image: 'images/product4.jpg',
            category: 'Кондиционеры',
            description: 'Инновационная мультизональная система кондиционирования с возможностью подключения до 8 внутренних блоков.',
            specs: [
                'Тип: VRF система',
                'Кол-во внутренних блоков: до 8',
                'Общая длина трассы: до 150 м',
                'Энергопотребление: A+++',
                'Wi-Fi управление: Да',
                'Гарантия: 5 лет'
            ]
        },
        {
            id: 5,
            title: 'Рекуператор воздуха Blauberg Vento Expert A50',
            price: 32500,
            image: 'images/product5.jpg',
            category: 'Вентиляция',
            description: 'Компактный рекуператор для квартир и небольших офисов. Обеспечивает приток свежего воздуха с рекуперацией тепла.',
            specs: [
                'Производительность: 50 м³/ч',
                'Рекуперация тепла: до 76%',
                'Уровень шума: 25 дБ',
                'Фильтры: G4',
                'Пульт ДУ: Да',
                'Габариты: 450x300x200 мм'
            ]
        },
        {
            id: 6,
            title: 'Вентилятор дымоудаления ВР 80-75',
            price: 42800,
            image: 'images/product6.jpg',
            category: 'Дымоудаление',
            description: 'Мощный радиальный вентилятор для систем дымоудаления. Корпус из оцинкованной стали.',
            specs: [
                'Производительность: 5000 м³/ч',
                'Мощность: 2.2 кВт',
                'Защита: IP55',
                'Материал: оцинкованная сталь',
                'Температура работы: до +250°C',
                'Гарантия: 2 года'
            ]
        }
    ];

    // Моковые данные проектов
    const projects = [
        {
            id: 1,
            title: 'Офисный центр "Бизнес Плаза"',
            image: 'images/project1.jpg',
            description: 'Комплексная система кондиционирования и вентиляции для 25-этажного офисного центра. Установлено 150 канальных кондиционеров и центральная система вентиляции с рекуперацией тепла.'
        },
        {
            id: 2,
            title: 'Торговый центр "Галерея"',
            image: 'images/project2.jpg',
            description: 'Проектирование и монтаж системы дымоудаления для крупного торгового комплекса площадью 45,000 м². Установлено 28 вентиляторов дымоудаления и автоматическая система управления.'
        },
        {
            id: 3,
            title: 'Производственное предприятие "ТехноПром"',
            image: 'images/project3.jpg',
            description: 'Установка промышленной системы вентиляции для цеха площадью 5000 м². Смонтированы 12 приточных установок с фильтрацией и подогревом воздуха.'
        }
    ];

    // Инициализация корзины
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.querySelector('.cart-count');
    const cartBtn = document.getElementById('cartBtn');
    const cartModal = document.getElementById('cartModal');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    const subtotalPrice = document.querySelector('.subtotal-price');
    const totalPrice = document.querySelector('.total-price');
    const continueShopping = document.getElementById('continueShopping');

    // Обновление счетчика корзины
    function updateCartCount() {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        if (totalItems > 0) {
            cartCount.classList.add('has-items');
        } else {
            cartCount.classList.remove('has-items');
        }
        
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    // Добавление товара в корзину
    function addToCart(productId, quantity = 1) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity: quantity
            });
        }
        
        updateCartCount();
        showNotification(`${product.title} добавлен в корзину!`, 'success');
        
        // Анимация иконки корзины
        cartBtn.classList.add('cart-animate');
        setTimeout(() => {
            cartBtn.classList.remove('cart-animate');
        }, 800);
    }

    // Удаление товара из корзины
    function removeFromCart(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCartCount();
        renderCartItems();
    }

    // Обновление количества товара
    function updateQuantity(productId, newQuantity) {
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, newQuantity);
            updateCartCount();
            renderCartItems();
        }
    }

    // Отрисовка товаров в корзине
    function renderCartItems() {
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">
                        <i class="fas fa-shopping-cart"></i>
                    </div>
                    <h3>Ваша корзина пуста</h3>
                    <p>Добавьте товары из каталога</p>
                    <button class="btn btn-outline" id="continueShopping">Продолжить покупки</button>
                </div>
            `;
            cartSummary.style.display = 'none';
            return;
        }
        
        cartItemsContainer.innerHTML = '';
        let subtotal = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.title}">
                </div>
                <div class="cart-item-info">
                    <h4>${item.title}</h4>
                    <p>${item.price.toLocaleString()} ₽</p>
                </div>
                <div class="cart-item-actions">
                    <div class="cart-item-quantity">
                        <button class="decrease" data-id="${item.id}">-</button>
                        <span>${item.quantity}</span>
                        <button class="increase" data-id="${item.id}">+</button>
                    </div>
                    <button class="cart-item-remove" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <div class="cart-item-price">
                    ${itemTotal.toLocaleString()} ₽
                </div>
            `;
            
            cartItemsContainer.appendChild(cartItem);
        });
        
        // Обновление итоговой суммы
        subtotalPrice.textContent = `${subtotal.toLocaleString()} ₽`;
        totalPrice.textContent = `${subtotal.toLocaleString()} ₽`;
        cartSummary.style.display = 'block';
        
        // Добавление обработчиков событий для кнопок
        document.querySelectorAll('.decrease').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                const item = cart.find(item => item.id === productId);
                if (item) {
                    updateQuantity(productId, item.quantity - 1);
                }
            });
        });
        
        document.querySelectorAll('.increase').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                const item = cart.find(item => item.id === productId);
                if (item) {
                    updateQuantity(productId, item.quantity + 1);
                }
            });
        });
        
        document.querySelectorAll('.cart-item-remove').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                removeFromCart(productId);
            });
        });
    }

    // Уведомления
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    // Мобильное меню
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mainNav = document.querySelector('.main-nav');
    
    mobileMenuToggle.addEventListener('click', function() {
        this.classList.toggle('active');
        mainNav.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    });

    // Модальные окна
    const authModal = document.getElementById('authModal');
    const authBtn = document.getElementById('authBtn');
    const closeModalButtons = document.querySelectorAll('.modal-close-btn');
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');
    const switchTabs = document.querySelectorAll('.switch-tab');
    const callbackBtn = document.getElementById('callbackBtn');
    const callbackModal = document.getElementById('callbackModal');
    const callbackForm = document.querySelector('.callback-form');
    const newsletterForm = document.querySelector('.newsletter-form');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    // Открытие модального окна авторизации
    if (authBtn) {
        authBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal(authModal);
        });
    }

    // Переключение между вкладками авторизации/регистрации
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            authTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            authForms.forEach(form => form.classList.remove('active'));
            document.getElementById(`${tabName}Form`).classList.add('active');
        });
    });

    // Переключение между формами по ссылкам
    switchTabs.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const tabName = this.getAttribute('data-tab');
            
            authTabs.forEach(tab => {
                if (tab.getAttribute('data-tab') === tabName) {
                    tab.click();
                }
            });
        });
    });

    // Обработка формы авторизации
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Вы успешно авторизованы!', 'success');
            this.reset();
            closeModal(authModal);
        });
    }

    // Обработка формы регистрации
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Регистрация прошла успешно!', 'success');
            this.reset();
            document.getElementById('loginForm').classList.add('active');
            document.getElementById('registerForm').classList.remove('active');
            
            authTabs.forEach(tab => {
                if (tab.getAttribute('data-tab') === 'login') {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });
        });
    }

    // Обработка кнопки заказа звонка
    if (callbackBtn) {
        callbackBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openModal(callbackModal);
        });
    }

    // Обработка формы обратного звонка
    if (callbackForm) {
        callbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Заявка отправлена! Ожидайте звонка нашего консультанта.', 'success');
            this.reset();
            closeModal(callbackModal);
        });
    }

    // Обработка формы подписки
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input').value;
            showNotification(`Спасибо за подписку! На адрес ${email} отправлено письмо с подтверждением.`, 'success');
            this.reset();
        });
    }

    // Обработка клика по корзине
    if (cartBtn) {
        cartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            renderCartItems();
            openModal(cartModal);
        });
    }

    // Продолжить покупки
    if (continueShopping) {
        continueShopping.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal(cartModal);
        });
    }

    // Оформление заказа
    const checkoutBtn = document.querySelector('.btn-checkout');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (cart.length > 0) {
                showNotification('Заказ успешно оформлен! Наш менеджер свяжется с вами для уточнения деталей.', 'success');
                cart = [];
                updateCartCount();
                renderCartItems();
                setTimeout(() => {
                    closeModal(cartModal);
                }, 1500);
            }
        });
    }

    // Закрытие модальных окон
    closeModalButtons.forEach(button => {
        button.addEventListener('click', function() {
            closeModal(this.closest('.modal'));
        });
    });

    // Закрытие при клике вне модального окна
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target);
        }
    });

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

    // Отображение товаров
    const productsGrid = document.querySelector('.products-grid');
    
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card animate__animated';
        productCard.style.animationDelay = `${Math.random() * 0.5}s`;
        
        productCard.innerHTML = `
            <div class="product-badge">Новинка</div>
            <img src="${product.image}" alt="${product.title}">
            <div class="product-info">
                <div class="product-title">${product.title}</div>
                <div class="product-price">${product.price.toLocaleString()} ₽</div>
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
        
        productsGrid.appendChild(productCard);
    });

    // Обработка кликов по кнопкам "В корзину" и "Подробнее"
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('add-to-cart') || e.target.closest('.add-to-cart')) {
            e.preventDefault();
            const button = e.target.classList.contains('add-to-cart') ? e.target : e.target.closest('.add-to-cart');
            const productId = parseInt(button.getAttribute('data-id'));
            addToCart(productId);
        }
        
        if (e.target.classList.contains('view-details') || e.target.closest('.view-details')) {
            e.preventDefault();
            const button = e.target.classList.contains('view-details') ? e.target : e.target.closest('.view-details');
            const productId = parseInt(button.getAttribute('data-id'));
            showProductModal(productId);
        }
    });

    // Показать модальное окно товара
    function showProductModal(productId) {
        const product = products.find(p => p.id === productId);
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
                        <div class="product-category">Категория: ${product.category}</div>
                        <p>${product.description}</p>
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

    // Инициализация анимаций при скролле
    function initAnimations() {
        const animateElements = document.querySelectorAll('.animate__animated');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = 1;
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1
        });
        
        animateElements.forEach(element => {
            observer.observe(element);
        });
    }

    // Инициализация GSAP анимаций
    function initGSAPAnimations() {
        gsap.registerPlugin(ScrollTrigger);
        
        // Анимация плавающих кругов
        gsap.to('.circle-1', {
            y: 50,
            duration: 10,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });
        
        gsap.to('.circle-2', {
            y: -30,
            duration: 8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 2
        });
        
        gsap.to('.circle-3', {
            x: 20,
            duration: 12,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 1
        });
        
        gsap.to('.circle-4', {
            y: -40,
            duration: 15,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: 3
        });
        
        // Анимация секций при скролле
        gsap.utils.toArray('section').forEach(section => {
            gsap.from(section, {
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none none"
                },
                opacity: 0,
                y: 50,
                duration: 1
            });
        });
    }

    // Инициализация при загрузке
    updateCartCount();
    initAnimations();
    initGSAPAnimations();
});

// Добавляем стили для уведомлений
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    .notification {
        position: fixed;
        bottom: -100px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #4361ee, #3a0ca3);
        color: white;
        padding: 15px 30px;
        border-radius: 50px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        opacity: 0;
        transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        display: flex;
        align-items: center;
        max-width: 90%;
    }
    
    .notification.show {
        opacity: 1;
        bottom: 30px;
    }
    
    .notification i {
        margin-right: 10px;
        font-size: 20px;
    }
    
    .notification.success {
        background: linear-gradient(135deg, #4cc9f0, #4895ef);
    }
    
    .notification.error {
        background: linear-gradient(135deg, #f72585, #f8961e);
    }
    
    .notification.info {
        background: linear-gradient(135deg, #7209b7, #4361ee);
    }
    
    .cart-count.has-items {
        animation: pulse 1.5s infinite;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(notificationStyle);