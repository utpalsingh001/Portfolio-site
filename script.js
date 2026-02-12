'use strict';

//===================================
// THEME TOGGLE - LIGHT / DARK MODE
//===================================
const themeToggle = document.getElementById('theme-toggle');

function setTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.remove('light-mode');
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-mode');
        document.body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
    }
}

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    setTheme('dark');
} else {
    setTheme('light');
}

// Theme toggle click event
if (themeToggle) {
    themeToggle.addEventListener('click', function() {
        if (document.body.classList.contains('dark-mode')) {
            setTheme('light');
        } else {
            setTheme('dark');
        }
        
        // Add rotation animation
        this.style.transform = 'rotate(180deg)';
        setTimeout(() => {
            this.style.transform = 'rotate(0)';
        }, 300);
    });
}

//===================================
// SIDEBAR TOGGLE
//===================================
const sidebar = document.querySelector('[data-sidebar]');
const sidebarBtn = document.querySelector('[data-sidebar-btn]');

if (sidebarBtn && sidebar) {
    sidebarBtn.addEventListener('click', function() {
        sidebar.classList.toggle('active');
    });
}

//===================================
// PAGE NAVIGATION
//===================================
const navigationLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

function switchPage(pageName) {
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    const activePage = document.querySelector(`[data-page="${pageName}"]`);
    if (activePage) {
        activePage.classList.add('active');
    }
    
    navigationLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-nav-link') === pageName) {
            link.classList.add('active');
        }
    });
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

if (navigationLinks.length > 0) {
    navigationLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageName = this.getAttribute('data-nav-link');
            if (pageName) {
                switchPage(pageName);
            }
        });
    });
}

//===================================
// CONTACT FORM HANDLING
//===================================
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Simulate form submission
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            alert('✅ Message sent successfully! I will get back to you within 24 hours.');
            this.reset();
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

//===================================
// PROJECT LINK HANDLING
//===================================
const projectLinks = document.querySelectorAll('.project-link');
projectLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.getAttribute('href') === '#') {
            e.preventDefault();
            alert('🔗 Project repository will be available soon. Check back later!');
        }
    });
});

//===================================
// AOS INITIALIZATION
//===================================
if (typeof AOS !== 'undefined') {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        mirror: false,
        offset: 50
    });
}

//===================================
// INITIALIZATION
//===================================
document.addEventListener('DOMContentLoaded', function() {
    // Set default page
    let activePageFound = false;
    
    pages.forEach(page => {
        if (page.classList.contains('active')) {
            activePageFound = true;
        }
    });
    
    if (!activePageFound && pages.length > 0) {
        const aboutPage = document.querySelector('[data-page="about"]');
        if (aboutPage) {
            aboutPage.classList.add('active');
        }
        
        navigationLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-nav-link') === 'about') {
                link.classList.add('active');
            }
        });
    }
    
    console.log('✅ Professional Portfolio loaded!');
});

//===================================
// MOBILE SIDEBAR CLOSE
//===================================
if (navigationLinks.length > 0 && sidebar) {
    navigationLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth < 1024) {
                sidebar.classList.remove('active');
            }
        });
    });
}

window.addEventListener('resize', function() {
    if (window.innerWidth >= 1024 && sidebar) {
        sidebar.classList.remove('active');
    }
});
