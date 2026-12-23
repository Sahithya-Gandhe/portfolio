const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Mobile menu toggle functionality
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Hamburger clicked!');
        hamburger.classList.toggle('open');
        navLinks.classList.toggle('show');
        console.log('navLinks classes:', navLinks.className);
    });
}

// Smooth scrolling for navigation links
const navLinksElements = document.querySelectorAll('.nav-link');

navLinksElements.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        // Close mobile menu if open
        hamburger.classList.remove('open');
        navLinks.classList.remove('show');

        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            const offsetTop = targetElement.offsetTop - 80; // Adjust for fixed navbar

            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });

            // Update URL hash without scrolling
            history.pushState(null, null, `#${targetId}`);
        }
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('show') &&
        !hamburger.contains(e.target) &&
        !navLinks.contains(e.target)) {
        hamburger.classList.remove('open');
        navLinks.classList.remove('show');
    }
});

// Handle scroll events to update active navigation
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
});

// Add active class styling for navigation
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color) !important;
        font-weight: 600;
    }
`;
document.head.appendChild(style);

// Handle page load with hash in URL
window.addEventListener('load', () => {
    if (window.location.hash) {
        const targetId = window.location.hash.substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            setTimeout(() => {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }, 100);
        }
    }
});

// Theme toggle functionality
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
body.setAttribute('data-theme', currentTheme);

// Update icon based on current theme
function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'fas fa-sun';
    } else {
        themeIcon.className = 'fas fa-moon';
    }
}

// Initialize icon
updateThemeIcon(currentTheme);

// Theme toggle event listener
themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);

    // Add a subtle animation effect
    themeToggle.style.transform = 'scale(0.9)';
    setTimeout(() => {
        themeToggle.style.transform = 'scale(1)';
    }, 150);
});

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0, // tall sections may never reach a percentage threshold
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, observerOptions);

    // Observe all sections for scroll animations
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('animate-on-scroll');
        observer.observe(section);
    });
}

// Typing effect for hero text
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    type();
}

// Parallax effect for hero section
function initParallax() {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroImage = document.querySelector('.hero-image img');

        if (hero && heroImage) {
            const rate = scrolled * -0.5;
            heroImage.style.transform = `translateY(${rate}px)`;
        }
    });
}

// Add floating animation to skill tags
function initSkillTagAnimations() {
    const skillTags = document.querySelectorAll('.skill-tag');

    skillTags.forEach((tag, index) => {
        tag.style.animationDelay = `${index * 0.1}s`;

        tag.addEventListener('mouseenter', () => {
            tag.style.animation = 'pulse 0.6s ease-in-out';
        });

        tag.addEventListener('animationend', () => {
            tag.style.animation = '';
        });
    });
}

// Add ripple effect to buttons
function addRippleEffect() {
    const buttons = document.querySelectorAll('.project-link, .theme-toggle');

    buttons.forEach(button => {
        button.addEventListener('click', function (e) {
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

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Add hover sound effect (optional)
function initHoverEffects() {
    const interactiveElements = document.querySelectorAll('.project-card, .nav-links a, .theme-toggle');

    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
}

// Matrix rain effect
function createMatrixRain() {
    const matrixContainer = document.createElement('div');
    matrixContainer.className = 'matrix-rain';
    document.body.appendChild(matrixContainer);

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
    
    function createMatrixChar() {
        const char = document.createElement('div');
        char.className = 'matrix-char';
        char.textContent = chars[Math.floor(Math.random() * chars.length)];
        char.style.left = Math.random() * 100 + 'vw';
        char.style.animationDuration = (Math.random() * 3 + 2) + 's';
        char.style.opacity = Math.random();
        matrixContainer.appendChild(char);

        setTimeout(() => {
            char.remove();
        }, 5000);
    }

    // Only show matrix effect in dark mode, with a single timer
    let matrixTimer = null;
    function toggleMatrixEffect() {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        matrixContainer.style.display = isDark ? 'block' : 'none';
        
        clearInterval(matrixTimer);
        matrixTimer = isDark
            ? setInterval(() => { if (!document.hidden) createMatrixChar(); }, 100)
            : null;
    }

    toggleMatrixEffect();
    
    // Listen for theme changes
    const observer = new MutationObserver(toggleMatrixEffect);
    observer.observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });
}

// Advanced cursor trail effect
function initCursorTrail() {
    const trail = [];
    const trailLength = 20;

    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.style.position = 'fixed';
        dot.style.width = '4px';
        dot.style.height = '4px';
        dot.style.backgroundColor = 'var(--primary-color)';
        dot.style.borderRadius = '50%';
        dot.style.pointerEvents = 'none';
        dot.style.zIndex = '9999';
        dot.style.opacity = (i / trailLength).toString();
        dot.style.transition = 'all 0.1s ease';
        document.body.appendChild(dot);
        trail.push(dot);
    }

    document.addEventListener('mousemove', (e) => {
        trail.forEach((dot, index) => {
            setTimeout(() => {
                dot.style.left = e.clientX + 'px';
                dot.style.top = e.clientY + 'px';
            }, index * 10);
        });
    });
}

// Enhanced typing effect with cursor
function enhancedTypeWriter(element, text, speed = 80) {
    element.style.borderRight = '2px solid var(--primary-color)';
    element.style.animation = 'blink 1s infinite';
    
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed + Math.random() * 50);
        } else {
            setTimeout(() => {
                element.style.borderRight = 'none';
                element.style.animation = 'none';
            }, 1000);
        }
    }
    type();
}

// Performance optimized scroll animations
function initOptimizedScrollAnimations() {
    let ticking = false;
    
    function updateAnimations() {
        const scrolled = window.pageYOffset;
        // Navbar blur effect
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            const blurAmount = Math.min(scrolled / 100, 1) * 20;
            navbar.style.backdropFilter = `blur(${blurAmount}px)`;
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateAnimations);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// Circuit network behind the hero: blue nodes, some red, linking to the pointer
function initHeroNetwork() {
    const hero = document.getElementById('hero');
    if (!hero) return;

    const canvas = document.createElement('canvas');
    canvas.className = 'hero-net';
    canvas.setAttribute('aria-hidden', 'true');
    hero.prepend(canvas);

    const ctx = canvas.getContext('2d');
    const LINK = 130;
    const pointer = { x: -999, y: -999 };
    let nodes = [], w = 0, h = 0, blue = '', red = '', frame = null, visible = true;

    function readColors() {
        const css = getComputedStyle(document.body);
        blue = css.getPropertyValue('--arc-reactor-glow').trim();
        red = css.getPropertyValue('--spider-red').trim();
    }

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const newW = hero.clientWidth, newH = hero.clientHeight;
        if (newW === w && newH === h) return;
        w = newW;
        h = newH;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(80, Math.round(w * h / 13000));
        nodes = Array.from({ length: count }, (_, i) => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            red: i % 5 === 0
        }));
        draw();
    }

    function link(a, b, reach, strength) {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > reach) return;
        ctx.globalAlpha = (1 - d / reach) * strength;
        ctx.strokeStyle = a.red ? red : blue;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        nodes.forEach((n, i) => {
            for (let j = i + 1; j < nodes.length; j++) link(n, nodes[j], LINK, 0.35);
            link(n, pointer, 190, 0.7);
            ctx.globalAlpha = 0.8;
            ctx.fillStyle = n.red ? red : blue;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.red ? 2.4 : 1.7, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    function tick() {
        nodes.forEach(n => {
            n.x += n.vx;
            n.y += n.vy;
            if (n.x < 0 || n.x > w) n.vx *= -1;
            if (n.y < 0 || n.y > h) n.vy *= -1;
        });
        draw();
        frame = requestAnimationFrame(tick);
    }

    // Animate only while the hero is on screen
    function update() {
        cancelAnimationFrame(frame);
        if (visible && !reducedMotion) frame = requestAnimationFrame(tick);
    }

    readColors();
    resize();
    new ResizeObserver(resize).observe(hero);
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
    }).observe(hero);
    new MutationObserver(() => { readColors(); draw(); })
        .observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });

    if (!reducedMotion) {
        hero.addEventListener('pointermove', e => {
            const r = hero.getBoundingClientRect();
            pointer.x = e.clientX - r.left;
            pointer.y = e.clientY - r.top;
        });
        hero.addEventListener('pointerleave', () => { pointer.x = pointer.y = -999; });
    }
}

// Project category filter
function initProjectFilter() {
    const buttons = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.projects-grid .project-card');
    const grid = document.querySelector('.projects-grid');
    const scroller = document.getElementById('projectsScroller');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
            buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
            grid.classList.toggle('is-filtered', filter !== 'all');
            cards.forEach(card => {
                card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter);
            });
            scroller.scrollLeft = 0;
        });
    });
}

// Front Page Functionality
function initFrontPage() {
    const frontPageOverlay = document.getElementById('frontPageOverlay');
    const particlesContainer = document.querySelector('.particles-container');
    let hasEntered = false; // Prevent multiple triggers
    
    // Create floating particles
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 3 + 3) + 's';
        particle.style.animationDelay = Math.random() * 2 + 's';
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 6000);
    }
    
    // Generate particles continuously
    const particleInterval = setInterval(() => {
        if (frontPageOverlay && !frontPageOverlay.classList.contains('hidden')) {
            createParticle();
        } else {
            clearInterval(particleInterval);
        }
    }, 200);
    
    // Handle click/touch to enter portfolio
    function enterPortfolio(e) {
        // Prevent multiple triggers
        if (hasEntered) return;
        hasEntered = true;
        
        // Add visual feedback
        frontPageOverlay.style.transform = 'scale(0.98)';
        
        setTimeout(() => {
            frontPageOverlay.classList.add('hidden');
            document.body.style.overflow = 'auto';
            
            // Clear particles
            clearInterval(particleInterval);
            
            // Initialize main portfolio animations after front page is hidden
            setTimeout(() => {
                initMainPortfolio();
            }, 800);
        }, 100);
    }
    
    // Add click event listeners (works for both mouse and touch)
    frontPageOverlay.addEventListener('click', enterPortfolio);
    frontPageOverlay.addEventListener('touchstart', (e) => {
        e.preventDefault(); // Prevent double-tap zoom on mobile
        enterPortfolio(e);
    });
    
    // Add keyboard support (Enter or Space) - only when front page is visible
    const keydownHandler = (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !frontPageOverlay.classList.contains('hidden')) {
            e.preventDefault();
            enterPortfolio(e);
        }
    };
    
    document.addEventListener('keydown', keydownHandler);
    
    // Clean up event listener when front page is hidden
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class' && frontPageOverlay.classList.contains('hidden')) {
                document.removeEventListener('keydown', keydownHandler);
                observer.disconnect();
            }
        });
    });
    
    observer.observe(frontPageOverlay, { attributes: true });
    
    // Prevent scrolling on front page
    document.body.style.overflow = 'hidden';
    
    // Prevent context menu on right click (mobile long press)
    frontPageOverlay.addEventListener('contextmenu', (e) => {
        e.preventDefault();
    });
    
    // Add accessibility attributes
    frontPageOverlay.setAttribute('role', 'button');
    frontPageOverlay.setAttribute('aria-label', 'Click to enter portfolio');
    frontPageOverlay.setAttribute('tabindex', '0');
}

// Main Portfolio Initialization
function initMainPortfolio() {
    console.log('🚀 AI-Enhanced Portfolio Loaded Successfully!');

    // Initialize all animation functions
    initScrollAnimations();
    initOptimizedScrollAnimations();
    initSkillTagAnimations();
    addRippleEffect();
    initHoverEffects();
    initProjectFilter();
    
    // Initialize advanced effects
    initHeroNetwork();
    if (!reducedMotion) {
        createMatrixRain();
        if (window.matchMedia('(pointer: fine)').matches) initCursorTrail();
    }

    // Enhanced typing effect for hero title
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-text h1');
        if (heroTitle && !reducedMotion) {
            const originalText = heroTitle.textContent;
            enhancedTypeWriter(heroTitle, originalText, 100);
        }
    }, 500);
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on the front page or portfolio page
    const frontPageOverlay = document.getElementById('frontPageOverlay');
    
    if (frontPageOverlay) {
        // We're on the front page (index.html)
        const hasVisited = localStorage.getItem('portfolioVisited');
        
        if (!hasVisited) {
            // First time visitor - show front page
            initFrontPage();
            localStorage.setItem('portfolioVisited', 'true');
        } else {
            // Returning visitor - go straight to portfolio (optional)
            frontPageOverlay.classList.add('hidden');
            document.body.style.overflow = 'auto';
            initMainPortfolio();
        }
    } else {
        // We're on the portfolio page (portfolio.html) - just initialize portfolio
        initMainPortfolio();
    }
    
    // If you want to always show front page, replace above with just:
    // initFrontPage();
    
    // Download CV functionality
    const downloadCVBtn = document.getElementById('downloadCV');
    if (downloadCVBtn) {
        downloadCVBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Open Google Drive resume link in new tab
            const resumeUrl = 'https://drive.google.com/file/d/1VLc1aUMnGf2lCfO1UHto_Py3E5f8MWQj/view';
            window.open(resumeUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // Contact Form EmailJS Integration
    initContactForm();
});

// EmailJS Contact Form Handler
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
    
    if (!contactForm) return;

    // Initialize EmailJS with your public key
    emailjs.init('abO37XlDGcvVTgHgG');

    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validate
        if (!name || !email || !message) {
            showStatus('Please fill in all fields.', 'error');
            return;
        }

        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> <span>Sending...</span>';

        try {
            // Send both emails simultaneously
            const [notificationResponse, autoReplyResponse] = await Promise.all([
                // Email to YOU (gsahithya142@gmail.com) - notification about new contact
                emailjs.send('service_xbqj14m', 'template_fho6w4f', {
                    name: name,
                    title: message,
                    email: 'gsahithya142@gmail.com',
                    to_email: 'gsahithya142@gmail.com'
                }),
                // Auto-reply to the SENDER (email from form) - confirmation email
                emailjs.send('service_xbqj14m', 'template_7k6qxbo', {
                    name: name,
                    title: message,
                    email: email,
                    to_email: email
                })
            ]);

            if (notificationResponse.status === 200) {
                showStatus('Message sent successfully! I\'ll get back to you soon.', 'success');
                contactForm.reset();
            }
        } catch (error) {
            console.error('EmailJS Error:', error);
            // Fallback to mailto if EmailJS fails
            openMailto(name, email, message);
        }

        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> <span>Send Message</span>';
    });

    function showStatus(message, type) {
        formStatus.textContent = message;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = 'block';
        
        // Hide after 5 seconds
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    }

    function openMailto(name, email, message) {
        const subject = encodeURIComponent('Portfolio Contact: Message from ' + name);
        const body = encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
        );
        const mailtoLink = `mailto:sahithyagandhe@gmail.com?subject=${subject}&body=${body}`;
        
        // Open mailto link
        window.location.href = mailtoLink;
        showStatus('Opening your email client...', 'success');
    }
}
