document.addEventListener('DOMContentLoaded', () => {

    // 1. Дані меню (зберігаються в масиві об'єктів)
    const menuItems = [
        { id: 1, name: 'Еспресо', price: 40, category: 'Гарячі напої' },
        { id: 2, name: 'Лате', price: 70, category: 'Гарячі напої' },
        { id: 3, name: 'Капучино', price: 70, category: 'Гарячі напої' },
        { id: 4, name: 'Американо', price: 45, category: 'Гарячі напої' },
        { id: 5, name: 'Чай авторський', price: 60, category: 'Гарячі напої' },
        { id: 6, name: 'Круасан', price: 100, category: 'Десерти' },
        { id: 7, name: 'Чізкейк', price: 120, category: 'Десерти' },
        { id: 8, name: 'Еклер', price: 90, category: 'Десерти' },
        { id: 9, name: 'Макарун', price: 95, category: 'Десерти' },
        { id: 10, name: 'Сендвіч з шинкою', price: 110, category: 'Сендвічі' },
        { id: 11, name: 'Сендвіч сирний', price: 115, category: 'Сендвічі' },
        { id: 12, name: 'Сендвіч з червоною рибою', price: 140, category: 'Сендвічі' }
    ];

    // Об'єкт для зберігання поточного замовлення { itemId: quantity }
    let order = {};

    // 2. Генерація HTML-розмітки для меню
    const menuContainer = document.getElementById('menu-container');

    const categories = [...new Set(menuItems.map(item => item.category))]; // Отримуємо унікальні категорії

    categories.forEach(category => {
        const categoryTitle = document.createElement('h3');
        categoryTitle.textContent = category;
        menuContainer.appendChild(categoryTitle);

        menuItems.filter(item => item.category === category).forEach(item => {
            const menuItemElement = document.createElement('div');
            menuItemElement.classList.add('menu-item');
            menuItemElement.innerHTML = `
                <div class="item-details">
                    <p class="item-name">${item.name}</p>
                    <p class="item-price">${item.price} грн</p>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn minus-btn" data-id="${item.id}">-</button>
                    <span id="quantity-${item.id}">0</span>
                    <button class="quantity-btn plus-btn" data-id="${item.id}">+</button>
                </div>
            `;
            menuContainer.appendChild(menuItemElement);
        });
    });

    // 3. Обробка подій (кліки на кнопки)
    const totalPriceElement = document.getElementById('total-price');
    const orderBtn = document.getElementById('order-btn');
    const clearBtn = document.getElementById('clear-btn');

    menuContainer.addEventListener('click', (event) => {
        const target = event.target;
        if (target.classList.contains('quantity-btn')) {
            const itemId = parseInt(target.dataset.id);
            
            // Ініціалізуємо кількість, якщо її ще немає в замовленні
            if (!order[itemId]) {
                order[itemId] = 0;
            }

            // Змінюємо кількість
            if (target.classList.contains('plus-btn')) {
                order[itemId]++;
            } else if (target.classList.contains('minus-btn') && order[itemId] > 0) {
                order[itemId]--;
            }

            updateQuantityDisplay(itemId);
            updateTotalPrice();
        }
    });
    
    orderBtn.addEventListener('click', () => {
        const total = calculateTotal();
        if (total > 0) {
            alert(`Дякуємо за замовлення! Ваша сума: ${total} грн.`);
        } else {
            alert('Ваш кошик порожній. Будь ласка, додайте товари до замовлення.');
        }
    });

    clearBtn.addEventListener('click', () => {
        order = {};
        menuItems.forEach(item => updateQuantityDisplay(item.id));
        updateTotalPrice();
    });

    // 4. Допоміжні функції
    function updateQuantityDisplay(itemId) {
        const quantitySpan = document.getElementById(`quantity-${itemId}`);
        if (quantitySpan) {
            quantitySpan.textContent = order[itemId] || 0;
        }
    }

    function calculateTotal() {
        let total = 0;
        for (const itemId in order) {
            const quantity = order[itemId];
            const menuItem = menuItems.find(item => item.id === parseInt(itemId));
            if (menuItem) {
                total += menuItem.price * quantity;
            }
        }
        return total;
    }

    function updateTotalPrice() {
        const total = calculateTotal();
        totalPriceElement.textContent = total;
    }
});