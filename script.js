document.addEventListener('DOMContentLoaded', function() {

    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(function(item) {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', function() {
            const isOpen = item.classList.contains('active');

            faqItems.forEach(function(el) {
                el.classList.remove('active');
            });

            if (!isOpen) {
                item.classList.add('active');
            }
        });
    });


    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = '#000000';
        } else {
            navbar.style.backgroundColor = 'transparent';
        }
    });


    const heroForm = document.querySelector('.hero-form');
    const emailInput = document.querySelector('.email-input');

    heroForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = emailInput.value.trim();

        if (email === '') {
            alert('Please enter your email address.');
            return;
        }

        alert('Thanks! We\'ll get started with ' + email);
        emailInput.value = '';
    });

});