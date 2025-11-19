// main.js - Global functionality used across all pages

// Mobile menu toggle (for your hamburger menu)
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const sideDrawer = document.getElementById('sideDrawer');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && sideDrawer) {
        menuToggle.addEventListener('click', function() {
            sideDrawer.classList.toggle('open');
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Current year for copyright
    document.getElementById('current-year').textContent = new Date().getFullYear();
});