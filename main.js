document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar Effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Logic
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenuBtn.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            navbar.classList.toggle('menu-open');
            // Prevent body scroll when menu is open
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                mobileMenu.classList.remove('active');
                navbar.classList.remove('menu-open');
                document.body.style.overflow = '';
            });
        });
    }

    // 2. FAQ Accordion Logic
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        
        header.addEventListener('click', () => {
            // Close other items
            accordionItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // 3. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for fixed navbar
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Simple Scroll Animation Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply initial styles and observe elements
    const animateElements = document.querySelectorAll('.card, .service-card, .section-header');
    
    animateElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // 5. Timeline Filling Pipeline Animation
    const timeline = document.querySelector('.timeline');
    const timelineProgress = document.querySelector('.timeline-progress');
    const timelineSteps = document.querySelectorAll('.timeline-step');

    if (timeline && timelineProgress) {
        window.addEventListener('scroll', () => {
            const timelineRect = timeline.getBoundingClientRect();
            const viewportHeight = window.innerHeight;
            
            // Start filling when the top of the timeline reaches the middle of the screen
            const startOffset = viewportHeight / 2;
            let scrollPercentage = 0;

            if (timelineRect.top <= startOffset) {
                const totalScroll = timelineRect.height;
                const currentScroll = startOffset - timelineRect.top;
                
                scrollPercentage = (currentScroll / totalScroll) * 100;
                scrollPercentage = Math.max(0, Math.min(100, scrollPercentage));
            }
            
            timelineProgress.style.height = `${scrollPercentage}%`;

            // Activate steps when they reach the middle of the screen
            timelineSteps.forEach(step => {
                const stepRect = step.getBoundingClientRect();
                if (stepRect.top <= startOffset + 30) {
                    step.classList.add('active');
                } else {
                    step.classList.remove('active');
                }
            });
        });
        
        // Trigger once on load in case the user loads half-way down the page
        window.dispatchEvent(new Event('scroll'));
    }

    // 6. Testimonial 3D Carousel
    const cards = document.querySelectorAll('.carousel-card');
    const dots = document.querySelectorAll('.dot');
    
    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            if(card.classList.contains('center-card')) return;
            
            const currentCenter = document.querySelector('.center-card');
            const currentLeft = document.querySelector('.left-card');
            const currentRight = document.querySelector('.right-card');
            
            cards.forEach(c => c.classList.remove('center-card', 'left-card', 'right-card', 'active'));
            
            if(card === currentLeft) {
                currentLeft.classList.add('center-card', 'active');
                currentCenter.classList.add('right-card');
                currentRight.classList.add('left-card');
            } else if(card === currentRight) {
                currentRight.classList.add('center-card', 'active');
                currentCenter.classList.add('left-card');
                currentLeft.classList.add('right-card');
            }
            
            dots.forEach(d => d.classList.remove('active'));
            const newCenterIndex = Array.from(cards).indexOf(card);
            dots[newCenterIndex].classList.add('active');
        });
    });

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            cards[idx].click();
        });
    });

    const playBtns = document.querySelectorAll('.play-btn');
    playBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent card shift
            const video = btn.previousElementSibling;
            if(video.paused) {
                // Pause all other videos first
                document.querySelectorAll('video').forEach(v => {
                    v.pause();
                    v.nextElementSibling.style.opacity = '1';
                });
                
                video.play();
                btn.style.opacity = '0';
            } else {
                video.pause();
                btn.style.opacity = '1';
            }
        });
    });
});
