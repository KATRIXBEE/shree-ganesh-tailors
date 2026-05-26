/**
 * Shree Ganesh Tailors - Bespoke Indian Tailoring Atelier
 * Upgraded premium interaction behaviors, Scrollspy, and Outfit Breakdown Modal
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================================
    // 1. DYNAMIC SCROLL PROGRESS INDICATOR
    // ==========================================================================
    const scrollProgress = document.getElementById('scroll-progress');
    
    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0) {
            const progress = (window.scrollY / totalHeight) * 100;
            if (scrollProgress) {
                scrollProgress.style.width = `${progress}%`;
            }
        }
    });


    // ==========================================================================
    // 2. MEASURING TAPE SPRING CURSOR (Zari-Gold Outline)
    // ==========================================================================
    const cursorDot = document.getElementById('custom-cursor-dot');
    const cursorRing = document.getElementById('custom-cursor-ring');
    const body = document.body;

    let mouseX = 0, mouseY = 0;     // Current mouse targets
    let ringX = 0, ringY = 0;       // Damped coordinates for outer ring

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        if (cursorDot) {
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }
    });

    // Spring damping iteration
    function animateSpringCursor() {
        const damping = 0.14;
        ringX += (mouseX - ringX) * damping;
        ringY += (mouseY - ringY) * damping;

        if (cursorRing) {
            cursorRing.style.left = `${ringX}px`;
            cursorRing.style.top = `${ringY}px`;
        }

        requestAnimationFrame(animateSpringCursor);
    }
    animateSpringCursor();

    // Hover listeners for active entities (excluding emojis as per design system guidelines)
    const interactiveTargets = document.querySelectorAll('a, button, select, input, textarea, .service-card-flip, .character-card');
    interactiveTargets.forEach(target => {
        target.addEventListener('mouseenter', () => {
            body.classList.add('hovered-interactive');
        });
        target.addEventListener('mouseleave', () => {
            body.classList.remove('hovered-interactive');
        });
    });

    // Handle cursor bounds visibility
    document.addEventListener('mouseleave', () => {
        if (cursorDot && cursorRing) {
            cursorDot.style.opacity = '0';
            cursorRing.style.opacity = '0';
        }
    });
    document.addEventListener('mouseenter', () => {
        if (cursorDot && cursorRing) {
            cursorDot.style.opacity = '1';
            cursorRing.style.opacity = '1';
        }
    });


    // ==========================================================================
    // 3. NAVBAR SCROLL CLASS & SCROLLSPY LINK UPDATER
    // ==========================================================================
    const navbar = document.querySelector('.navbar-wrapper');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Compress header on scroll
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            if (!body.classList.contains('designs-catalog-page')) {
                navbar.classList.remove('scrolled');
            }
        }

        // Active link Scrollspy
        let currentSectionId = '';
        sections.forEach(sec => {
            const secTop = sec.offsetTop - 150;
            const secHeight = sec.offsetHeight;
            if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });


    // ==========================================================================
    // 4. INTERSECTION OBSERVER FOR TRANSITIONS & PANEL SLIDES
    // ==========================================================================
    const revealNodes = document.querySelectorAll('.reveal-on-scroll');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Proactively trigger counting mechanics if it is a character card
                if (entry.target.classList.contains('character-card')) {
                    triggerCountUp(entry.target);
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px'
    });

    revealNodes.forEach(node => {
        revealObserver.observe(node);
    });


    // ==========================================================================
    // 5. STAGGERED PRICING COUNT-UP MECHANICS
    // ==========================================================================
    function triggerCountUp(card) {
        const priceTag = card.querySelector('.character-price-tag');
        if (!priceTag || priceTag.dataset.counted === "true") return;
        
        priceTag.dataset.counted = "true"; // Ensure it only fires once
        
        const rawText = priceTag.textContent; // e.g. "₹1,800"
        const targetNum = parseInt(rawText.replace(/[^\d]/g, ''), 10);
        
        let currentNum = 0;
        const duration = 1200; // 1.2 seconds duration
        const stepTime = 16;   // ~60fps updates
        const totalSteps = duration / stepTime;
        const stepValue = targetNum / totalSteps;

        const countTimer = setInterval(() => {
            currentNum += stepValue;
            if (currentNum >= targetNum) {
                currentNum = targetNum;
                clearInterval(countTimer);
            }
            // Format number in Indian currency style
            const formatted = '₹' + Math.floor(currentNum).toLocaleString('en-IN');
            priceTag.textContent = formatted;
        }, stepTime);
    }


    // ==========================================================================
    // 6. MOBILE BURGER NAVIGATION DRAWER
    // ==========================================================================
    const btnMobileMenu = document.getElementById('btn-mobile-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function openMobileMenu() {
        btnMobileMenu.classList.add('active');
        mobileMenu.classList.add('active');
        body.style.overflow = 'hidden';
    }

    function closeMobileMenu() {
        btnMobileMenu.classList.remove('active');
        mobileMenu.classList.remove('active');
        body.style.overflow = '';
    }

    if (btnMobileMenu) {
        btnMobileMenu.addEventListener('click', () => {
            const isActive = mobileMenu.classList.contains('active');
            if (isActive) closeMobileMenu();
            else openMobileMenu();
        });
    }

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });


    // ==========================================================================
    // 7. PUNE HIGHWAY TIMEZONE TIMER (Asia/Kolkata UTC+5:30)
    // ==========================================================================
    const clockElement = document.getElementById('studio-clock');

    function updateKunjirwadiClock() {
        const date = new Date();
        const options = {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: true,
            timeZone: 'Asia/Kolkata'
        };
        
        try {
            const timeString = new Intl.DateTimeFormat('en-US', options).format(date);
            if (clockElement) {
                clockElement.textContent = `${timeString} (Pune UTC+5:30)`;
            }
        } catch (e) {
            if (clockElement) {
                clockElement.textContent = date.toLocaleTimeString() + ' (UTC+5:30)';
            }
        }
    }

    updateKunjirwadiClock();
    setInterval(updateKunjirwadiClock, 1000);


    // ==========================================================================
    // 8. OUTFIT DETAIL BREAKDOWN MODAL SYSTEM (Real Indian Model Datasets)
    // ==========================================================================
    const outfitModal = document.getElementById('outfit-modal');
    const outfitModalBackdrop = document.getElementById('outfit-modal-backdrop');
    const btnCloseModal = document.getElementById('btn-close-modal');
    
    // Dataset for characters
    const modelData = {
        arjun: {
            name: "Arjun, 24",
            tag: "Young Professional Style",
            meta: "Software Engineer, Pune IT Park",
            img: "assets/model_arjun.jpg",
            breakdown: "Hand-stitched cotton-silk festive kurta. Features structured collar sequins work, single-button cuffs, tailored suppressed side seam lines for waist definition. Paired with ivory comfortable pleated patiala salwar trousers.",
            fabric: "Organic Giza Cotton, Pure Banarasi Silk Thread, Micro Sequins",
            silhouette: "Modern Indo-Western Taper",
            price: "₹1,800",
            serviceVal: "ethnic"
        },
        rohan: {
            name: "Rohan, 28",
            tag: "Wedding Guest Style",
            meta: "Getting Married Next Month, Pune",
            img: "assets/model_wedding_guest.jpg",
            breakdown: "Exquisite ivory textured Sabyasachi-style Bandhgala jacket. Features padded shoulders, five hand-sewn metallic brass buttons placket, dual side vents, and custom paisley internal lining. Paired over high-waist straight wide-leg trousers.",
            fabric: "Premium Banarasi Silk Jacquard Weave, Viscose Blend Lining",
            silhouette: "Classic Structured Formal",
            price: "₹4,500",
            serviceVal: "suit"
        },
        suresh_kaka: {
            name: "Suresh Kaka, 50",
            tag: "Community Elder Style",
            meta: "Shop Owner, Kunjirwadi",
            img: "assets/model_suresh_kaka.jpg",
            breakdown: "Classic sky-blue Giza cotton vertical striped formal shirt. Crafted with high-stiffness white contrast spread collar, high barrel cuffs, and a box-pleat back for optimal movement. Tucked into high-waist pleated charcoal wool trousers.",
            fabric: "Double-twisted Giza 87 Egyptian Cotton, Super-120s Italian Merino Wool twill",
            silhouette: "Pleated Relaxed Drape",
            price: "₹2,800",
            serviceVal: "trouser"
        },
        dignified_elder: {
            name: "Dignified Elder, 52",
            tag: "Atelier Patron Style",
            meta: "Retired Principal, Pune",
            img: "assets/model_dignified_elder.jpg",
            breakdown: "Ivory linen-cotton twill relaxed-fit casual shirt. Incorporates a clean band collar, French barrel cuffs, and straight hemline optimized for styling. Tucked into straight-cut high-rise tailored trousers.",
            fabric: "Pure Belgian Linen, Long-staple Egyptian Giza Cotton",
            silhouette: "Traditional Straight Fit Drape",
            price: "₹3,200",
            serviceVal: "shirt"
        }
    };

    function openOutfitModal(modelId) {
        const data = modelData[modelId];
        if (!data) return;

        // Populate DOM elements
        document.getElementById('modal-model-img').src = data.img;
        document.getElementById('modal-model-img').alt = `Tailored look for ${data.name}`;
        document.getElementById('modal-model-name').textContent = data.name;
        document.getElementById('modal-model-tag').textContent = data.tag;
        document.getElementById('modal-model-meta').textContent = data.meta;
        document.getElementById('modal-style-breakdown').textContent = data.breakdown;
        document.getElementById('modal-fabric-used').textContent = data.fabric;
        document.getElementById('modal-silhouette').textContent = data.silhouette;
        document.getElementById('modal-price').textContent = data.price;

        // Bind Booking CTA action to pre-fill form
        const btnBookStyle = document.getElementById('btn-modal-action-book');
        if (btnBookStyle) {
            btnBookStyle.onclick = (e) => {
                e.preventDefault();
                closeOutfitModal();
                
                // Pre-fill Appointment booking forms
                const selectService = document.getElementById('book-service');
                const textareaNotes = document.getElementById('book-notes');
                
                if (selectService) {
                    selectService.value = data.serviceVal;
                }
                
                if (textareaNotes) {
                    textareaNotes.value = `Bespoke Style Selection: ${data.name} Style - Stitching Cost ${data.price}. Please match the fit silhouette and fabric details.`;
                }

                // Smooth Scroll to Booking
                const bookingSection = document.getElementById('booking');
                if (bookingSection) {
                    bookingSection.scrollIntoView({ behavior: 'smooth' });
                }
            };
        }

        // Show Modal
        if (outfitModal) {
            outfitModal.classList.add('active');
            outfitModal.setAttribute('aria-hidden', 'false');
            body.style.overflow = 'hidden';
        }
    }

    function closeOutfitModal() {
        if (outfitModal) {
            outfitModal.classList.remove('active');
            outfitModal.setAttribute('aria-hidden', 'true');
            body.style.overflow = '';
        }
    }

    // Attach click listeners to all character cards
    const characterCards = document.querySelectorAll('.character-card');
    characterCards.forEach(card => {
        card.addEventListener('click', () => {
            const modelId = card.getAttribute('data-model-id');
            openOutfitModal(modelId);
        });
    });

    if (btnCloseModal) btnCloseModal.addEventListener('click', closeOutfitModal);
    if (outfitModalBackdrop) outfitModalBackdrop.addEventListener('click', closeOutfitModal);


    // ==========================================================================
    // 9. INTERACTIVE APPOINTMENT FORM & SUCCESS MODAL (Purged of all emojis)
    // ==========================================================================
    const bookingForm = document.getElementById('booking-form');
    const btnSubmit = document.getElementById('btn-submit-booking');
    const successOverlay = document.getElementById('success-overlay');
    const btnCloseSuccess = document.getElementById('btn-close-success');

    // Preset Tomorrow's Date
    const dateInput = document.getElementById('book-date');
    if (dateInput) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const yyyy = tomorrow.getFullYear();
        const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
        const dd = String(tomorrow.getDate()).padStart(2, '0');
        dateInput.value = `${yyyy}-${mm}-${dd}`;
        dateInput.min = `${yyyy}-${mm}-${dd}`;
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Loading state visual transition inside button
            const originalBtnText = btnSubmit.textContent;
            btnSubmit.disabled = true;
            btnSubmit.innerHTML = 'Scheduling Fitting Appointment...';

            setTimeout(() => {
                // Successful submission visual show
                if (successOverlay) {
                    successOverlay.classList.add('active');
                    successOverlay.setAttribute('aria-hidden', 'false');
                    body.style.overflow = 'hidden';
                }

                // Reset submission states
                bookingForm.reset();
                btnSubmit.disabled = false;
                btnSubmit.textContent = originalBtnText;

            }, 1500);
        });
    }

    function closeSuccessModal() {
        if (successOverlay) {
            successOverlay.classList.remove('active');
            successOverlay.setAttribute('aria-hidden', 'true');
            body.style.overflow = '';
        }
    }

    if (btnCloseSuccess) {
        btnCloseSuccess.addEventListener('click', closeSuccessModal);
    }

    // Escape Key closures for modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeOutfitModal();
            closeSuccessModal();
        }
    });

});
