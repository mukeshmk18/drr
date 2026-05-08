document.addEventListener('DOMContentLoaded', () => {
    // Sticky Header Logic
    const header = document.querySelector('#main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.15, // Slightly higher for better visual timing
        rootMargin: '0px 0px -100px 0px' // Earlier trigger
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .video-section');
    revealElements.forEach(el => observer.observe(el));

    // Smooth Scrolling for Nav Links
    const navLinks = document.querySelectorAll('.nav-links a, .hero-btns a, .footer-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    window.scrollTo({
                        top: target.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // Mobile Menu Toggle (Simplified)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navUl = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            // This would normally toggle a class to show/hide the menu on mobile
            // For this premium version, we'd add a full-screen or slide-out menu
            alert('Mobile menu functionality would open a slide-out drawer here.');
        });
    }
});
