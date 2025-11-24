// ===========================
// CONFIGURACIÓN DEL SITIO
// Edita este archivo para personalizar tu sitio
// ===========================

const siteConfig = {
    // Información de la clínica
    clinic: {
        name: 'Centro Odontológico Dental Rojas',
        doctor: 'Dr. Cynton W. Rojas Rivera',
        title: 'Cirujano Dentista',
        location: 'Lima, Perú',
        phone: '925 513 360',
        email: 'contacto@dentalrojas.com', // Opcional
        website: 'https://dentalrojas.com'
    },

    // Horarios de atención
    schedule: {
        weekdays: {
            day: 'Lunes a Viernes',
            morning: '8:00 AM - 12:00 PM',
            afternoon: '3:00 PM - 8:00 PM'
        },
        saturday: {
            day: 'Sábado',
            morning: '8:00 AM - 12:00 PM',
            afternoon: '3:00 PM - 8:00 PM'
        },
        sunday: {
            day: 'Domingo',
            note: 'Con cita previa'
        }
    },

    // Colores (puedes cambiar estos valores)
    colors: {
        primary: '#4ECDC4',        // Azul claro/turquesa
        primaryDark: '#2C9E95',    // Azul claro oscuro
        secondary: '#5DADE2',      // Azul
        accent: '#A8E6CF',         // Verde menta
        dark: '#2C3E50',           // Gris oscuro
        light: '#FFFFFF',          // Blanco
        bgLight: '#F5F7FA',        // Gris muy claro
        text: '#2C3E50',           // Texto principal
        textSecondary: '#666666',  // Texto secundario
    },

    // Servicios disponibles
    services: [
        {
            id: 'rehabilitacion',
            name: 'Rehabilitación Oral',
            icon: 'fa-tooth',
            description: 'Restauración completa de tu sonrisa con tratamientos integrales que combinan estética y funcionalidad.'
        },
        {
            id: 'ortodoncia',
            name: 'Ortodoncia Fija',
            icon: 'fa-align-center',
            description: 'Alineamiento perfecto de tus dientes con brackets de última generación y técnicas probadas.'
        },
        {
            id: 'blanqueamiento',
            name: 'Blanqueamiento',
            icon: 'fa-lightbulb',
            description: 'Sonrisa más blanca y radiante con nuestros tratamientos profesionales de blanqueamiento avanzado.'
        },
        {
            id: 'endodoncia',
            name: 'Endodoncia',
            icon: 'fa-syringe',
            description: 'Tratamiento de conductos radiculares con tecnología de punta para preservar tus dientes naturales.'
        },
        {
            id: 'periodoncia',
            name: 'Periodoncia',
            icon: 'fa-gums',
            description: 'Tratamiento especializado de encías y estructura ósea para una sonrisa saludable y duradera.'
        },
        {
            id: 'implantes',
            name: 'Implantes Dentales',
            icon: 'fa-plug',
            description: 'Reemplazo de dientes con implantes de titanio que ofrecen durabilidad y naturalidad incomparables.'
        },
        {
            id: 'radiografia',
            name: 'RX Periapical',
            icon: 'fa-camera',
            description: 'Radiografías de precisión para diagnósticos exactos y seguimiento detallado de tus tratamientos.'
        }
    ],

    // Por qué elegirnos
    whyUs: [
        {
            icon: 'fa-star',
            title: 'Experiencia Profesional',
            description: 'Más de 15 años de trayectoria en odontología general y especializada'
        },
        {
            icon: 'fa-microscope',
            title: 'Tecnología Moderna',
            description: 'Equipos de última generación para diagnósticos precisos y tratamientos efectivos'
        },
        {
            icon: 'fa-heart',
            title: 'Atención Personalizada',
            description: 'Cada paciente recibe un plan de tratamiento diseñado específicamente para sus necesidades'
        },
        {
            icon: 'fa-clock',
            title: 'Horarios Flexibles',
            description: 'Disponibilidad de lunes a sábado, y domingos con cita previa para tu conveniencia'
        }
    ],

    // Testimonios
    testimonials: [
        {
            rating: 5,
            text: 'El Dr. Rojas es un profesional extraordinario. Mi experiencia fue excelente, desde la recepción hasta el tratamiento. Muy recomendado.',
            author: 'Juan Méndez',
            service: 'Implantes Dentales',
            initials: 'JM'
        },
        {
            rating: 5,
            text: 'Realizarme el blanqueamiento fue la mejor decisión. Los resultados fueron increíbles y ahora tengo una sonrisa de la que estoy muy orgullosa.',
            author: 'María Carrillo',
            service: 'Blanqueamiento Dental',
            initials: 'MC'
        },
        {
            rating: 5,
            text: 'La ortodoncia con el Dr. Rojas fue un proceso cómodo y seguro. Su equipo es muy profesional y atento. Totalmente satisfecho.',
            author: 'Carlos Ruiz',
            service: 'Ortodoncia Fija',
            initials: 'CR'
        }
    ],

    // Redes sociales
    social: {
        facebook: 'https://facebook.com/dentalrojas',
        instagram: 'https://instagram.com/dentalrojas',
        tiktok: 'https://tiktok.com/@dentalrojas',
        whatsapp: 'https://wa.me/51925513360?text=Hola,%20quisiera%20agendar%20una%20cita',
        youtube: 'https://youtube.com/@dentalrojas'
    },

    // Respuestas del chatbot
    chatbotResponses: {
        servicios: 'Ofrecemos los siguientes servicios:\n\n📌 Rehabilitación Oral\n📌 Ortodoncia Fija\n📌 Blanqueamiento Dental\n📌 Endodoncia\n📌 Periodoncia\n📌 Implantes Dentales\n📌 RX Periapical\n\n¿Te gustaría conocer más sobre alguno de estos servicios?',

        rehabilitacion: 'La Rehabilitación Oral es un tratamiento integral que restaura completamente tu sonrisa. Combinamos estética y funcionalidad para que disfrutes de dientes saludables y hermosos. ¿Deseas agendar una consulta?',

        ortodoncia: 'Con nuestros brackets de última generación, logramos la alineación perfecta de tus dientes de forma cómoda y segura. El Dr. Rojas utiliza técnicas probadas. ¿Tienes más dudas?',

        blanqueamiento: 'Nuestro tratamiento de blanqueamiento profesional te dará una sonrisa más blanca y radiante en poco tiempo. Los resultados son visibles y duraderos. ¡Consulta sin costo!',

        implantes: 'Los implantes dentales son la solución ideal para reemplazar dientes faltantes. Son duraderos, naturales y funcionales. El Dr. Rojas es experto implantólogo. ¿Quieres más información?',

        horarios: 'Nuestros horarios son:\n\n📅 Lunes a Viernes: 8:00 AM - 12:00 PM, 3:00 PM - 8:00 PM\n📅 Sábado: 8:00 AM - 12:00 PM, 3:00 PM - 8:00 PM\n📅 Domingos: Con cita previa\n\nSomos muy flexibles con tu agenda. ¿Necesitas agendar?',

        agendar: 'Para agendar tu cita puedes:\n\n✅ Enviar un mensaje por WhatsApp al 925 513 360\n✅ Llamar directamente al 925 513 360\n✅ Usar el formulario de contacto en nuestra web\n\nNosotros nos comunicaremos para confirmar tu cita.',

        ubicacion: 'Nos encontramos en Lima, Perú 📍\n\nPuedes comunicarte al 925 513 360 para conocer nuestra dirección exacta y cómo llegar.\n\nTambién envía un mensaje por WhatsApp y te enviaremos nuestra ubicación con mapa.',

        doctor: 'El Dr. Cynton W. Rojas Rivera es un cirujano dentista con más de 15 años de experiencia en odontología. Es especialista en Rehabilitación Oral e implantología. Cuenta con formación continua internacional y es experto en estética dental. Confía en sus manos.',

        contacto: 'Para contactarnos:\n\n☎️ Teléfono: 925 513 360\n💬 WhatsApp: 925 513 360\n📍 Ubicación: Lima, Perú\n⏰ Horarios: Lun-Sáb 8:00 AM - 12:00 PM, 3:00 PM - 8:00 PM\n\n¿Cómo puedo ayudarte?',

        default: 'Entendido. 😊 Puedo ayudarte con información sobre nuestros servicios, horarios, cómo agendar una cita o ubicación. ¿Cuál es tu pregunta?'
    },

    // Mensajes del sitio
    messages: {
        welcome: '¡Bienvenido al Centro Odontológico Dental Rojas!',
        contactSuccess: '¡Mensaje enviado exitosamente! Nos pondremos en contacto pronto.',
        contactError: 'Error al enviar el mensaje. Por favor intenta nuevamente.',
        formValidation: 'Por favor completa todos los campos requeridos.',
        chatbotWelcome: '¡Hola! Bienvenido al Centro Odontológico Dental Rojas. ¿En qué puedo ayudarte hoy? 😊'
    },

    // Configuraciones de animación
    animations: {
        enableParallax: true,
        enableScrollReveal: true,
        enableCounterAnimation: true,
        scrollRevealDuration: 600,
        transitionDuration: 300
    },

    // SEO
    seo: {
        title: 'Centro Odontológico Dental Rojas | Dentista en Lima',
        description: 'Servicios dentales de calidad en Lima, Perú. Rehabilitación oral, implantes, ortodoncia y más con el Dr. Cynton W. Rojas Rivera.',
        keywords: 'odontología, dentista, lima, implantes, ortodoncia, blanqueamiento, periodoncia',
        author: 'Dr. Cynton W. Rojas Rivera'
    },

    // Configuración de la aplicación
    app: {
        version: '1.0.0',
        lastUpdated: '2024-11-24',
        debugMode: false,
        enableServiceWorker: false
    }
};

// Exportar configuración para usar en otros scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = siteConfig;
}

// O usar globalmente
window.siteConfig = siteConfig;
