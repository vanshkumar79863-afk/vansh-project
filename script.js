// ===== POPUP MANAGEMENT =====
function openPopup() {
    const popup = document.getElementById('leadPopup');
    popup.classList.add('active');
}

function closePopup() {
    const popup = document.getElementById('leadPopup');
    popup.classList.remove('active');
}

// Close popup when clicking outside
window.addEventListener('click', (e) => {
    const popup = document.getElementById('leadPopup');
    if (e.target === popup) {
        closePopup();
    }
});

// ===== FORM HANDLING =====
function handleLeadSubmit(e) {
    e.preventDefault();
    const form = e.target;
    
    // Collect form data
    const formData = {
        name: form.querySelector('input[type="text"]').value,
        email: form.querySelector('input[type="email"]').value,
        phone: form.querySelector('input[type="tel"]').value,
        goal: form.querySelector('select').value,
        timestamp: new Date().toISOString()
    };
    
    // Save to localStorage
    const leads = JSON.parse(localStorage.getItem('leads')) || [];
    leads.push(formData);
    localStorage.setItem('leads', JSON.stringify(leads));
    
    // Show success message
    showNotification('Thank you! We\'ll be in touch soon.');
    form.reset();
    closePopup();
}

function handleContactSubmit(e) {
    e.preventDefault();
    const form = e.target;
    
    // Collect form data
    const formData = {
        name: form.querySelector('#name').value,
        email: form.querySelector('#email').value,
        phone: form.querySelector('#phone').value,
        subject: form.querySelector('#subject').value,
        message: form.querySelector('#message').value,
        newsletter: form.querySelector('#newsletter').checked,
        timestamp: new Date().toISOString()
    };
    
    // Save to localStorage
    const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    contacts.push(formData);
    localStorage.setItem('contacts', JSON.stringify(contacts));
    
    // Show success message
    showNotification('Your message has been sent! We\'ll respond within 2 hours.');
    form.reset();
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(99, 102, 241, 0.3);
        z-index: 3000;
        animation: slideInUp 0.3s ease-out;
    `;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== DARK MODE TOGGLE =====
function toggleDarkMode() {
    const body = document.body;
    body.classList.toggle('dark-mode');
    
    // Save preference
    const isDarkMode = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    
    // Update icon
    updateDarkModeIcon();
}

// Load dark mode preference on page load
window.addEventListener('load', () => {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        updateDarkModeIcon();
    }
});

function updateDarkModeIcon() {
    const darkModeBtn = document.querySelector('.mode-icon');
    const isDarkMode = document.body.classList.contains('dark-mode');
    if (darkModeBtn) {
        darkModeBtn.textContent = isDarkMode ? '☀️' : '🌙';
    }
}

// ===== MOBILE MENU =====
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Close menu when a link is clicked
document.addEventListener('click', (e) => {
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
        navLinks.classList.remove('active');
    }
});

// ===== TESTIMONIALS SLIDER =====
let currentTestimonial = 0;

function nextTestimonial() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    scrollToTestimonial();
}

function prevTestimonial() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    scrollToTestimonial();
}

function scrollToTestimonial() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    if (testimonials.length > 0) {
        testimonials[currentTestimonial].scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        });
    }
}

// ===== FAQ ACCORDION =====
function toggleFAQ(button) {
    const faqItem = button.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    
    // Close other items
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            const otherBtn = item.querySelector('.faq-question');
            const otherAnswer = item.querySelector('.faq-answer');
            otherBtn.classList.remove('active');
            otherAnswer.classList.remove('active');
        }
    });
    
    // Toggle current item
    button.classList.toggle('active');
    answer.classList.toggle('active');
}

// ===== RESOURCE/BLOG FILTERING =====
function filterResources() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const blogCards = document.querySelectorAll('.blog-card');
    
    blogCards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        if (title.includes(searchInput) || description.includes(searchInput)) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.3s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterByCategory(category) {
    const blogCards = document.querySelectorAll('.blog-card');
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter cards
    blogCards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.3s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
}

// ===== COURSES FILTERING =====
function filterCourses(category) {
    const courses = document.querySelectorAll('.course-full-card');
    const filterBtns = document.querySelectorAll('.courses-filter .filter-btn');
    
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Filter courses
    courses.forEach(course => {
        if (category === 'all' || course.dataset.category === category) {
            course.style.display = 'block';
            course.style.animation = 'fadeIn 0.3s ease-out';
        } else {
            course.style.display = 'none';
        }
    });
}

// ===== COURSE ENROLLMENT =====
function enrollCourse(courseName) {
    const enrollments = JSON.parse(localStorage.getItem('enrollments')) || [];
    
    const enrollment = {
        course: courseName,
        enrolledDate: new Date().toISOString(),
        progress: 0
    };
    
    enrollments.push(enrollment);
    localStorage.setItem('enrollments', JSON.stringify(enrollments));
    
    showNotification(`Successfully enrolled in ${courseName}!`);
    
    // Redirect to dashboard after 1 second
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1000);
}

// ===== SCROLL TO SECTION =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ===== WHATSAPP INTEGRATION =====
function openWhatsApp() {
    const phoneNumber = '919876543210'; // Replace with your number
    const message = 'Hi VersaCoach, I\'d like to know more about your coaching programs.';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
}

// ===== CHAT FUNCTION =====
function openChat() {
    showNotification('Chat feature will be implemented with backend');
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease-out';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements on page load
window.addEventListener('load', () => {
    document.querySelectorAll('.feature-card, .course-card, .testimonial-card, .blog-card, .team-member').forEach(el => {
        observer.observe(el);
    });
});

// ===== SMOOTH SCROLLING =====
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
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.15)';
        navbar.style.boxShadow = '0 8px 32px rgba(99, 102, 241, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.1)';
        navbar.style.boxShadow = 'none';
    }
});

// ===== GOOGLE ANALYTICS EVENTS =====
function trackEvent(eventName, eventData) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    }
}

// Track page views
document.addEventListener('DOMContentLoaded', () => {
    const pageName = document.title;
    trackEvent('page_view', {
        page_title: pageName
    });
});

// Track form submissions
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', () => {
        trackEvent('form_submit', {
            form_name: form.id || 'unknown'
        });
    });
});

// Track button clicks
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', () => {
        trackEvent('button_click', {
            button_text: btn.textContent
        });
    });
});

// ===== PERFORMANCE MONITORING =====
if ('PerformanceObserver' in window) {
    try {
        const observer = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
                if (entry.duration > 3000) {
                    console.warn('Slow interaction detected:', entry);
                }
            }
        });
        observer.observe({ entryTypes: ['longtask'] });
    } catch (e) {
        console.log('PerformanceObserver not supported');
    }
}

// ===== LOAD ENROLLMENTS IN DASHBOARD =====
function loadDashboardData() {
    const enrollments = JSON.parse(localStorage.getItem('enrollments')) || [];
    
    if (enrollments.length > 0) {
        console.log('User enrollments:', enrollments);
        // This data can be used to display active courses in dashboard
    }
}

window.addEventListener('load', loadDashboardData);

// ===== LAZY LOADING IMAGES =====
if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => imageObserver.observe(img));
}

// ===== ERROR HANDLING =====
window.addEventListener('error', (event) => {
    console.error('Global error:', event.error);
    // Send error to backend for monitoring
});

window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});

// ===== INITIALIZE ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', () => {
    console.log('VersaCoach website loaded successfully');
    
    // Initialize any other features
    initializeFeatures();
});

function initializeFeatures() {
    // Initialize tooltips
    document.querySelectorAll('[title]').forEach(el => {
        el.addEventListener('mouseenter', function() {
            // Tooltip functionality can be added here
        });
    });
    
    // Initialize animations
    document.querySelectorAll('[data-animate]').forEach(el => {
        el.style.animation = `${el.dataset.animate} 0.6s ease-out`;
    });
}

// ===== SERVICE WORKER REGISTRATION =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(() => {
            console.log('Service Worker not available');
        });
    });
}

// ===== ACCESSIBILITY IMPROVEMENTS =====
document.addEventListener('keydown', (e) => {
    // Close popup with Escape key
    if (e.key === 'Escape') {
        closePopup();
    }
    
    // Add keyboard navigation for buttons
    if (e.key === 'Enter' && e.target.classList.contains('btn')) {
        e.target.click();
    }
});

// Set focus trap for popup
function setFocusTrap(element) {
    const focusableElements = element.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstElement) {
                    lastElement.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastElement) {
                    firstElement.focus();
                    e.preventDefault();
                }
            }
        }
    });
}

// ===== ANALYTICS CUSTOM EVENTS =====
function trackCourseEnrollment(courseName) {
    trackEvent('course_enrollment', {
        course_name: courseName,
        timestamp: new Date().toISOString()
    });
}

function trackCoachingSession(coachName) {
    trackEvent('coaching_session', {
        coach_name: coachName,
        timestamp: new Date().toISOString()
    });
}

// Export functions for global use
window.VersaCoach = {
    openPopup,
    closePopup,
    toggleDarkMode,
    toggleMenu,
    nextTestimonial,
    prevTestimonial,
    toggleFAQ,
    filterResources,
    filterByCategory,
    filterCourses,
    enrollCourse,
    scrollToSection,
    openWhatsApp,
    openChat,
    trackEvent,
    trackCourseEnrollment,
    trackCoachingSession
};

console.log('VersaCoach v1.0.0 - Ready to transform lives! 🚀');
