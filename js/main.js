// Обробка форми зворотного зв'язку
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const messageBox = document.getElementById('formMessage');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Збираємо дані
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const message = document.getElementById('message').value;
            
            // Проста валідація
            if (name && phone && message) {
                // Показуємо повідомлення про успіх
                messageBox.innerHTML = `
                    <div class="alert alert-success">
                        <i class="fas fa-check-circle me-2"></i>
                        Дякуємо, ${name}! Ваша заявка прийнята. Ми зв'яжемось з вами найближчим часом.
                    </div>
                `;
                form.reset();
                
                // Сховати повідомлення через 5 секунд
                setTimeout(() => {
                    messageBox.innerHTML = '';
                }, 5000);
            } else {
                messageBox.innerHTML = `
                    <div class="alert alert-danger">
                        <i class="fas fa-exclamation-triangle me-2"></i>
                        Будь ласка, заповніть усі обов'язкові поля.
                    </div>
                `;
            }
        });
    }
    
    // Плавна прокрутка для якірних посилань
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});
