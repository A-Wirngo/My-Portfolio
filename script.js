// ========== DARK MODE TOGGLE ==========
const themeIcon = document.getElementById('themeIcon');
const currentTheme = localStorage.getItem('theme');

// Check saved theme
if (currentTheme === 'dark') {
    document.body.classList.add('dark');
    themeIcon.classList.replace('fa-moon', 'fa-sun');
}

themeIcon.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    if (document.body.classList.contains('dark')) {
        themeIcon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'light');
    }
});

// ========== MOBILE HAMBURGER MENU ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked (on mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ========== SCROLL-TO-TOP BUTTON ==========
const scrollBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
});

scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== CONTACT FORM VALIDATION ==========
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name  !email  !message) {
        formFeedback.textContent = '⚠️ Please fill in all fields.';
        formFeedback.style.color = '#e74c3c';
        return;
    }

    if (!email.includes('@') || !email.includes('.')) {
        formFeedback.textContent = '⚠️ Please enter a valid email address.';
        formFeedback.style.color = '#e74c3c';
        return;
    }

    // Success simulation (you can replace with actual form submission)
    formFeedback.textContent = '✅ Message sent successfully! (demo)';
    formFeedback.style.color = '#0077ff';
    contactForm.reset();

    // Optional: clear feedback after 5 seconds
    setTimeout(() => {
        formFeedback.textContent = '';
    }, 5000);
});

// ========== SMOOTH SCROLL ANIMATION (Intersection Observer) ==========
// Fade-in sections when they appear on scroll
const sections = document.querySelectorAll('section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.15 });

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
    observer.observe(section);
});

// ========== CONSOLE WELCOME MESSAGE (fun touch) ==========
console.log('%c🚀 Welcome to my portfolio!', 'font-size: 20px; font-weight: bold; color: #0077ff;');
console.log('%cBuilt with ❤️ using HTML, CSS & JavaScript', 'font-size: 14px; color: #4a5a6e;');