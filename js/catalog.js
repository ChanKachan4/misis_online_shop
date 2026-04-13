document.addEventListener("DOMContentLoaded", function() {

    const filterCheckBox = document.querySelectorAll('.filters input[type="checkbox"]');
    const products = document.querySelectorAll(".product");


    function filterProducts() {
        const selectedCategories = [];
        filterCheckBox.forEach(cb => {
            if (cb.checked) {
                selectedCategories.push(cb.value);
            }
        });

        products.forEach(product => {
            const productCategory = product.dataset.category;

            if (selectedCategories.includes('all') || selectedCategories.includes(productCategory)) {
                product.style.display = 'block';
            } else {
                product.style.display = 'none';
            }
        });
    }

    filterCheckBox.forEach(checkbox => {
        checkbox.addEventListener('change', filterProducts);
    });

    const catalog = [];

    document.querySelectorAll('.product').forEach(productEL => {
        const product = {
            name: productEL.dataset.name,
            price: parseInt(productEL.dataset.price)
        };

        catalog.push(product);
    });

    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const allPeackProduct = document.querySelectorAll(".add-to-cart-btn")

    const saveCart = () => {
    localStorage.setItem('cart', JSON.stringify(cart));
    };

    allPeackProduct.forEach(button => {
        button.addEventListener('click', (e) => {
            const productElement = e.target.closest('.product');

            const productData = {
                name: productElement.dataset.name,
                price: parseInt(productElement.dataset.price),
                category: productElement.dataset.category,
                image: productElement.querySelector('img').src
            };

            console.log(productData);
            cart.push(productData)

            saveCart();

            alert(`${productData.name} добавлен в корзину!`);

            console.log('Корзина:', cart);
        });
    });
});