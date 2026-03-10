// script.js

// Navigation functionality
function setupNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Form validation
function validateForm() {
    const form = document.querySelector('form');
    form.addEventListener('submit', (event) => {
        const name = form.querySelector('input[name="name"]').value;
        if (name === '') {
            alert('Name is required!');
            event.preventDefault();
        }
    });
}

// Smooth scrolling
function smoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    });
}

// Portfolio filters
function setupPortfolioFilters() {
    const filterButtons = document.querySelectorAll('.filter-button');
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filterValue = button.getAttribute('data-filter');
            const portfolioItems = document.querySelectorAll('.portfolio-item');
            portfolioItems.forEach(item => {
                if (item.classList.contains(filterValue) || filterValue === 'all') {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
}

// Accordion menu
function setupAccordion() {
    const accordions = document.querySelectorAll('.accordion');
    accordions.forEach(accordion => {
        accordion.addEventListener('click', () => {
            accordion.classList.toggle('active');
            const panel = accordion.nextElementSibling;
            panel.style.display = panel.style.display === 'block' ? 'none' : 'block';
        });
    });
}

// Initialize all functions
function init() {
    setupNavigation();
    validateForm();
    smoothScroll();
    setupPortfolioFilters();
    setupAccordion();
}

// Run the script when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', init);
