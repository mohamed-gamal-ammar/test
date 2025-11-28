document.addEventListener('DOMContentLoaded', () => {
    // 1. التحكم في زيادة ونقصان الكمية
    const quantityControls = document.querySelectorAll('.quantity-control');

    quantityControls.forEach(control => {
        const decreaseBtn = control.querySelector('.decrease-btn');
        const increaseBtn = control.querySelector('.increase-btn');
        const quantityValue = control.querySelector('.quantity-value');

        decreaseBtn.addEventListener('click', () => {
            let quantity = parseInt(quantityValue.textContent);
            if (quantity > 1) {
                quantity--;
                quantityValue.textContent = quantity;
            }
        });

        increaseBtn.addEventListener('click', () => {
            let quantity = parseInt(quantityValue.textContent);
            quantity++;
            quantityValue.textContent = quantity;
        });
    });

    // 2. تفعيل زر الإضافة للمفضلة
    const favButtons = document.querySelectorAll('.fav-btn');

    favButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const icon = btn.querySelector('i');
            
            // تبديل حالة المفضلة (قلب ممتلئ أو فارغ)
            if (icon.classList.contains('far')) {
                icon.classList.remove('far');
                icon.classList.add('fas');
                btn.classList.add('active');
                alert('تم إضافة المنتج للمفضلة!');
            } else {
                icon.classList.remove('fas');
                icon.classList.add('far');
                btn.classList.remove('active');
                alert('تم إزالة المنتج من المفضلة.');
            }
        });
    });

    // 3. وظيفة وهمية لإضافة السلة (تحتاج إلى تطوير backend فعلياً)
    const cartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartCountElement = document.getElementById('cart-count');
    let cartCount = 0;

    cartButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const productItem = btn.closest('.product-item');
            const quantityValue = productItem.querySelector('.quantity-value');
            const quantity = parseInt(quantityValue.textContent);
            const productName = btn.dataset.name;

            cartCount += quantity;
            cartCountElement.textContent = cartCount;

            alert(`تم إضافة ${quantity} من "${productName}" إلى السلة!`);
            
            // إعادة تعيين الكمية إلى 1 بعد الإضافة
            quantityValue.textContent = 1;
        });
    });

    // 4. جعل شريط التنقل تفاعلي عند التمرير (إضافة ظل)
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(62, 39, 35, 0.95)'; // لون أغمق مع شفافية
        } else {
            navbar.style.backgroundColor = 'var(--primary-color)';
        }
    });

});