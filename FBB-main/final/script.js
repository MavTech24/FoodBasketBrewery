        // Set the launch date (YYYY, MM-1, DD, HH, MM, SS)
        // Note: Months are 0-indexed in JavaScript (0 = January, 11 = December)
    // Launch date: December 23, 2025 at 09:00 AM (months are 0-indexed)
    const launchDate = new Date(2025, 11, 23, 9, 0, 0);
        
        // Function to update the countdown (guard DOM elements)
        function updateCountdown() {
            const now = new Date().getTime();
            const distance = launchDate.getTime() - now;

            const daysEl = document.getElementById('days');
            const hoursEl = document.getElementById('hours');
            const minutesEl = document.getElementById('minutes');
            const secondsEl = document.getElementById('seconds');
            const messageEl = document.querySelector('.launch-message');

            // If the countdown is over
            if (distance < 0) {
                if (daysEl) daysEl.innerText = '00';
                if (hoursEl) hoursEl.innerText = '00';
                if (minutesEl) minutesEl.innerText = '00';
                if (secondsEl) secondsEl.innerText = '00';
                if (messageEl) messageEl.innerText = "We're Live! Welcome to Food Basket Brewery!";
                return;
            }

            // Calculate days, hours, minutes and seconds
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Update the countdown display (only if elements exist)
            if (daysEl) daysEl.innerText = days.toString().padStart(2, '0');
            if (hoursEl) hoursEl.innerText = hours.toString().padStart(2, '0');
            if (minutesEl) minutesEl.innerText = minutes.toString().padStart(2, '0');
            if (secondsEl) secondsEl.innerText = seconds.toString().padStart(2, '0');
        }
        
        // Show the popup (guard DOM elements)
        function showPopup() {
            const popup = document.getElementById('countdownPopup');
            if (!popup) return;
            popup.classList.add('active');

            // Update countdown immediately
            updateCountdown();

            // Update countdown every second
            setInterval(updateCountdown, 1000);
        }

        // Close the popup (guard DOM elements)
        function closePopup() {
            const popup = document.getElementById('countdownPopup');
            if (!popup) return;
            popup.classList.remove('active');
        }

        // Event listeners (guard)
        const closeBtn = document.getElementById('closePopup');
        if (closeBtn) closeBtn.addEventListener('click', closePopup);

        // Show popup when page loads (guard)
        window.addEventListener('load', function() {
            // Small delay to ensure everything is loaded
            setTimeout(() => {
                // only attempt to show if popup exists
                if (document.getElementById('countdownPopup')) showPopup();
            }, 500);
        });
     
     // Background slideshow functionality
        document.addEventListener('DOMContentLoaded', function() {
            const slides = document.querySelectorAll('.slide');
            const indicators = document.querySelectorAll('.indicator');
            let currentSlide = 0;
            const slideCount = slides.length;
            let slideInterval;

            // Function to show a specific slide
            function showSlide(index) {
                if (!slides || slides.length === 0) return;
                // Remove active class from all slides
                slides.forEach(slide => slide.classList.remove('active'));
                if (indicators && indicators.length > 0) indicators.forEach(indicator => indicator.classList.remove('active'));

                // Add active class to current slide and indicator (guard existence)
                if (slides[index]) slides[index].classList.add('active');
                if (indicators && indicators[index]) indicators[index].classList.add('active');

                currentSlide = index;
            }

            // Function to go to next slide
            function nextSlide() {
                let next = currentSlide + 1;
                if (next >= slideCount) next = 0;
                showSlide(next);
            }

            // Start automatic slideshow
            function startSlideshow() {
                slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
            }

            // Add click event listeners to indicators (if present)
            if (indicators && indicators.length > 0) {
                indicators.forEach(indicator => {
                    indicator.addEventListener('click', function() {
                        const index = parseInt(this.getAttribute('data-index')) || 0;
                        showSlide(index);
                        // Reset the interval when manually changing slide
                        clearInterval(slideInterval);
                        startSlideshow();
                    });
                });
            }

            // Initialize slideshow
            startSlideshow();

            // Create beer bubbles
            function createBubbles() {
                const bubblesContainer = document.getElementById('bubbles-container') || document.getElementById('bubbles');
                if (!bubblesContainer) return;
                const bubbleCount = 30;
                
                for (let i = 0; i < bubbleCount; i++) {
                    const bubble = document.createElement('div');
                    bubble.classList.add('bubble');
                    
                    // Random size between 5 and 30px
                    const size = Math.random() * 25 + 5;
                    bubble.style.width = `${size}px`;
                    bubble.style.height = `${size}px`;
                    
                    // Random horizontal position
                    bubble.style.left = `${Math.random() * 100}%`;
                    
                    // Random animation duration between 5 and 15 seconds
                    const duration = Math.random() * 10 + 5;
                    bubble.style.animationDuration = `${duration}s`;
                    
                    // Random animation delay
                    bubble.style.animationDelay = `${Math.random() * 5}s`;
                    
                    bubblesContainer.appendChild(bubble);
                }
            }

            // Create floating elements (hops and barley)
            function createFloatingElements() {
                const container = document.querySelector('.floating-elements');
                if (!container) return;
                const elementCount = 15;
                
                for (let i = 0; i < elementCount; i++) {
                    const element = document.createElement('div');
                    
                    // Randomly choose between hop and barley
                    if (Math.random() > 0.5) {
                        element.classList.add('hop');
                    } else {
                        element.classList.add('barley');
                    }
                    
                    // Random horizontal position
                    element.style.left = `${Math.random() * 100}%`;
                    
                    // Random animation duration between 15 and 30 seconds
                    const duration = Math.random() * 15 + 15;
                    element.style.animationDuration = `${duration}s`;
                    
                    // Random animation delay
                    element.style.animationDelay = `${Math.random() * 10}s`;
                    
                    container.appendChild(element);
                }
            }

            // Initialize animations
            createBubbles();
            createFloatingElements();
        });

                // News Carousel Functionality
        document.addEventListener('DOMContentLoaded', function() {
            const carousel = document.querySelector('.carousel');
            const items = document.querySelectorAll('.carousel-item');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            const indicators = document.querySelectorAll('.indicator');
            
            let currentIndex = 0;
            const totalItems = items.length;
            
            // Function to update carousel position
            function updateCarousel() {
                carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
                
                // Update indicators
                indicators.forEach((indicator, index) => {
                    if (index === currentIndex) {
                        indicator.classList.add('active');
                    } else {
                        indicator.classList.remove('active');
                    }
                });
            }
            
            // Next button event
            nextBtn.addEventListener('click', function() {
                currentIndex = (currentIndex + 1) % totalItems;
                updateCarousel();
            });
            
            // Previous button event
            prevBtn.addEventListener('click', function() {
                currentIndex = (currentIndex - 1 + totalItems) % totalItems;
                updateCarousel();
            });
            
            // Indicator click events
            indicators.forEach(indicator => {
                indicator.addEventListener('click', function() {
                    currentIndex = parseInt(this.getAttribute('data-index'));
                    updateCarousel();
                });
            });
            
            // Auto-advance carousel every 5 seconds
            setInterval(function() {
                currentIndex = (currentIndex + 1) % totalItems;
                updateCarousel();
            }, 5000);
        });


// Main site script - guarded to avoid runtime errors on pages missing certain elements

// Run DOM-related initializers after DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    // Nav and theme
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-item');
    const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark');
            if (body.classList.contains('dark')) {
                toggleBtn.textContent = '☀️';
                localStorage.setItem('theme', 'dark');
            } else {
                toggleBtn.textContent = '🌙';
                localStorage.setItem('theme', 'light');
            }
        });
    }

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    if (navItems && navItems.length) {
        navItems.forEach(item => {
            item.addEventListener('click', () => {
                document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
                const link = item.querySelector('.nav-link');
                if (link) link.classList.add('active');
                if (navLinks && navLinks.classList.contains('active') && hamburger) {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                }
            });
        });
    }

    // Footer bubbles (if container exists)
    function createBubbles() {
        const bubblesContainer = document.getElementById('bubbles');
        if (!bubblesContainer) return;
        const bubbleCount = 20;
        for (let i = 0; i < bubbleCount; i++) {
            const bubble = document.createElement('div');
            bubble.classList.add('bubble');
            const size = Math.random() * 30 + 10;
            const left = Math.random() * 100;
            const animationDelay = Math.random() * 15;
            const animationDuration = Math.random() * 10 + 15;
            bubble.style.width = `${size}px`;
            bubble.style.height = `${size}px`;
            bubble.style.left = `${left}%`;
            bubble.style.animationDelay = `${animationDelay}s`;
            bubble.style.animationDuration = `${animationDuration}s`;
            bubblesContainer.appendChild(bubble);
        }
    }

    createBubbles();

    // Newsletter
    const newsletterBtn = document.querySelector('.newsletter-btn');
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', () => {
            const emailInput = document.querySelector('.newsletter-input');
            if (emailInput && emailInput.value) {
                alert('Thank you for subscribing to our newsletter!');
                emailInput.value = '';
            } else {
                alert('Please enter your email address.');
            }
        });
    }

    // Set footer year if present
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Slider (if present)
    const slides = document.querySelectorAll('.slide');
    if (slides && slides.length > 0) {
        let currentIndex = 0;
        const slideInterval = 3000;
        setInterval(() => {
            if (!slides[currentIndex]) return;
            slides[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % slides.length;
            if (slides[currentIndex]) slides[currentIndex].classList.add('active');
        }, slideInterval);
    }

    // Scroll reveal (if ScrollReveal available)
    if (window.ScrollReveal) {
        try {
            ScrollReveal().reveal('.scroll-animate', {
                distance: '60px',
                duration: 1200,
                easing: 'ease-in-out',
                origin: 'bottom',
                interval: 200
            });
        } catch (e) {
            // ignore
        }
    }

    // Scroll-based animation for a main-section if present
    function checkScroll() {
        const mainSection = document.querySelector('.main-section');
        if (!mainSection) return;
        const sectionPosition = mainSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        if (sectionPosition < screenPosition) mainSection.classList.add('animate');
    }

    window.addEventListener('scroll', checkScroll);
    window.addEventListener('load', checkScroll);

    // Count-up stats when visible
    const counters = document.querySelectorAll('.stat-number');
    const speed = 40; // lower = faster

    function runCount(el, target) {
        let start = 0;
        // Avoid division by zero and ensure step at least 1
        const steps = Math.max(1, Math.floor(1000 / speed));
        const step = Math.max(1, Math.ceil(target / steps));
        const timer = setInterval(() => {
            start += step;
            if (start >= target) {
                el.textContent = target;
                clearInterval(timer);
            } else {
                el.textContent = start;
            }
        }, speed);
    }

    function parseTargetFromElement(el) {
        // Prefer explicit data-target attribute if present
        const attr = el.getAttribute('data-target');
        if (attr !== null && attr !== undefined && attr !== '') {
            const n = parseInt(attr.toString().replace(/[^0-9\-]/g, ''), 10);
            return isNaN(n) ? 0 : n;
        }
        // Fallback: parse visible text like "15+", "10,000", "2010"
        const txt = (el.textContent || '').trim();
        const n = parseInt(txt.replace(/[^0-9\-]/g, ''), 10);
        return isNaN(n) ? 0 : n;
    }

    if (counters && counters.length > 0) {
        if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const el = entry.target;
                        const target = parseTargetFromElement(el);
                        if (target > 0) runCount(el, target);
                        observer.unobserve(el);
                    }
                });
            }, { threshold: 0.5 });

            counters.forEach(c => obs.observe(c));

            // Immediate fallback: if a counter is already visible on load, trigger it now
            function isElementVisible(el, threshold = 0.5) {
                const rect = el.getBoundingClientRect();
                const elementHeight = rect.height || 1;
                const visiblePart = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
                return (visiblePart / elementHeight) >= threshold;
            }

            counters.forEach(c => {
                try {
                    if (isElementVisible(c, 0.5)) {
                        const t = parseTargetFromElement(c);
                        if (t > 0) {
                            runCount(c, t);
                            obs.unobserve(c);
                        }
                    }
                } catch (e) {
                    // ignore layout errors
                }
            });
        } else {
            // fallback: run immediately
            counters.forEach(c => {
                const t = parseTargetFromElement(c);
                if (t > 0) runCount(c, t);
            });
        }
    }

});

    // Centralized handler for news buttons (delegated)
    document.addEventListener('click', function (e) {
        const target = e.target;
        // If the clicked element is inside an element with class 'news-btn', or is the button itself
        if (target.closest && target.closest('.news-btn')) {
            e.preventDefault();
            alert('This feature will come soon!');
        }
    });
