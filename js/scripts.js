// ===========================
// MOBILE MENU TOGGLE
// ===========================

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

mobileMenuToggle?.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===========================
// SMOOTH SCROLL
// ===========================

document.querySelectorAll('.smooth-scroll').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===========================
// SCROLL REVEAL ANIMATION
// ===========================

const revealElements = () => {
    const elements = document.querySelectorAll('.service-card, .why-us-card, .testimonial-card, .schedule-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scroll-reveal');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    elements.forEach(element => observer.observe(element));
};

document.addEventListener('DOMContentLoaded', revealElements);

// ===========================
// SCROLL TO TOP BUTTON
// ===========================

const scrollToTopBtn = document.getElementById('scrollToTopBtn');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('show');
    } else {
        scrollToTopBtn.classList.remove('show');
    }
});

scrollToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===========================
// AGENDAR CITA BUTTON
// ===========================

const agendarBtn = document.getElementById('agendarBtn');
agendarBtn?.addEventListener('click', () => {
    const whatsappUrl = 'https://wa.me/51925513360?text=Hola,%20quisiera%20agendar%20una%20cita';
    window.open(whatsappUrl, '_blank');
});

// ===========================
// CONTACT FORM
// ===========================

const contactForm = document.getElementById('contactForm');

contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const telefono = document.getElementById('telefono').value;
    const mensaje = document.getElementById('mensaje').value;

    // Validate form
    if (!nombre || !email || !mensaje) {
        alert('Por favor completa todos los campos requeridos');
        return;
    }

    // Create WhatsApp message
    const whatsappMessage = `Hola, soy ${nombre}%0AEmail: ${email}%0ATelefono: ${telefono}%0AMensaje: ${mensaje}`;
    const whatsappUrl = `https://wa.me/51925513360?text=${whatsappMessage}`;

    // Send to WhatsApp
    window.open(whatsappUrl, '_blank');

    // Reset form
    contactForm.reset();
    alert('Mensaje enviado por WhatsApp. ¡Nos pondremos en contacto pronto!');
});

// ===========================
// CHATBOT FUNCTIONALITY
// ===========================

const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotContainer = document.getElementById('chatbotContainer');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');
const chatbotMessages = document.getElementById('chatbotMessages');

let chatbotOpen = false;
let initialGreetingShown = false;

// Toggle chatbot
chatbotToggle?.addEventListener('click', () => {
    chatbotOpen = !chatbotOpen;
    chatbotContainer.classList.toggle('active');

    if (chatbotOpen && !initialGreetingShown) {
        showInitialGreeting();
        initialGreetingShown = true;
    }
});

// Close chatbot
chatbotClose?.addEventListener('click', () => {
    chatbotOpen = false;
    chatbotContainer.classList.remove('active');
});

// Send message
chatbotSend?.addEventListener('click', sendChatbotMessage);
chatbotInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendChatbotMessage();
    }
});

function addMessage(text, isUser = false, isQuickButtons = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;

    if (isQuickButtons) {
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = text;
        messageDiv.appendChild(contentDiv);
    } else {
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = text;
        messageDiv.appendChild(contentDiv);
    }

    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function showInitialGreeting() {
    setTimeout(() => {
        addMessage('¡Hola! Bienvenido al Centro Odontológico Dental Rojas. ¿En qué puedo ayudarte hoy? 😊');
        showMainMenu();
    }, 300);
}

function showMainMenu() {
    setTimeout(() => {
        const quickButtons = `
            <button class="quick-btn" onclick="handleChatbotOption('servicios')">📋 Servicios</button>
            <button class="quick-btn" onclick="handleChatbotOption('horarios')">⏰ Horarios</button>
            <button class="quick-btn" onclick="handleChatbotOption('agendar')">📅 Agendar Cita</button>
            <button class="quick-btn" onclick="handleChatbotOption('ubicacion')">📍 Ubicación</button>
        `;
        addMessage(quickButtons, false, true);
    }, 500);
}

function sendChatbotMessage() {
    const message = chatbotInput.value.trim();

    if (!message) return;

    addMessage(message, true);
    chatbotInput.value = '';

    // Show typing indicator
    showTypingIndicator();

    // Process message and show response
    setTimeout(() => {
        removeTypingIndicator();
        const response = getChatbotResponse(message.toLowerCase());
        addMessage(response);

        // Show menu if appropriate
        if (message.toLowerCase().includes('ayuda') ||
            message.toLowerCase().includes('menu') ||
            message.toLowerCase().includes('hola')) {
            setTimeout(showMainMenu, 500);
        }
    }, 1000);
}

function showTypingIndicator() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.innerHTML = `
        <div class="message-content">
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    messageDiv.id = 'typing-indicator';
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function removeTypingIndicator() {
    const indicator = document.getElementById('typing-indicator');
    if (indicator) {
        indicator.remove();
    }
}

function getChatbotResponse(message) {
    const responses = {
        'servicios': 'Ofrecemos los siguientes servicios:\n\n📌 Rehabilitación Oral\n📌 Ortodoncia Fija\n📌 Blanqueamiento Dental\n📌 Endodoncia\n📌 Periodoncia\n📌 Implantes Dentales\n📌 RX Periapical\n\n¿Te gustaría conocer más sobre alguno de estos servicios?',

        'rehabilitación oral': 'La Rehabilitación Oral es un tratamiento integral que restaura completamente tu sonrisa. Combinamos estética y funcionalidad para que disfrutes de dientes saludables y hermosos. ¿Deseas agendar una consulta?',

        'ortodoncia': 'Con nuestros brackets de última generación, logramos la alineación perfecta de tus dientes de forma cómoda y segura. El Dr. Rojas utiliza técnicas probadas. ¿Tienes más dudas?',

        'blanqueamiento': 'Nuestro tratamiento de blanqueamiento profesional te dará una sonrisa más blanca y radiante en poco tiempo. Los resultados son visibles y duraderos. ¡Consulta sin costo!',

        'implantes': 'Los implantes dentales son la solución ideal para reemplazar dientes faltantes. Son duraderos, naturales y funcionales. El Dr. Rojas es experto implantólogo. ¿Quieres más información?',

        'horarios': 'Nuestros horarios son:\n\n📅 Lunes a Viernes: 8:00 AM - 12:00 PM, 3:00 PM - 8:00 PM\n📅 Sábado: 8:00 AM - 12:00 PM, 3:00 PM - 8:00 PM\n📅 Domingos: Con cita previa\n\nSomos muy flexibles con tu agenda. ¿Necesitas agendar?',

        'agendar': 'Para agendar tu cita puedes:\n\n✅ Enviar un mensaje por WhatsApp al 925 513 360\n✅ Llamar directamente al 925 513 360\n✅ Usar el formulario de contacto en nuestra web\n\nNosotros nos comunicaremos para confirmar tu cita.',

        'ubicacion': 'Nos encontramos en Lima, Perú 📍\n\nPuedes comunicarte al 925 513 360 para conocer nuestra dirección exacta y cómo llegar.\n\nTambién envía un mensaje por WhatsApp y te enviaremos nuestra ubicación con mapa.',

        'doctor': 'El Dr. Cynton W. Rojas Rivera es un cirujano dentista con más de 15 años de experiencia en odontología. Es especialista en Rehabilitación Oral e implantología. Cuenta con formación continua internacional y es experto en estética dental. Confía en sus manos.',

        'contacto': 'Para contactarnos:\n\n☎️ Teléfono: 925 513 360\n💬 WhatsApp: 925 513 360\n📍 Ubicación: Lima, Perú\n⏰ Horarios: Lun-Sáb 8:00 AM - 12:00 PM, 3:00 PM - 8:00 PM\n\n¿Cómo puedo ayudarte?',

        'hola': '¡Hola! 👋 Bienvenido al Centro Odontológico Dental Rojas. ¿En qué puedo ayudarte?',

        'gracias': '¡De nada! 😊 Si tienes más preguntas, estoy aquí para ayudarte. ¿Hay algo más que quieras saber?',

        'ayuda': 'Puedo ayudarte con:\n\n✨ Información sobre nuestros servicios\n✨ Horarios de atención\n✨ Cómo agendar una cita\n✨ Ubicación del consultorio\n✨ Datos del Dr. Rojas\n\n¿Cuál es tu pregunta?',

        'precio': 'Nuestros precios varían según el tratamiento. Te recomendamos agendar una consulta gratuita con el Dr. Rojas para una evaluación y presupuesto personalizado. Escribe al 925 513 360',

        'pago': 'Aceptamos diferentes formas de pago. Los detalles específicos los puedes consultar directamente al agendar tu cita. ¡Nos gustaría ayudarte! 😊',

        'testimonio': 'Nuestros pacientes están muy satisfechos con los resultados. ¡Tenemos excelentes calificaciones! ⭐ Visita nuestra web para ver los testimonios de nuestros pacientes.',

        'default': 'Entendido. 😊 Puedo ayudarte con información sobre nuestros servicios, horarios, cómo agendar una cita o ubicación. ¿Cuál es tu pregunta?'
    };

    // Check for keywords in the message
    for (const [key, response] of Object.entries(responses)) {
        if (message.includes(key)) {
            return response;
        }
    }

    // Return default response
    return responses.default;
}

function handleChatbotOption(option) {
    const optionMessages = {
        'servicios': 'servicios',
        'horarios': 'horarios',
        'agendar': 'agendar',
        'ubicacion': 'ubicacion'
    };

    const message = optionMessages[option] || option;
    chatbotInput.value = '';

    const response = getChatbotResponse(message);
    addMessage(response);

    setTimeout(showMainMenu, 500);
}

// ===========================
// PARALLAX EFFECT (subtle)
// ===========================

let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const heroBg = document.querySelector('.hero-background');
            if (heroBg) {
                heroBg.style.backgroundPosition = `center ${scrolled * 0.5}px`;
            }
            ticking = false;
        });
        ticking = true;
    }
});

// ===========================
// COUNTER ANIMATION
// ===========================

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Animate experience counter on scroll
const experienceNumber = document.querySelector('.experience-number');
if (experienceNumber) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                animateCounter(entry.target, 15, 2000);
                entry.target.dataset.animated = 'true';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(experienceNumber);
}

// ===========================
// LAZY LOADING IMAGES
// ===========================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ===========================
// SERVICE CARD INTERACTIONS
// ===========================

document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', function() {
        const service = this.dataset.service;
        const serviceNames = {
            'rehabilitacion': 'Rehabilitación Oral',
            'ortodoncia': 'Ortodoncia Fija',
            'blanqueamiento': 'Blanqueamiento',
            'endodoncia': 'Endodoncia',
            'periodoncia': 'Periodoncia',
            'implantes': 'Implantes Dentales',
            'radiografia': 'RX Periapical'
        };

        // Open chatbot and ask about service
        if (!chatbotOpen) {
            chatbotOpen = true;
            chatbotContainer.classList.add('active');
        }

        const serviceName = serviceNames[service];
        setTimeout(() => {
            addMessage(`Me gustaría saber más sobre ${serviceName}`, true);
            showTypingIndicator();

            setTimeout(() => {
                removeTypingIndicator();
                const response = getChatbotResponse(service);
                addMessage(response);

                setTimeout(() => {
                    const agendar = `<button class="quick-btn" onclick="handleChatbotOption('agendar')">📅 Agendar Cita</button>
                                     <button class="quick-btn" onclick="handleChatbotOption('horarios')">⏰ Horarios</button>`;
                    addMessage(agendar, false, true);
                }, 500);
            }, 1000);
        }, 300);
    });
});

// ===========================
// FORM VALIDATION
// ===========================

const emailInput = document.getElementById('email');
if (emailInput) {
    emailInput.addEventListener('blur', function() {
        const email = this.value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (email && !emailRegex.test(email)) {
            this.style.borderColor = 'var(--error)';
        } else {
            this.style.borderColor = 'var(--border-light)';
        }
    });
}

// ===========================
// REMOVE NOTIFICATION BADGE AFTER CLICK
// ===========================

const notificationBadge = document.querySelector('.notification-badge');
chatbotToggle?.addEventListener('click', () => {
    if (notificationBadge) {
        notificationBadge.style.display = 'none';
    }
});

// ===========================
// KEYBOARD SHORTCUTS
// ===========================

document.addEventListener('keydown', (e) => {
    // Open chatbot with 'C' key
    if (e.key.toLowerCase() === 'c' && e.ctrlKey) {
        e.preventDefault();
        chatbotToggle?.click();
    }

    // Scroll to top with Home key
    if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});

// ===========================
// INTERSECTION OBSERVER FOR ELEMENTS
// ===========================

const intersectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
            intersectionObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

// Observe specific elements
document.querySelectorAll('.about-text, .contact-form').forEach(el => {
    intersectionObserver.observe(el);
});

// ===========================
// DARK MODE TOGGLE (Optional feature)
// ===========================

// Check for saved dark mode preference or check system preference
function initializeDarkMode() {
    const darkModeClass = 'dark-mode';
    const savedMode = localStorage.getItem('darkMode');

    if (savedMode === 'true' || (savedMode === null && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add(darkModeClass);
    }
}

// Initialize dark mode on load
initializeDarkMode();

// ===========================
// ACCESSIBILITY FOCUS STYLES
// ===========================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('tab-focus');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('tab-focus');
});

// ===========================
// PERFORMANCE: Debounce scroll events
// ===========================

function debounce(func, wait) {
    let timeout;
    return function(...args) {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
}

// Apply debounce to scroll events
window.addEventListener('scroll', debounce(() => {
    // Scroll event handling
}, 250), { passive: true });

// ===========================
// INITIALIZATION
// ===========================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Centro Odontológico Dental Rojas - Sitio web cargado exitosamente');

    // Initialize all features
    revealElements();

    // Trigger initial animations
    document.querySelectorAll('.animate-fade-in').forEach(el => {
        el.style.opacity = '1';
    });
});

// Prevent default drag behavior on images
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('dragstart', (e) => e.preventDefault());
});
