document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        const section = document.querySelector(this.getAttribute('href'));

        if (section) {
            section.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Header shadow while scrolling
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');

    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Reveal sections
const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, { threshold: 0.15 });

sections.forEach(section => {
    section.classList.add('hidden');
    observer.observe(section);
});

// Update footer year
const year = document.getElementById('year');

if (year) {
    year.textContent = new Date().getFullYear();
}