/**
 * PORTAFOLIO DE LIDERAZGO - INTERACTIVE JS LOGIC
 * Features: Persisted Theme Toggler, Dynamic Scroll Reveal, Accessible Lightbox Modal
 * Author: Santiago Naranjo
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. DYNAMIC THEME SWITCHER (DARK / LIGHT)
    // ==========================================
    const body = document.getElementById('portfolio-body');
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = document.getElementById('theme-icon');
    
    // Check for saved user preference in localStorage
    const savedTheme = localStorage.getItem('portfolio-theme');
    
    // Apply theme on load
    if (savedTheme === 'light') {
        body.classList.remove('dark-mode');
        body.classList.add('light-mode');
        themeIcon.className = 'fa-solid fa-moon';
    } else {
        // Default is dark mode
        body.classList.remove('light-mode');
        body.classList.add('dark-mode');
        themeIcon.className = 'fa-solid fa-sun';
    }
    
    // Toggle theme on button click
    themeBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            // Switch to light mode
            body.classList.remove('dark-mode');
            body.classList.add('light-mode');
            themeIcon.className = 'fa-solid fa-moon';
            localStorage.setItem('portfolio-theme', 'light');
        } else {
            // Switch to dark mode
            body.classList.remove('light-mode');
            body.classList.add('dark-mode');
            themeIcon.className = 'fa-solid fa-sun';
            localStorage.setItem('portfolio-theme', 'dark');
        }
    });

    // ==========================================
    // 2. INTERACTIVE LIGHTBOX MODAL (MANIFIESTO)
    // ==========================================
    const modal = document.getElementById('reflection-modal');
    const openModalBtn = document.getElementById('btn-open-modal');
    const imgTrigger = document.getElementById('reflexion-img-trigger');
    const imgWrapper = document.querySelector('.image-content-wrapper');
    const closeModalBtn = document.getElementById('modal-close-btn');
    
    // Function to open the modal
    const openModal = () => {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent main page scrolling
        closeModalBtn.focus();
    };
    
    // Function to close the modal
    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore main page scrolling
    };
    
    // Event listeners to trigger opening
    if (openModalBtn) openModalBtn.addEventListener('click', openModal);
    if (imgTrigger) imgTrigger.addEventListener('click', openModal);
    if (imgWrapper) imgWrapper.addEventListener('click', (e) => {
        // Only trigger if clicking the wrapper or direct child, not links inside it
        if (!e.target.closest('.btn-resource')) {
            openModal();
        }
    });
    
    // Event listeners to trigger closing
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    
    // Close modal when clicking outside the modal content container
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Accessible Keyboard Support (ESC to close, Tab locking)
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // ==========================================
    // 3. PERFORMANCE-FIRST SCROLL REVEAL
    // ==========================================
    const revealElements = document.querySelectorAll('.scroll-reveal');
    
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Once revealed, we don't need to observe it anymore
                    observer.unobserve(entry.target);
                }
            });
        }, {
            root: null, // Viewport
            threshold: 0.1, // Trigger when 10% of element is visible
            rootMargin: '0px 0px -40px 0px' // Trigger slightly before it enters full view
        });
        
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    } else {
        // Fallback for older browsers: show elements immediately
        revealElements.forEach(element => {
            element.classList.add('revealed');
        });
    }

    // Add brief active delay on links to allow micro-animations to complete
    const buttons = document.querySelectorAll('.btn-resource');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            // Native hover styling will run
        });
    });
});
