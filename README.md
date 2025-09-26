# STD TEC - Tienda en Línea

Una tienda en línea moderna y completa para STD TEC, desarrollada con HTML, CSS y JavaScript puro, con sistema de cotizaciones dinámico y generación de PDF.

## 🚀 Características Principales

### ✅ **Diseño Moderno y Responsive**
- Colores corporativos: azul (#1e3a8a), gris y blanco
- Navegación fija con menú hamburguesa para móviles
- Animaciones CSS suaves y efectos hover
- Diseño adaptable para todos los dispositivos

### ✅ **Catálogo de Productos Completo**
- **15 productos físicos** en 3 categorías:
  - **Computadoras**: 5 productos (Laptops y Desktops)
  - **Impresoras**: 5 productos (Láser, Inkjet, Multifunción)
  - **Audio y Video**: 5 productos (Audífonos y Monitores)
- **6 servicios y software** con íconos personalizados
- Filtrado por categorías
- Búsqueda en tiempo real
- Cards integradas con información completa

### ✅ **Sistema de Modales Avanzado**
- Modal de producto con galería de hasta 3 imágenes
- Navegación entre imágenes con flechas y thumbnails
- Información completa del producto
- Botón "Agregar a Cotización"

### ✅ **Módulo de Cotizaciones Dinámico**
- Agregar productos múltiples veces
- Tabla con: producto, cantidad, precio unitario, subtotal
- Controles de cantidad (+/-)
- Eliminar productos individuales
- Total acumulado en tiempo real
- Persistencia en localStorage

### ✅ **Generación de PDF Profesional**
- Formulario de datos del cliente con validación
- PDF con logo y branding de STD TEC
- Tabla detallada de productos
- Términos y condiciones
- Información de contacto
- Numeración automática de cotizaciones

### ✅ **Aviso Corporativo**
- Banner informativo sobre el proceso actual
- Mensaje sobre cotizaciones via WhatsApp/email
- Seguimiento en tiempo real

## 📁 Estructura del Proyecto

```
tienda-en-linea/
├── index.html              # Página principal
├── styles.css             # Estilos CSS completos
├── js/                    # Archivos JavaScript modulares
│   ├── products.js        # Dataset de productos y servicios
│   ├── utils.js          # Funciones utilitarias
│   ├── modals.js         # Sistema de modales
│   ├── quotes.js         # Módulo de cotizaciones
│   ├── pdf.js            # Generación de PDF
│   └── main.js           # Controlador principal
├── images/               # Carpeta para imágenes de productos
│   └── README.md         # Guía de imágenes
└── README.md             # Este archivo
```

## 🛍️ Productos y Servicios

### Computadoras (5 productos)
1. **Laptop HP Pavilion 15** - $12,166
2. **Desktop Dell 3040 Mini Tower** - $4,425
3. **Apple 2025 MacBook Air** - $37,799
4. **Dell Optiplex 7050** - $6,299
5. **Dell OptiPlex 7050 Micro** - $4,043

### Impresoras (5 productos)
6. **HP Impresora Laser 107w** - $3,009
7. **HP Laser MFP 137fnw** - $5,599
8. **Epson Ecotank L3251** - $5,593
9. **Epson Ecotank L1250** - $4,193
10. **Canon MegaTank G2170** - $4,619

### Audio y Video (5 productos)
11. **Sony Audifonos WH-CH520** - $1,119
12. **QCY H3 Audífonos** - $827
13. **HUAWEI FreeBuds SE 2** - $725
14. **Monitor Curvo 27 Vedd** - $3,198
15. **Monitor Curvo 24 FYHX** - $2,666

### Software y Servicios (6 productos)
16. **Microsoft Office 365 Business** - $2,499
17. **Adobe Creative Cloud** - $4,999
18. **Antivirus Kaspersky** - $1,299
19. **Soporte Técnico Premium** - $1,999
20. **Backup en la Nube** - $899
21. **Consultoría en Ciberseguridad** - $3,500

## 🖼️ Convención de Imágenes

- **Computadoras**: `compuimg1.jpg`, `compuimg1_1.jpg`, `compuimg1_2.jpg`
- **Impresoras**: `impresora1.jpg`, `impresora1_1.jpg`, `impresora1_2.jpg`
- **Audio y Video**: `audio1.jpg`, `audio1_1.jpg`, `audio1_2.jpg`
- **Software/Servicios**: Sin imágenes (usan íconos Font Awesome)

## 🚀 Instalación y Uso

1. **Descarga todos los archivos** del proyecto
2. **Crea la carpeta `images`** si no existe
3. **Agrega las imágenes** siguiendo la convención de nombres
4. **Abre `index.html`** en tu navegador
5. **¡Disfruta de la tienda!**

## 📱 Funcionalidades Técnicas

### JavaScript Modular
- **products.js**: Dataset estático de productos y servicios
- **utils.js**: Funciones utilitarias y helpers
- **modals.js**: Sistema completo de modales
- **quotes.js**: Módulo de cotizaciones con localStorage
- **pdf.js**: Generación de PDF con jsPDF
- **main.js**: Controlador principal de la aplicación

### CSS Avanzado
- Variables CSS para colores corporativos
- Grid y Flexbox para layouts responsive
- Animaciones y transiciones suaves
- Media queries para dispositivos móviles
- Sistema de notificaciones integrado

### Características Especiales
- **Persistencia**: Las cotizaciones se guardan en localStorage
- **Validación**: Formularios con validación completa
- **Accesibilidad**: Navegación por teclado y ARIA labels
- **Performance**: Lazy loading de imágenes
- **UX**: Notificaciones en tiempo real

## 🔧 Personalización

### Cambiar Productos
Edita el array `products` en `js/products.js`:
```javascript
{
    id: 1,
    category: "Computadoras",
    name: "Nuevo Producto",
    type: "Tipo",
    price: 1000,
    description: "Descripción del producto",
    images: ["imagen1.jpg", "imagen2.jpg", "imagen3.jpg"]
}
```

### Modificar Colores
Edita las variables CSS en `styles.css`:
```css
:root {
    --primary-blue: #1e3a8a;
    --light-blue: #3b82f6;
    --gray: #6b7280;
}
```

### Agregar Funcionalidades
- Edita `js/main.js` para funciones principales
- Agrega nuevos módulos en la carpeta `js/`
- Incluye los archivos en `index.html`

## 📞 Información de Contacto

- **WhatsApp**: +52 123 456 7890
- **Email**: ventas@stdtec.com
- **Empresa**: STD TEC - Soluciones Tecnológicas

## 🔄 Próximas Mejoras

- [ ] Base de datos real para productos
- [ ] Sistema de usuarios y autenticación
- [ ] Pasarela de pagos integrada
- [ ] Panel de administración
- [ ] API REST para gestión de productos
- [ ] Carrito de compras persistente
- [ ] Sistema de inventario
- [ ] Análisis y métricas

## 📋 Notas Técnicas

- **Navegadores**: Compatible con navegadores modernos
- **Responsive**: Optimizado para móviles, tablets y desktop
- **SEO**: Estructura HTML semántica
- **Performance**: Optimizado para carga rápida
- **Mantenimiento**: Código modular y bien documentado

---

**STD TEC** - Soluciones Tecnológicas y Servicios Especializados 🚀💻📱
