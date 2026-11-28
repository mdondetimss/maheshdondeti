// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Mobile menu toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Close menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (navMenu) {
            navMenu.style.display = 'none';
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(5, 8, 16, 0.98)';
        navbar.style.boxShadow = '0 10px 30px rgba(0, 240, 255, 0.1)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Scroll animations for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInLeft 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe cards and content
document.querySelectorAll('.skill-card, .project-card, .cert-card, .timeline-content, .stat-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// Active nav link highlighting
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = '#00f0ff';
        } else {
            link.style.color = '#e0e0e0';
        }
    });
});

// Add parallax effect to orbs
window.addEventListener('scroll', () => {
    const orbs = document.querySelectorAll('.orb');
    const scrollPos = window.scrollY;
    
    orbs.forEach((orb, index) => {
        orb.style.transform = `translateY(${scrollPos * (0.1 + index * 0.05)}px)`;
    });
});

// Enhanced typing animation for hero text
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    let index = 0;

    const typeWriter = () => {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 50);
        }
    };

    // Start typewriter after page loads
    window.addEventListener('load', () => {
        setTimeout(typeWriter, 300);
    });
}

// Animate counter numbers
function animateCounter(el) {
    const finalValue = parseInt(el.textContent);
    const duration = 1500;
    const startValue = 0;
    const startTime = Date.now();

    const timer = setInterval(() => {
        const elapsed = Date.now() - startTime;
        const progress = elapsed / duration;

        if (progress >= 1) {
            el.textContent = finalValue + '+';
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(startValue + (finalValue - startValue) * progress) + '+';
        }
    }, 30);
}

// Trigger counter animation when section is visible
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            entry.target.classList.add('animated');
            const numbers = entry.target.querySelectorAll('.stat-card h3');
            numbers.forEach(number => {
                if (number.textContent.includes('+')) {
                    animateCounter(number);
                }
            });
        }
    });
}, { threshold: 0.5 });

const aboutSection = document.querySelector('.about');
if (aboutSection) {
    statObserver.observe(aboutSection);
}

// Add hover effect for skill cards
document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 20px 50px rgba(0, 240, 255, 0.3)';
    });
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 10px 30px rgba(0, 240, 255, 0.2)';
    });
});

// Add stagger effect to grid items
document.querySelectorAll('.skills-grid, .projects-grid, .certifications-grid').forEach(grid => {
    const items = grid.querySelectorAll('div');
    items.forEach((item, index) => {
        item.style.animationDelay = `${index * 0.1}s`;
    });
});

// Add scroll-based navbar animation
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scroll down
        navbar.style.transform = 'translateY(-100%)';
    } else {
        // Scroll up
        navbar.style.transform = 'translateY(0)';
    }
    
    navbar.style.transition = 'transform 0.3s ease';
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// Responsive menu handling
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        if (navMenu) {
            navMenu.style.display = 'flex';
        }
    }
});

console.log('Portfolio website loaded successfully!');
