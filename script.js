// Automatically update copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile navigation menu
const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menuBtn');

// Open and close menu
menuBtn.addEventListener('click', () => {
    nav.classList.toggle('open');
});

// Close menu when any navigation link is clicked
nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
    });
});
