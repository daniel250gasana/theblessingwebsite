
document.addEventListener("DOMContentLoaded", function () {
    const statsSection = document.querySelector('.stats-section');
    const counters = document.querySelectorAll('.counter');
    let hasAnimated = false; // Ensures counting happens only once

    function startCounting() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            if (isNaN(target)) return;

            let current = 0;
            const duration = 2000; // Takes 2 seconds to count up
            const stepTime = 20;   // Updates every 20ms
            const increment = target / (duration / stepTime);

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target; // Reaches exact final number
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, stepTime);
        });
    }

    // IntersectionObserver listens for when you scroll down to this section
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            // Checks if section is scrolled into view (30% visible)
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true; // Mark as done so it won't repeat on scroll back up
                startCounting();
            }
        });
    }, {
        threshold: 0.3 // Triggers when 30% of the section enters screen
    });

    if (statsSection) {
        observer.observe(statsSection);
    }
});
// =========================================
// Multi-Language Switcher (EN / RW / FR)
// =========================================

function changeLanguage(lang) {
    // Store selected language in browser memory
    localStorage.setItem('selectedLanguage', lang);

    // Update select dropdown value if called programmatically
    const langSelect = document.getElementById('languageSelect');
    if (langSelect) langSelect.value = lang;

    // Find all elements with language translation attributes
    const elements = document.querySelectorAll('[data-' + lang + ']');

    elements.forEach(element => {
        const translation = element.getAttribute('data-' + lang);
        if (translation) {
            element.textContent = translation;
        }
    });
}

document.addEventListener('DOMContentLoaded', function () {
    let currentSlideIndex = 0;
    const slides = document.querySelectorAll('.about-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');

    if (slides.length === 0) return;

    function showSlide(index) {
        // Reset all slides and dots
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Wrap around index
        currentSlideIndex = (index + slides.length) % slides.length;

        // Activate current slide and dot
        slides[currentSlideIndex].classList.add('active');
        if (dots[currentSlideIndex]) {
            dots[currentSlideIndex].classList.add('active');
        }
    }

    // Attach click handlers to dots
    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => showSlide(idx));
    });

    // Automatically transition slides every 4 seconds (4000ms)
    setInterval(() => {
        showSlide(currentSlideIndex + 1);
    }, 4000);
});
document.addEventListener('DOMContentLoaded', function () {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navLinks = document.getElementById('nav-links');

    if (hamburgerBtn && navLinks) {
        hamburgerBtn.addEventListener('click', function () {
            navLinks.classList.toggle('active');
            
            // Toggle icon between bars and X
            const icon = hamburgerBtn.querySelector('i');
            if (icon) {
                icon.classList.toggle('fa-bars');
                icon.classList.toggle('fa-times');
            }
        });
    }
});