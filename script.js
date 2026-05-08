// ==========================================
// SMOOTH SCROLLING
// ==========================================
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

// ==========================================
// SECTION FADE-IN ANIMATIONS
// ==========================================
const sections = document.querySelectorAll('section');

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
        }
    });
}, observerOptions);

sections.forEach(section => {
    section.classList.add('fade-in');
    observer.observe(section);
});

// ==========================================
// PROJECT ITEMS STAGGERED ANIMATION
// ==========================================
const projectItems = document.querySelectorAll('.project-item');

const projectObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('project-visible');
            }, index * 150);
        }
    });
}, { threshold: 0.2 });

projectItems.forEach(item => {
    item.classList.add('project-animate');
    projectObserver.observe(item);
});

// ==========================================
// SKILL BADGES ANIMATION
// ==========================================
const skillBadges = document.querySelectorAll('.skills-list span');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            skillBadges.forEach((badge, index) => {
                setTimeout(() => {
                    badge.classList.add('skill-visible');
                }, index * 80);
            });
        }
    });
}, { threshold: 0.5 });

const skillsSection = document.getElementById('skills');
if (skillsSection) {
    skillObserver.observe(skillsSection);
}

// ==========================================
// CERTIFICATE CARDS ANIMATION
// ==========================================
const certificateCards = document.querySelectorAll('.certificate-card');

const certObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            certificateCards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('cert-visible');
                }, index * 100);
            });
        }
    });
}, { threshold: 0.3 });

certificateCards.forEach(card => {
    card.classList.add('cert-animate');
    certObserver.observe(card);
});

// ==========================================
// ABOUT SECTION IMAGE ANIMATION
// ==========================================
const aboutPic = document.querySelector('.about-pic');
if (aboutPic) {
    aboutPic.classList.add('about-image-animate');
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('about-image-visible');
            }
        });
    }, { threshold: 0.3 });
    aboutObserver.observe(aboutPic);
}

// ==========================================
// HEADER TEXT ANIMATION
// ==========================================
window.addEventListener('load', () => {
    const headerText = document.querySelector('.home-text h1');
    const headerTagline = document.querySelector('.tagline');
    const headerParagraph = document.querySelector('.home-text p');
    const headerBtn = document.querySelector('.btn');

    if (headerText) {
        headerText.classList.add('header-text-visible');
    }
    if (headerTagline) {
        setTimeout(() => {
            headerTagline.classList.add('header-text-visible');
        }, 200);
    }
    if (headerParagraph) {
        setTimeout(() => {
            headerParagraph.classList.add('header-text-visible');
        }, 400);
    }
    if (headerBtn) {
        setTimeout(() => {
            headerBtn.classList.add('header-text-visible');
        }, 600);
    }
});

// ==========================================
// NAVBAR ANIMATION ON SCROLL
// ==========================================
let lastScrollTop = 0;
const navbar = document.querySelector('nav');

window.addEventListener('scroll', () => {
    let scrollTop = window.scrollY;
    
    if (scrollTop > 100) {
        navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
    } else {
        navbar.style.boxShadow = 'none';
    }
    
    lastScrollTop = scrollTop;
});

// ==========================================
// PARALLAX EFFECT ON SCROLL
// ==========================================
const profilePic = document.querySelector('.profile-pic');
if (profilePic) {
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        profilePic.style.transform = `translateY(${scrollPosition * 0.3}px)`;
    });
}

// ==========================================
// COUNTER ANIMATION (Optional)
// ==========================================
window.addEventListener('load', () => {
    const counters = document.querySelectorAll('[data-count]');
    
    counters.forEach(counter => {
        const finalCount = parseInt(counter.getAttribute('data-count'));
        let currentCount = 0;
        const increment = finalCount / 30;
        
        const updateCount = () => {
            currentCount += increment;
            if (currentCount < finalCount) {
                counter.textContent = Math.floor(currentCount);
                setTimeout(updateCount, 50);
            } else {
                counter.textContent = finalCount;
            }
        };
        
        updateCount();
    });
});

// ==========================================
// BUTTON RIPPLE EFFECT
// ==========================================
document.querySelectorAll('.btn, button').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});