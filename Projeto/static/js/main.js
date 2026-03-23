// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Reveal components on scroll
const revealElements = document.querySelectorAll('[data-reveal]');

const revealOnScroll = () => {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.top < windowHeight * 0.9) {
            el.classList.add('revealed');
        }
    });
};

// Initial run
revealOnScroll();

// Run on scroll
window.addEventListener('scroll', revealOnScroll);

// Interaction: Smooth hover for cards
const glassCards = document.querySelectorAll('.glass-card');
glassCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.borderColor = 'var(--primary)';
        card.style.boxShadow = '0 15px 40px rgba(78, 205, 196, 0.15)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.borderColor = 'rgba(255, 255, 255, 0.3)';
        card.style.boxShadow = 'var(--shadow)';
    });
});
