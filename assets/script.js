// KREAHUB - Interactive JavaScript Functionality

// Enhanced Mobile menu functionality
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuClose = document.getElementById('mobile-menu-close');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scroll-progress');
const sectionDots = document.querySelectorAll('.section-dot');

// Enhanced mobile menu with hamburger animation
mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    mobileMenuBtn.classList.toggle('active');
    // Don't prevent body scroll for dropdown style menu
});

// Close button functionality
mobileMenuClose.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    mobileMenuBtn.classList.remove('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileMenu.classList.remove('open');
        mobileMenuBtn.classList.remove('active');
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Close mobile menu
        mobileMenu.classList.remove('open');
        mobileMenuBtn.classList.remove('active');

        // Immediately update active state
        const targetSection = link.getAttribute('data-section');
        if (targetSection) {
            // Remove active class from all nav links
            navLinks.forEach(navLink => {
                navLink.classList.remove('active');
            });

            // Add active class to clicked link
            link.classList.add('active');

            // Update section dots
            const sections = ['home', 'services', 'about', 'portfolio', 'contact'];
            const sectionIndex = sections.indexOf(targetSection);
            if (sectionIndex !== -1) {
                sectionDots.forEach((dot, dotIndex) => {
                    dot.classList.remove('active');
                    if (dotIndex === sectionIndex) {
                        dot.classList.add('active');
                    }
                });
            }
        }
    });
});

// Close mobile menu on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        mobileMenu.classList.remove('open');
        mobileMenuBtn.classList.remove('active');
    }
});

// Enhanced navigation with active section highlighting
function updateActiveNavigation() {
    const sections = ['home', 'services', 'about', 'portfolio', 'contact'];
    const scrollPosition = window.scrollY + 100;

    sections.forEach((sectionId, index) => {
        const section = document.getElementById(sectionId);
        if (section) {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionBottom = sectionTop + sectionHeight;

            // Check if current scroll position is within this section
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                // Update nav links
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });

                // Update section dots
                sectionDots.forEach((dot, dotIndex) => {
                    dot.classList.remove('active');
                    if (dotIndex === index) {
                        dot.classList.add('active');
                    }
                });
            }
        }
    });
}

// Scroll progress bar
function updateScrollProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    scrollProgress.style.width = scrollPercent + '%';
}

// Enhanced navbar background change on scroll
function updateNavbarStyle() {
    if (window.scrollY > 100) {
        navbar.classList.add('navbar-interactive');
    } else {
        navbar.classList.remove('navbar-interactive');
    }
}

// Combined scroll handler for performance
function handleScroll() {
    updateActiveNavigation();
    updateScrollProgress();
    updateNavbarStyle();
}

// Throttle scroll events for better performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (!scrollTimeout) {
        scrollTimeout = setTimeout(() => {
            handleScroll();
            scrollTimeout = null;
        }, 10);
    }
});

// Section dot navigation
sectionDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        const sections = ['home', 'services', 'about', 'portfolio', 'contact'];
        const targetSection = document.getElementById(sections[index]);
        if (targetSection) {
            // Immediately update active states
            sectionDots.forEach((d, i) => {
                d.classList.remove('active');
                if (i === index) {
                    d.classList.add('active');
                }
            });

            // Update nav links
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === sections[index]) {
                    link.classList.add('active');
                }
            });

            // Then scroll to section
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Enhanced nav link interactions with magnetic effect
navLinks.forEach(link => {
    link.addEventListener('mouseenter', (e) => {
        const rect = link.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        link.style.transform = `perspective(1000px) rotateX(${(y - rect.height / 2) / 5}deg) rotateY(${(x - rect.width / 2) / -5}deg)`;
    });

    link.addEventListener('mouseleave', () => {
        link.style.transform = '';
    });

    // Add ripple effect on click
    link.addEventListener('click', (e) => {
        const rect = link.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(245, 93, 17, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;

        link.style.position = 'relative';
        link.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    handleScroll();

    // Add ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-section').forEach(el => {
    observer.observe(el);
});

// Counter animation
const counters = document.querySelectorAll('.counter');
const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-target'));
            const increment = target / 50;
            let current = 0;

            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.floor(current);
                    setTimeout(updateCounter, 30);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
            countObserver.unobserve(counter);
        }
    });
}, observerOptions);

counters.forEach(counter => {
    countObserver.observe(counter);
});

// Enhanced smooth scrolling for navigation links (integrated with new system)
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

// Form submission
const form = document.querySelector('form');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        // Add form submission logic here
        alert('Thank you for your message! We will get back to you soon.');
    });
}

// Add floating animation to background elements
document.addEventListener('DOMContentLoaded', () => {
    const floatingElements = document.querySelectorAll('.animate-float');
    floatingElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.5}s`;
    });

    // Mouse tracking for interactive effects (without cursor follower)
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Add interaction effects to elements (without cursor follower)
    const interactiveElements = document.querySelectorAll('button, .cursor-pointer, a, .project-card, .service-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            // Add visual feedback without cursor follower
            el.style.transform = 'scale(1.02)';
            el.style.transition = 'transform 0.2s ease';
        });

        el.addEventListener('mouseleave', () => {
            // Reset visual feedback
            el.style.transform = 'scale(1)';
        });
    });

    // Live counter animation
    const liveCounters = document.querySelectorAll('.live-counter');
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                let current = 0;
                const increment = target / 100;

                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        counter.textContent = Math.floor(current);
                        setTimeout(updateCounter, 30);
                    } else {
                        counter.textContent = target;
                    }
                };

                updateCounter();
                heroObserver.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    liveCounters.forEach(counter => {
        heroObserver.observe(counter);
    });

    // Enhanced button interactions
    const getStartedBtn = document.getElementById('get-started-btn');
    const learnMoreBtn = document.getElementById('learn-more-btn');

    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', () => {
            // Add ripple effect
            const ripple = document.createElement('div');
            ripple.className = 'absolute inset-0 bg-white/20 rounded-full animate-ping';
            getStartedBtn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 1000);

            // Scroll to contact section
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', () => {
            // Scroll to services section
            const servicesSection = document.getElementById('services');
            if (servicesSection) {
                servicesSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Interactive background particles on mouse move
    const heroSection = document.getElementById('home');
    if (heroSection) {
        heroSection.addEventListener('mousemove', (e) => {
            const rect = heroSection.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;

            const particles = heroSection.querySelectorAll('.animate-particle');
            particles.forEach((particle, index) => {
                const speed = (index + 1) * 0.5;
                particle.style.transform = `translate(${x * speed}px, ${y * speed}px) rotate(${x + y}deg)`;
            });
        });
    }

    // Typing effect enhancement
    const typingText = document.querySelector('.typing-text');
    if (typingText) {
        const text = typingText.textContent;
        typingText.textContent = '';
        typingText.style.borderRight = '2px solid #f55d11';

        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                typingText.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => {
                    typingText.style.borderRight = 'none';
                }, 1000);
            }
        };

        // Start typing after a delay
        setTimeout(typeWriter, 1500);
    }

    // About section typewriter effect
    const aboutTypewriter = document.querySelector('.typewriter-about');
    if (aboutTypewriter) {
        const aboutObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const text = entry.target.textContent;
                    entry.target.textContent = '';
                    entry.target.style.opacity = '1';

                    let i = 0;
                    const typeWriterAbout = () => {
                        if (i < text.length) {
                            entry.target.textContent += text.charAt(i);
                            i++;
                            setTimeout(typeWriterAbout, 20);
                        }
                    };

                    setTimeout(typeWriterAbout, 500);
                    aboutObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        aboutObserver.observe(aboutTypewriter);
    }

    // Skills bars animation
    const skillBars = document.querySelectorAll('.skill-bar');
    console.log('Found skill bars:', skillBars.length, skillBars);

    if (skillBars.length === 0) {
        console.error('No skill bars found! Check CSS selectors.');
    }

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                console.log('Skill bar intersecting, target width:', width);

                // Simple direct animation
                bar.style.transition = 'width 2s ease-out';
                bar.style.width = width;
                console.log('Animation started, setting width to:', width);

                skillObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => {
        console.log('Observing skill bar:', bar);
        skillObserver.observe(bar);
    });

    // Progress bars animation for stats
    const progressBars = document.querySelectorAll('.progress-bar');
    const progressObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.transition = 'width 1.5s ease-out';
                    bar.style.width = width;
                }, 500);
                progressObserver.unobserve(bar);
            }
        });
    }, { threshold: 0.5 });

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });

    // Interactive stat cards hover effects
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add ripple effect
            const ripple = document.createElement('div');
            ripple.className = 'absolute inset-0 bg-primary/10 rounded-2xl animate-ping pointer-events-none';
            card.appendChild(ripple);
            setTimeout(() => ripple.remove(), 1000);
        });

        card.addEventListener('click', () => {
            // Add click animation
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
            }, 150);
        });
    });

    // Timeline items interaction
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Add expanding circle effect
            const circle = document.createElement('div');
            circle.className = 'absolute inset-0 bg-primary/20 rounded-lg animate-ping pointer-events-none';
            item.appendChild(circle);
            setTimeout(() => circle.remove(), 600);
        });
    });

    // Portfolio cards enhanced interactions
    const allPortfolioCards = document.querySelectorAll('.project-card');

    allPortfolioCards.forEach((card, index) => {
        const particles = card.querySelectorAll('[class*="particle-"]');
        const progressBar = card.querySelector('.project-progress');

        // Particle animation on hover
        card.addEventListener('mouseenter', () => {
            particles.forEach((particle, i) => {
                particle.style.animation = `float 2s ease-in-out infinite`;
                particle.style.animationDelay = `${i * 0.2}s`;
            });

            // Animate progress bar
            if (progressBar) {
                const width = progressBar.getAttribute('data-width');
                progressBar.style.width = '0%';
                setTimeout(() => {
                    progressBar.style.transition = 'width 1s ease-out';
                    progressBar.style.width = width;
                }, 200);
            }
        });

        card.addEventListener('mouseleave', () => {
            particles.forEach(particle => {
                particle.style.animation = '';
            });

            if (progressBar) {
                progressBar.style.width = '0%';
            }
        });

        // Card click ripple effect
        card.addEventListener('click', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('div');
            ripple.style.position = 'absolute';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.width = '0px';
            ripple.style.height = '0px';
            ripple.style.background = 'rgba(245, 93, 17, 0.3)';
            ripple.style.borderRadius = '50%';
            ripple.style.transform = 'translate(-50%, -50%)';
            ripple.style.animation = 'ripple 0.6s linear';
            ripple.style.pointerEvents = 'none';

            card.appendChild(ripple);
            setTimeout(() => ripple.remove(), 600);
        });

        // Action buttons interactions
        const actionButtons = card.querySelectorAll('button');
        actionButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();

                // Button specific animations
                if (button.querySelector('.fa-heart')) {
                    button.style.animation = 'heartBeat 0.5s ease';
                    setTimeout(() => button.style.animation = '', 500);
                }

                if (button.querySelector('.fa-external-link-alt')) {
                    button.style.animation = 'pulse 0.5s ease';
                    setTimeout(() => button.style.animation = '', 500);
                }

                if (button.querySelector('.fa-code')) {
                    button.style.animation = 'shake 0.5s ease';
                    setTimeout(() => button.style.animation = '', 500);
                }
            });
        });
    });

    // Sticky Portfolio Slides Navigation
    const portfolioSlidesContainer = document.getElementById('portfolio-slides');
    const navDots = document.querySelectorAll('.nav-dot');
    const portfolioSlides = document.querySelectorAll('.portfolio-slide');
    let currentSlide = 0;

    // Navigation dots functionality
    navDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            scrollToSlide(index);
        });
    });

    function scrollToSlide(slideIndex) {
        currentSlide = slideIndex;
        const targetSlide = portfolioSlides[slideIndex];
        if (targetSlide && portfolioSlidesContainer) {
            targetSlide.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        updateNavDots();
    }

    function updateNavDots() {
        navDots.forEach((dot, index) => {
            if (index === currentSlide) {
                dot.classList.remove('bg-gray-600');
                dot.classList.add('bg-primary');
            } else {
                dot.classList.remove('bg-primary');
                dot.classList.add('bg-gray-600');
            }
        });
    }

    // Scroll spy for portfolio slides
    const portfolioSlideObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const slideIndex = parseInt(entry.target.getAttribute('data-slide'));
                currentSlide = slideIndex;
                updateNavDots();

                // Add slide-in animation to content
                const slideContent = entry.target.querySelector('.project-details, .text-center');
                if (slideContent) {
                    slideContent.style.animation = 'fadeInUp 0.8s ease-out forwards';
                }
            }
        });
    }, {
        threshold: 0.6,
        rootMargin: '-50px'
    });

    portfolioSlides.forEach(slide => {
        portfolioSlideObserver.observe(slide);
    });

    // Enhanced portfolio slide interactions
    portfolioSlides.forEach((slide, index) => {
        const projectPreview = slide.querySelector('.project-preview');
        const techTags = slide.querySelectorAll('[class*="bg-"][class*="/20"]');

        // Preview hover effects
        if (projectPreview) {
            projectPreview.addEventListener('mouseenter', () => {
                projectPreview.style.transform = 'scale(1.05) rotateY(5deg)';
                projectPreview.style.boxShadow = '0 25px 50px rgba(245, 93, 17, 0.4)';
            });

            projectPreview.addEventListener('mouseleave', () => {
                projectPreview.style.transform = '';
                projectPreview.style.boxShadow = '';
            });
        }

        // Tech tag interactions
        techTags.forEach(tag => {
            tag.addEventListener('click', () => {
                tag.style.animation = 'pulse 0.5s ease';
                setTimeout(() => {
                    tag.style.animation = '';
                }, 500);
            });
        });
    });

    // Keyboard navigation for portfolio
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' && currentSlide < portfolioSlides.length - 1) {
            scrollToSlide(currentSlide + 1);
        } else if (e.key === 'ArrowUp' && currentSlide > 0) {
            scrollToSlide(currentSlide - 1);
        }
    });

    // Touch/swipe support for mobile
    let touchStartY = 0;
    let touchEndY = 0;

    if (portfolioSlidesContainer) {
        portfolioSlidesContainer.addEventListener('touchstart', (e) => {
            touchStartY = e.touches[0].clientY;
        });

        portfolioSlidesContainer.addEventListener('touchend', (e) => {
            touchEndY = e.changedTouches[0].clientY;
            handleSwipe();
        });
    }

    function handleSwipe() {
        const swipeThreshold = 50;
        const swipeDistance = touchStartY - touchEndY;

        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance > 0 && currentSlide < portfolioSlides.length - 1) {
                // Swipe up - next slide
                scrollToSlide(currentSlide + 1);
            } else if (swipeDistance < 0 && currentSlide > 0) {
                // Swipe down - previous slide
                scrollToSlide(currentSlide - 1);
            }
        }
    }

    // Smooth wheel scrolling for portfolio
    let wheelTimeout;
    if (portfolioSlidesContainer) {
        portfolioSlidesContainer.addEventListener('wheel', (e) => {
            // Check if we're at the boundaries
            const isAtTop = currentSlide === 0;
            const isAtBottom = currentSlide === portfolioSlides.length - 1;

            // If at top and scrolling up, or at bottom and scrolling down, allow normal scrolling
            if ((isAtTop && e.deltaY < 0) || (isAtBottom && e.deltaY > 0)) {
                // Don't prevent default - allow normal page scrolling
                return;
            }

            // Otherwise, handle portfolio scrolling
            e.preventDefault();

            // Clear existing timeout
            clearTimeout(wheelTimeout);

            // Add small delay to prevent rapid scrolling
            wheelTimeout = setTimeout(() => {
                if (e.deltaY > 0 && currentSlide < portfolioSlides.length - 1) {
                    // Scroll down - next slide
                    scrollToSlide(currentSlide + 1);
                } else if (e.deltaY < 0 && currentSlide > 0) {
                    // Scroll up - previous slide
                    scrollToSlide(currentSlide - 1);
                }
            }, 100); // 100ms delay for smoother experience
        }, { passive: false });
    }

    // Interactive Contact Cards
    const contactCards = document.querySelectorAll('.contact-card');
    const ctaButtons = document.querySelectorAll('.cta-primary, .cta-secondary');
    const socialLinks = document.querySelectorAll('.social-link');

    // Interactive Contact Pointers
    const phonePointer = document.querySelector('.phone-pointer');
    const emailPointer = document.querySelector('.email-pointer');
    const phoneLine = document.querySelector('.phone-line');
    const emailLine = document.querySelector('.email-line');
    const phoneCard = document.querySelector('.contact-card:nth-child(1)'); // Phone card
    const emailCard = document.querySelector('.contact-card:nth-child(2)'); // Email card

    // Show connection lines on hover
    if (phonePointer && phoneLine && phoneCard) {
        phonePointer.addEventListener('mouseenter', () => {
            phoneLine.style.opacity = '1';
            phoneCard.style.transform = 'scale(1.1)';
            phoneCard.style.borderColor = '#f55d11';
            phoneCard.style.boxShadow = '0 0 30px rgba(245, 93, 17, 0.4)';
        });

        phonePointer.addEventListener('mouseleave', () => {
            phoneLine.style.opacity = '0';
            phoneCard.style.transform = '';
            phoneCard.style.borderColor = '';
            phoneCard.style.boxShadow = '';
        });

        phonePointer.addEventListener('click', () => {
            // Scroll to phone card with highlight effect
            phoneCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            phoneCard.style.animation = 'pulse 1s ease-out 3';
            setTimeout(() => {
                phoneCard.style.animation = '';
            }, 3000);
        });
    }

    if (emailPointer && emailLine && emailCard) {
        emailPointer.addEventListener('mouseenter', () => {
            emailLine.style.opacity = '1';
            emailCard.style.transform = 'scale(1.1)';
            emailCard.style.borderColor = '#f55d11';
            emailCard.style.boxShadow = '0 0 30px rgba(245, 93, 17, 0.4)';
        });

        emailPointer.addEventListener('mouseleave', () => {
            emailLine.style.opacity = '0';
            emailCard.style.transform = '';
            emailCard.style.borderColor = '';
            emailCard.style.boxShadow = '';
        });

        emailPointer.addEventListener('click', () => {
            // Scroll to email card with highlight effect
            emailCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            emailCard.style.animation = 'pulse 1s ease-out 3';
            setTimeout(() => {
                emailCard.style.animation = '';
            }, 3000);
        });
    }

    // Auto-highlight effect every few seconds
    setInterval(() => {
        // Alternate between phone and email highlighting
        const isPhone = Math.random() > 0.5;
        const targetPointer = isPhone ? phonePointer : emailPointer;
        const targetCard = isPhone ? phoneCard : emailCard;
        const targetLine = isPhone ? phoneLine : emailLine;

        if (targetPointer && targetCard && targetLine) {
            // Create subtle pulse effect
            targetPointer.style.animation = 'pulse 0.8s ease-out';
            targetLine.style.opacity = '0.3';
            targetCard.style.borderColor = 'rgba(245, 93, 17, 0.3)';

            setTimeout(() => {
                targetPointer.style.animation = '';
                targetLine.style.opacity = '0';
                targetCard.style.borderColor = '';
            }, 1500);
        }
    }, 8000); // Every 8 seconds

    // Contact card interactions
    contactCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.className = 'absolute inset-0 bg-primary/20 rounded-2xl animate-ping pointer-events-none';
            card.appendChild(ripple);
            setTimeout(() => ripple.remove(), 1000);

            // Add bounce animation to icon
            const icon = card.querySelector('.fas');
            if (icon) {
                icon.style.animation = 'bounce 0.6s ease-out';
                setTimeout(() => {
                    icon.style.animation = '';
                }, 600);
            }
        });

        // Add subtle floating animation
        // setTimeout(() => {
        // card.style.animation = `float 6s ease-in-out infinite`;
        // }, index * 300);
    });

    // CTA button interactions
    ctaButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Create expanding circle effect
            const circle = document.createElement('div');
            circle.className = 'absolute inset-0 bg-white/10 rounded-full transform scale-0 animate-ping pointer-events-none';
            button.appendChild(circle);

            // Animate circle expansion
            setTimeout(() => {
                circle.style.transform = 'scale(2)';
                circle.style.opacity = '0';
            }, 50);

            setTimeout(() => circle.remove(), 1000);

            // Button specific actions
            if (button.classList.contains('cta-primary')) {
                console.log('Starting project...');
                // Add your project start logic here
            } else {
                console.log('Scheduling call...');
                // Add your call scheduling logic here
            }
        });
    });

    // Social link interactions
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', () => {
            const icon = link.querySelector('i');
            if (icon) {
                icon.style.animation = 'bounce 0.5s ease-out';
            }
        });

        link.addEventListener('mouseleave', () => {
            const icon = link.querySelector('i');
            if (icon) {
                icon.style.animation = '';
            }
        });


        link.addEventListener('click', (e) => {
            // Create sparkle effect
            const sparkle = document.createElement('div');
            sparkle.className = 'absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -translate-x-full';
            link.appendChild(sparkle);

            setTimeout(() => {
                sparkle.style.transform = 'translateX(100%)';
                sparkle.style.transition = 'transform 0.6s ease-out';
            }, 10);

            setTimeout(() => sparkle.remove(), 600);
        });
    });

    // Interactive Tech Cards
    const techCards = document.querySelectorAll('.tech-card');
    techCards.forEach((card, index) => {
        const icon = card.querySelector('.fab, .fas');
        const progressBar = card.querySelector('.h-1');

        // Add click interaction
        card.addEventListener('click', () => {
            // Create ripple effect
            const ripple = document.createElement('div');
            ripple.className = 'absolute inset-0 bg-white/10 rounded-2xl animate-ping pointer-events-none';
            card.appendChild(ripple);
            setTimeout(() => ripple.remove(), 1000);

            // Icon animation
            if (icon) {
                icon.style.animation = 'techFloat 0.6s ease-out';
                setTimeout(() => {
                    icon.style.animation = '';
                }, 600);
            }
        });

        // Enhanced hover effects
        card.addEventListener('mouseenter', () => {
            // Add subtle rotation based on position
            const rect = card.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const mouseX = centerX;
            const mouseY = centerY;

            const rotateX = (mouseY - centerY) / 20;
            const rotateY = (centerX - mouseX) / 20;

            card.style.transform = `scale(1.05) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    // Add CSS animations dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                width: 300px;
                height: 300px;
                opacity: 0;
            }
        }
        
        @keyframes heartBeat {
            0%, 14%, 28%, 42%, 70% {
                transform: scale(1);
            }
            7%, 21%, 35% {
                transform: scale(1.3);
            }
        }
        
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }

        .portfolio-card-stack {
            transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        .project-card:hover {
            box-shadow: 0 25px 50px rgba(245, 93, 17, 0.3) !important;
        }
    `;
    document.head.appendChild(style);
});

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.animate-float');

    parallaxElements.forEach((el, index) => {
        const speed = 0.5 + (index * 0.1);
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});