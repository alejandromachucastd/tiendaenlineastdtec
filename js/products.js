// Products Dataset
const products = [
    // Computadoras
    {
        id: 1,
        category: "Computadoras",
        name: "Laptop HP Pavilion 15",
        type: "Laptop",
        price: 12166,
        description: "Intel Core i5, 8GB RAM, SSD 256GB. Ideal para trabajo y entretenimiento.",
        images: ["compuimg1.jpg", "compuimg1_1.jpg", "compuimg1_2.jpg"]
    },
    {
        id: 2,
        category: "Computadoras",
        name: "Desktop Dell 3040 Mini Tower",
        type: "Desktop",
        price: 4425,
        description: "Core i5, 16GB RAM. Potente para oficina.",
        images: ["compuimg2.jpg", "compuimg2_1.jpg", "compuimg2_2.jpg"]
    },
    {
        id: 3,
        category: "Computadoras",
        name: "Apple 2025 MacBook Air",
        type: "Laptop",
        price: 37799,
        description: "Chip M2, perfecta para creativos y profesionales.",
        images: ["compuimg3.jpg", "compuimg3_1.jpg", "compuimg3_2.jpg"]
    },
    {
        id: 4,
        category: "Computadoras",
        name: "Dell Optiplex 7050",
        type: "Desktop",
        price: 6299,
        description: "Dell Optiplex 7050 SFF PC de computadora con Monitor FHD de 24 Pulgadas (1920 x 1080), Intel Core i5-7500 de 4 núcleos 3.40GHz 16GB DDR4 RAM, 512GB SSD WiFi, BT, Windows 11 Pro",
        images: ["compuimg4.jpg", "compuimg4_1.jpg", "compuimg4_2.jpg"]
    },
    {
        id: 5,
        category: "Computadoras",
        name: "Dell OptiPlex 7050 Micro computadora",
        type: "Desktop",
        price: 4043,
        description: "Dell OptiPlex 7050 Micro computadora, Intel Quad Core i5-6500T hasta 3.1GHz, 16G DDR4, 256G SSD, Windows 10 Pro 64 bit-Multi-Language Compatible con inglés/español/francés (reacondicionado)",
        images: ["compuimg5.jpg", "compuimg5_1.jpg", "compuimg5_2.jpg"]
    },
    
    // Impresoras
    {
        id: 6,
        category: "Impresoras",
        name: "HP Impresora Laser 107w",
        type: "Láser",
        price: 3009,
        description: "HP Impresora Laser 107w, Láser, Impresión en Negro, Wi-Fi, USB, Impresión y escanéo desde HP Smart App, Apple Air Print, Bandeja de 150 hojas, Pantalla LED (4ZB78A)",
        images: ["impresora1.jpg", "impresora1_1.jpg", "impresora1_2.jpg"]
    },
    {
        id: 7,
        category: "Impresoras",
        name: "HP Laser MFP 137fnw",
        type: "Multifunción",
        price: 5599,
        description: "Impresora multifuncional 3 en 1 a color Epson Ecotank L3251 ideal para familias, estudiantes y profesionales",
        images: ["impresora2.jpg", "impresora2_1.jpg", "impresora2_2.jpg"]
    },
    {
        id: 8,
        category: "Impresoras",
        name: "Epson Ecotank Impresora Multifuncional a Color L3251",
        type: "Inkjet",
        price: 5593,
        description: "HP Impresora Multifuncional Laserjet M141W, Blanco y Negro, Impresora para Pequeñas oficinas, Impresión, Copia, escaneado, WiFi, USB, Smart App, Tamaño Compacto (7MD74A)",
        images: ["impresora3.jpg", "impresora3_1.jpg", "impresora3_2.jpg"]
    },
    {
        id: 9,
        category: "Impresoras",
        name: "Epson Ecotank Impresora a Color L1250",
        type: "Inkjet",
        price: 4193,
        description: "Impresora a color Epson Ecotank L1250 ideal para familias y estudiantes",
        images: ["impresora4.jpg", "impresora4_1.jpg", "impresora4_2.jpg"]
    },
    {
        id: 10,
        category: "Impresoras",
        name: "Canon Impresora de Inyección de Tinta MegaTank G2170",
        type: "Inkjet",
        price: 4619,
        description: "Imprima hasta 6.000 páginas en blanco y negro y 7.700 en color. Hasta 7,600 (Blanco y Negro) / 8,100 (Color) Páginas en modo economia, con solo un juego de tintas",
        images: ["impresora5.jpg", "impresora5_1.jpg", "impresora5_2.jpg"]
    },
    
    // Audio y Video
    {
        id: 11,
        category: "Audio y Video",
        name: "Sony Audifonos WH-CH520",
        type: "Audífonos",
        price: 1119,
        description: "Sony Audífonos inalámbricos on-Ear WH-CH520 hasta 50 Horas de duración de batería, Negro (Versión Nacional)",
        images: ["audio1.jpg", "audio1_1.jpg", "audio1_2.jpg"]
    },
    {
        id: 12,
        category: "Audio y Video",
        name: "QCY H3 Audífonos Inalámbricos",
        type: "Audífonos",
        price: 827,
        description: "QCY H3 Audífonos Inalámbricos Bluetooth 5.4, Cancelación Activa de Ruido, Hi-Res Audio, Diadema Plegables Auriculares Over Ear, 60 Horas de Reproducción Compatible con iOS/Android",
        images: ["audio2.jpg", "audio2_1.jpg", "audio2_2.jpg"]
    },
    {
        id: 13,
        category: "Audio y Video",
        name: "HUAWEI FreeBuds SE 2",
        type: "Audífonos",
        price: 725,
        description: "HUAWEI FreeBuds SE 2 - Auriculares 40 Horas de Batería, Protección IP54 contra el Polvo y Las Salpicaduras, Bluetooth 5.3, iOS y Android, Audifonos Inalambricos, Blanco Cerámico",
        images: ["audio3.jpg", "audio3_1.jpg", "audio3_2.jpg"]
    },
    {
        id: 14,
        category: "Audio y Video",
        name: "Monitor Curvo 27 Vedd",
        type: "Monitor",
        price: 3198,
        description: "Vedd® Computadoras Monitor Curvo Gamer 27 pulgadas Pantalla 1ms 200hz Full HD Altavoces Integrados 10W Panel VA AMD FreeSync Hdmi2.0 DP1.4 Color Negro",
        images: ["audio4.jpg", "audio4_1.jpg", "audio4_2.jpg"]
    },
    {
        id: 15,
        category: "Audio y Video",
        name: "Monitor Curvo 24 FYHX",
        type: "Monitor",
        price: 2666,
        description: "Monitor Gamer Curvo 24 Pulgadas 180Hz 1ms Response Time Full HD FreeSync HDMI DP Para Gaming",
        images: ["audio5.jpg", "audio5_1.jpg", "audio5_2.jpg"]
    }
];

// Software and Services Dataset
const services = [
    {
        id: 101,
        category: "Software",
        name: "Microsoft Office 365 Business",
        type: "Suite de Oficina",
        price: 2499,
        description: "Suite completa de productividad con Word, Excel, PowerPoint, Outlook y más. Licencia anual para 5 dispositivos con almacenamiento en la nube.",
        icon: "fas fa-file-alt"
    },
    {
        id: 102,
        category: "Software",
        name: "Adobe Creative Cloud",
        type: "Suite de Diseño",
        price: 4999,
        description: "Acceso completo a todas las aplicaciones de Adobe: Photoshop, Illustrator, Premiere Pro, After Effects y más. Suscripción anual con actualizaciones incluidas.",
        icon: "fas fa-paint-brush"
    },
    {
        id: 103,
        category: "Software",
        name: "Antivirus Kaspersky Total Security",
        type: "Seguridad",
        price: 1299,
        description: "Protección completa contra virus, malware y amenazas en línea. Licencia para 3 dispositivos por 1 año con soporte técnico incluido.",
        icon: "fas fa-shield-alt"
    },
    {
        id: 104,
        category: "Servicios",
        name: "Soporte Técnico Premium",
        type: "Servicio Técnico",
        price: 1999,
        description: "Soporte técnico especializado 24/7 para todos tus dispositivos. Incluye instalación remota, mantenimiento preventivo y resolución de problemas.",
        icon: "fas fa-tools"
    },
    {
        id: 105,
        category: "Servicios",
        name: "Backup en la Nube Empresarial",
        type: "Almacenamiento",
        price: 899,
        description: "Respaldo automático y seguro de todos tus archivos importantes. 1TB de almacenamiento en la nube con sincronización automática y recuperación rápida.",
        icon: "fas fa-cloud-upload-alt"
    },
    {
        id: 106,
        category: "Servicios",
        name: "Consultoría en Ciberseguridad",
        type: "Consultoría",
        price: 3500,
        description: "Evaluación completa de seguridad informática para tu empresa. Incluye análisis de vulnerabilidades, recomendaciones y plan de implementación.",
        icon: "fas fa-user-shield"
    }
];
