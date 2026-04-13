document.addEventListener("DOMContentLoaded", function() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + item.price, 0);
    };

    const saveCart = () => {
        localStorage.setItem('cart', JSON.stringify(cart));
    };

    const renderCart = () => {
        const cartContainer = document.getElementById('cart-items');
        const totalElement = document.getElementById('total-price');

        cartContainer.innerHTML = '';

        if (cart.length === 0) {
            cartContainer.innerHTML = '<p>Корзина пуста</p>';
            totalElement.textContent = '0';
            return;
        }

        cart.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'cart-item';
            itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" width="100" height="100" style="object-fit: cover;">
            <h4>${item.name}</h4>
            <p>Цена: ${item.price} ₽</p>
            `;
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Удалить';

            deleteBtn.addEventListener('click', () => {
                cart.splice(index, 1);
                saveCart();
                renderCart();
            });

            itemDiv.appendChild(deleteBtn);

            cartContainer.appendChild(itemDiv);
        });

        totalElement.textContent = calculateTotal();
    };

    const clearCartBtn = document.getElementById('clear-cart-btn');
    clearCartBtn.addEventListener('click', () => {
        cart = [];
        saveCart();
        renderCart();
        alert('Корзина очищена!');
    });

    const checkoutBtn = document.getElementById('checkout-btn');
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Корзина пуста!');
        } else {
            alert('Покупка прошла успешно!');
            cart = [];
            saveCart();
            renderCart();
        }
    });
    renderCart();
});
    