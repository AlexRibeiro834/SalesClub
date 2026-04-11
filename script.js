// Interatividade B2B Marketplace - SalesClub

document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(17, 24, 32, 0.95)';
            navbar.style.borderBottomColor = 'rgba(212, 175, 55, 0.3)';
        } else {
            navbar.style.background = 'rgba(17, 24, 32, 0.8)';
            navbar.style.borderBottomColor = 'rgba(255, 255, 255, 0.1)';
        }
    });

    // Mobile Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            alert('Menu mobile em desenvolvimento na versão Desktop First.');
        });
    }

    // Modal System Logic
    const modals = {
        profile: document.getElementById('modal-profile'),
        diagnostic: document.getElementById('modal-diagnostic'),
        app: document.getElementById('modal-app')
    };

    const btns = {
        profile: document.querySelectorAll('.btn-profile'),
        diagnostic: document.getElementById('btn-diagnostic'),
        app: document.getElementById('btn-app-specialist')
    };

    const openModal = (modalElement) => {
        if (modalElement) {
            // Reset contents when opening
            const diagWrap = document.getElementById('diagnostic-form-wrapper');
            const diagSucc = document.getElementById('diagnostic-success');
            if(diagWrap && diagSucc) {
                diagWrap.classList.remove('hidden');
                diagSucc.classList.add('hidden');
            }

            const appWrap = document.getElementById('app-form-wrapper');
            const appSucc = document.getElementById('app-success');
            if(appWrap && appSucc) {
                appWrap.classList.remove('hidden');
                appSucc.classList.add('hidden');
            }

            modalElement.classList.add('active');
        }
    };

    const closeModalRefs = document.querySelectorAll('.close-modal');
    closeModalRefs.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.target.closest('.modal-overlay').classList.remove('active');
        });
    });

    // Close on click outside
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    });

    // Attach profile buttons
    if (btns.profile) {
        btns.profile.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const card = e.target.closest('.influencer-card');
                if (card) {
                    const name = card.querySelector('h3').innerText;
                    document.getElementById('modal-profile-name').innerText = name;
                }
                openModal(modals.profile);
            });
        });
    }

    // Attach diagnostic
    if (btns.diagnostic) {
        btns.diagnostic.addEventListener('click', () => openModal(modals.diagnostic));
    }

    // Attach app specialist
    if (btns.app) {
        btns.app.addEventListener('click', (e) => {
            e.preventDefault();
            openModal(modals.app);
        });
    }

    // Modal Forms Success Logic
    const btnSubmitDiag = document.querySelector('.btn-submit-diagnostic');
    if(btnSubmitDiag) {
        btnSubmitDiag.addEventListener('click', () => {
            document.getElementById('diagnostic-form-wrapper').classList.add('hidden');
            document.getElementById('diagnostic-success').classList.remove('hidden');
        });
    }

    const btnSubmitApp = document.querySelector('.btn-submit-app');
    if(btnSubmitApp) {
        btnSubmitApp.addEventListener('click', () => {
            document.getElementById('app-form-wrapper').classList.add('hidden');
            document.getElementById('app-success').classList.remove('hidden');
        });
    }

    // Smart Filtering Logic (Location & Expertise)
    const filterBtnElements = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.influencer-card');
    const emptyState = document.getElementById('empty-state-grid');
    const dynamicTitle = document.getElementById('grid-dynamic-title');

    function executeFilter() {
        const activeExpertise = document.querySelector('.expertise-filters .filter-btn.active');
        const activeLocation = document.querySelector('.location-filters .filter-btn.active');
        
        let filterExpertiseValue = 'todos';
        let filterLocationValue = 'todos';
        let locationName = 'Todo o Nordeste';

        if(activeExpertise) filterExpertiseValue = activeExpertise.getAttribute('data-filter') || 'todos';
        
        if(activeLocation) {
            filterLocationValue = activeLocation.getAttribute('data-city') || 'todos';
            locationName = activeLocation.innerText;
        }

        if(dynamicTitle) {
            dynamicTitle.innerText = `Líderes de Opinião em ${locationName}`;
        }

        let hasVisible = false;
        if(emptyState) emptyState.classList.remove('active');

        if (cards) {
            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                const city = card.getAttribute('data-city');
                
                const matchExpertise = (filterExpertiseValue === 'todos' || category === filterExpertiseValue);
                const matchLocation = (filterLocationValue === 'todos' || city === filterLocationValue);

                if (matchExpertise && matchLocation) {
                    card.classList.remove('hidden');
                    hasVisible = true;
                } else {
                    card.classList.add('hidden');
                }
            });
        }

        // Trigger Strategic Empty State
        if (!hasVisible && emptyState) {
            emptyState.classList.add('active');
        }
    }

    filterBtnElements.forEach(btn => {
        btn.addEventListener('click', () => {
            const cluster = btn.closest('.filters');
            if (cluster) {
                cluster.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            }
            btn.classList.add('active');
            
            executeFilter();
        });
    });

    // Smooth Scroll for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    console.log('NORDE Elite JS Loaded - Modals and Smart Filtering active.');
});
