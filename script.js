// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialisation
    initMobileMenu();
    initScrollAnimations();
    initModal();
    initFormHandling();
    initSmoothScrolling();
    initHeaderScroll();
    initLoadingAnimations();
});

// Menu Mobile
function initMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuToggle && nav) {
        mobileMenuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            
            // Animation hamburger
            const spans = mobileMenuToggle.querySelectorAll('span');
            if (mobileMenuToggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Fermer le menu quand on clique sur un lien
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                
                const spans = mobileMenuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

// Animations au scroll
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Animation spécifique pour les cartes
                if (entry.target.classList.contains('formation-card') || 
                    entry.target.classList.contains('module-card') ||
                    entry.target.classList.contains('contact-card')) {
                    entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observer les éléments à animer
    const animateElements = document.querySelectorAll('.formation-card, .module-card, .contact-card');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
        observer.observe(el);
    });
}

// Gestion du Header au scroll
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#ffffff';
            header.style.backdropFilter = 'none';
        }
        
        // Masquer/montrer header sur mobile
        if (window.innerWidth <= 767) {
            if (scrollTop > lastScrollTop && scrollTop > 200) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
        }
        
        lastScrollTop = scrollTop;
    });
}

// Modal d'inscription
function initModal() {
    const modal = document.getElementById('inscription-modal');
    const closeModal = document.querySelector('.close-modal');
    const moduleSubscribeBtns = document.querySelectorAll('.module-subscribe');
    const fullFormationBtns = document.querySelectorAll('.full-formation-btn');
    
    // Ouvrir modal pour modules individuels
    moduleSubscribeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const module = this.getAttribute('data-module');
            const formation = this.getAttribute('data-formation');
            openModal(module, formation);
        });
    });
    
    // Ouvrir modal pour formations complètes
    fullFormationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const formation = this.getAttribute('data-formation');
            openModal(null, formation + '-complet');
        });
    });
    
    // Fermer modal
    if (closeModal) {
        closeModal.addEventListener('click', closeInscriptionModal);
    }
    
    // Fermer modal en cliquant en dehors
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeInscriptionModal();
            }
        });
    }
    
    // Fermer modal avec Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeInscriptionModal();
        }
    });
}

function openModal(module, formation) {
    const modal = document.getElementById('inscription-modal');
    const formationSelect = document.getElementById('formation');
    
    if (modal && formationSelect) {
        // Pré-sélectionner la formation/module
        formationSelect.value = formation;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        
        // Focus sur le premier champ
        setTimeout(() => {
            document.getElementById('nom').focus();
        }, 300);
    }
}

function closeInscriptionModal() {
    const modal = document.getElementById('inscription-modal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto';
        
        // Reset form
        const form = document.getElementById('inscription-form');
        if (form) {
            form.reset();
        }
    }
}

// Gestion des formulaires
function initFormHandling() {
    const form = document.getElementById('inscription-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmission(this);
        });
    }
}

function handleFormSubmission(form) {
    // Validation
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    
    // Validation côté client
    if (!validateForm(data)) {
        return;
    }
    
    // Simulation d'envoi (remplacer par vraie intégration)
    const name = document.getElementById('nom').value;
    const subject = document.getElementById('formation').value;
    const message = document.getElementById('message').value;

    // Numéro de téléphone cible au format international, sans le signe '+'
    const phoneNumber = '+237698712194'; // Remplacez par votre numéro de téléphone

    // Construction du message WhatsApp
    const whatsappMessage = `Bonjour/Bonsoir, je suis *${name}*. Je suis intéressé par la formation/module : *${subject}*. Je souhaite m'inscrire parce que : *${message}*`;

    // Encodage du message pour l'URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
    closeInscriptionModal();
    showNotification('Votre demande d\'inscription a été envoyée avec succès!', 'success');
}

function validateForm(data) {
    const errors = [];
    
    if (!data.nom || data.nom.trim().length < 2) {
        errors.push('Le nom doit contenir au moins 2 caractères');
    }
    
    if (!data.formation) {
        errors.push('Veuillez sélectionner une formation');
    }
    
    if (errors.length > 0) {
        showNotification(errors[0], 'error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function sendFormData(data) {
    // Afficher loading
    const submitBtn = document.querySelector('#inscription-form button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
    submitBtn.disabled = true;
    
    // Simulation d'envoi API
    setTimeout(() => {
        // Message WhatsApp
        const message = `Nouvelle inscription:
Nom: ${data.nom}
Email: ${data.email}
Téléphone: ${data.telephone}
Formation: ${getFormationLabel(data.formation)}
Message: ${data.message || 'Aucun message'}`;
        
        const whatsappUrl = `https://wa.me/237698712194?text=${encodeURIComponent(message)}`;
        
        // Ouvrir WhatsApp
        window.open(whatsappUrl, '_blank');
        
        // Succès
        showNotification('Votre demande d\'inscription a été envoyée avec succès!', 'success');
        closeInscriptionModal();
        
        // Reset bouton
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

function getFormationLabel(value) {
    const labels = {
        'art-oratoire-complet': 'Formation Art Oratoire Complète',
        'marketing-digital-complet': 'Formation Marketing Digital Complète',
        'vaincre-peur': 'Module Art Oratoire - Vaincre sa peur',
        'travailler-voix': 'Module Art Oratoire - Travailler sa voix',
        'developper-charisme': 'Module Art Oratoire - Développer son charisme',
        'maitriser-public': 'Module Art Oratoire - Maîtriser son public',
        'community-management': 'Module Marketing Digital - Community Management',
        'referencement': 'Module Marketing Digital - Référencement',
        'design-graphique': 'Module Marketing Digital - Design Graphique',
        'montage-video': 'Module Marketing Digital - Montage Vidéo'
    };
    
    return labels[value] || value;
}

// Smooth Scrolling
function initSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animations de chargement
function initLoadingAnimations() {
    // Animation des cartes au survol
    const cards = document.querySelectorAll('.formation-card, .module-card, .contact-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Animation des boutons
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            // Créer effet ripple
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                background: rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Notifications
function showNotification(message, type = 'info') {
    // Supprimer notification existante
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // Afficher
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Fermer
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        closeNotification(notification);
    });
    
    // Auto-fermer après 5 secondes
    setTimeout(() => {
        closeNotification(notification);
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'fa-check-circle',
        'error': 'fa-exclamation-circle',
        'warning': 'fa-exclamation-triangle',
        'info': 'fa-info-circle'
    };
    
    return icons[type] || icons.info;
}

function closeNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        notification.remove();
    }, 300);
}

// Styles pour les notifications et animations
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 3000;
        background: white;
        border-radius: 8px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        transform: translateX(100%);
        transition: transform 0.3s ease-out;
        max-width: 400px;
        min-width: 300px;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px 20px;
    }
    
    .notification-success {
        border-left: 4px solid #28a745;
    }
    
    .notification-success i {
        color: #28a745;
    }
    
    .notification-error {
        border-left: 4px solid #dc3545;
    }
    
    .notification-error i {
        color: #dc3545;
    }
    
    .notification-warning {
        border-left: 4px solid #ffc107;
    }
    
    .notification-warning i {
        color: #ffc107;
    }
    
    .notification-info {
        border-left: 4px solid #0f6244;
    }
    
    .notification-info i {
        color: #0f6244;
    }
    
    .notification-close {
        position: absolute;
        top: 8px;
        right: 8px;
        background: none;
        border: none;
        cursor: pointer;
        color: #999;
        font-size: 14px;
        padding: 4px;
    }
    
    .notification-close:hover {
        color: #666;
    }
    
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    @media (max-width: 767px) {
        .nav.active {
            display: block;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            box-shadow: 0 5px 15px rgba(0,0,0,0.1);
            padding: 20px;
        }
        
        .nav.active ul {
            flex-direction: column;
            gap: 15px;
        }
        
        .header {
            transition: transform 0.3s ease-out;
        }
    }
`;
document.head.appendChild(style);
