// ===== SMOOTH SCROLL ===== 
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

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 10px 30px rgba(0, 212, 255, 0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ===== ACTIVE NAV LINK =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.style.color = 'var(--text-muted)';
        if (link.getAttribute('href').slice(1) === currentSection) {
            link.style.color = 'var(--accent-cyan)';
        }
    });
});

// ===== BUTTON INTERACTIONS =====
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function(e) {
        // Ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

// ===== EXPERTISE CARDS HOVER EFFECT =====
document.querySelectorAll('.expertise-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===== PROJECT CARDS HOVER EFFECT =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===== FADE IN ON SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.expertise-card, .project-card, .leadership-item, .about-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// ===== RESUME DOWNLOAD =====
document.querySelectorAll('button').forEach(button => {
    if (button.textContent.includes('Resume')) {
        button.addEventListener('click', function(e) {
            // Add your resume download logic here
            console.log('Resume download initiated');
            // window.location.href = '/path/to/resume.pdf';
        });
    }
});

// ===== EMAIL CONTACT =====
document.querySelectorAll('button').forEach(button => {
    if (button.textContent.includes('Email')) {
        button.addEventListener('click', function(e) {
            window.location.href = 'mailto:mahesh@example.com';
        });
    }
});

// ===== PARALLAX EFFECT FOR HERO =====
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrollTop = window.pageYOffset;
    
    if (hero && scrollTop < window.innerHeight) {
        const parallaxElements = hero.querySelectorAll('.node');
        parallaxElements.forEach((el, index) => {
            el.style.transform = `translateY(${scrollTop * 0.5 * (index % 2 === 0 ? 1 : -1)}px)`;
        });
    }
});

// ===== COUNTER ANIMATION =====
const countUpElement = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
};

// Trigger counters on scroll
window.addEventListener('scroll', () => {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        if (!stat.dataset.counted) {
            const rect = stat.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                const target = parseInt(stat.textContent);
                countUpElement(stat, target);
                stat.dataset.counted = true;
            }
        }
    });
});

// ===== FOCUS STYLES FOR ACCESSIBILITY =====
document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('focus', function() {
        this.style.outline = '2px solid var(--accent-cyan)';
        this.style.outlineOffset = '2px';
    });
    
    el.addEventListener('blur', function() {
        this.style.outline = 'none';
    });
});

// ===== LOAD ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    document.body.style.animation = 'fadeInUp 0.6s ease-out';
});

// ===== CONSOLE MESSAGE =====
console.log('%cWelcome to Mahesh Dondeti\'s Portfolio', 'color: #00d4ff; font-size: 20px; font-weight: bold;');
console.log('%cCloud Integration Specialist | Gen AI Specialist', 'color: #7c3aed; font-size: 14px;');
console.log('%cLet\'s build connected, scalable enterprise solutions together!', 'color: #00f0ff; font-size: 12px;');
