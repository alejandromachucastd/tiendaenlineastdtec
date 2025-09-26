// Main Application Controller
let currentProducts = [...products];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const servicesGrid = document.getElementById('servicesGrid');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    try {
        // Initialize all modules
        displayProducts(products);
        displayServices(services);
        setupEventListeners();
        setupSmoothScrolling();
        setupMobileNavigation();
        initializeModals();
        initializeQuoteSystem();
        addScrollToTopButton();
        
        // Load saved quote
        loadQuoteFromStorage();
        
        showNotification('¡Bienvenido a STD TEC!', 'success');
    } catch (error) {
        handleError(error, 'initializing app');
    }
}

function setupEventListeners() {
    try {
        // Category filter buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', handleCategoryFilter);
        });
        
        // Navigation links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', handleNavigation);
        });
        
        // Search functionality (if search input exists)
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', debounce(handleSearch, 300));
        }
        
    } catch (error) {
        handleError(error, 'setting up event listeners');
    }
}

function handleCategoryFilter(e) {
    try {
        const category = e.target.dataset.category;
        
        // Update active filter button
        filterButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        
        // Filter products
        if (category === 'all') {
            currentProducts = [...products];
        } else {
            currentProducts = products.filter(product => product.category === category);
        }
        
        displayProducts(currentProducts);
    } catch (error) {
        handleError(error, 'filtering products');
    }
}

function handleSearch(e) {
    try {
        const searchTerm = e.target.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            currentProducts = [...products];
        } else {
            currentProducts = products.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.type.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm)
            );
        }
        
        displayProducts(currentProducts);
    } catch (error) {
        handleError(error, 'searching products');
    }
}

function displayProducts(productsToShow) {
    if (!productsGrid) return;
    
    try {
        if (productsToShow.length === 0) {
            productsGrid.innerHTML = `
                <div class="no-products" style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: #6b7280;">
                    <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; display: block;"></i>
                    <h3 style="margin-bottom: 0.5rem;">No se encontraron productos</h3>
                    <p>Intenta con otra categoría o término de búsqueda</p>
                </div>
            `;
            return;
        }
        
        productsGrid.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
        
        // Add fade-in animation
        const productCards = document.querySelectorAll('.product-card');
        addFadeInAnimation(productCards);
        
    } catch (error) {
        handleError(error, 'displaying products');
    }
}

function createProductCard(product) {
    const hasImages = product.images && product.images.length > 0;
    const formattedPrice = formatPrice(product.price);
    
    return `
        <div class="product-card" onclick="openProductModal(${product.id})" data-product-id="${product.id}">
            <div class="product-image-container">
                ${hasImages ? 
                    `<img src="images/${product.images[0]}" alt="${product.name}" class="product-image" 
                         onerror="handleImageError(this)"
                         loading="lazy">` 
                    : createNoImagePlaceholder()
                }
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-type">${product.type}</div>
                <div class="product-price">$${formattedPrice}</div>
                <div class="product-description">${truncateText(product.description, 100)}</div>
            </div>
        </div>
    `;
}

function displayServices(servicesToShow) {
    if (!servicesGrid) return;
    
    try {
        servicesGrid.innerHTML = servicesToShow.map(service => createServiceCard(service)).join('');
        
        // Add fade-in animation
        const serviceCards = document.querySelectorAll('.service-card');
        addFadeInAnimation(serviceCards, 150);
        
    } catch (error) {
        handleError(error, 'displaying services');
    }
}

function createServiceCard(service) {
    const formattedPrice = formatPrice(service.price);
    
    return `
        <div class="service-card fade-in" data-service-id="${service.id}">
            <div class="service-icon">
                <i class="${service.icon}"></i>
            </div>
            <h3>${service.name}</h3>
            <div class="product-type">${service.type}</div>
            <div class="product-price">$${formattedPrice}</div>
            <p>${truncateText(service.description, 120)}</p>
            <div class="service-actions">
                <button class="btn-add-to-cart" onclick="addServiceToQuote(${service.id})" type="button">
                    <i class="fas fa-cart-plus"></i>
                    Agregar al Carrito
                </button>
            </div>
        </div>
    `;
}

// Advanced search functionality
function setupAdvancedSearch() {
    const searchContainer = document.querySelector('.search-container');
    if (!searchContainer) return;
    
    const advancedSearchHTML = `
        <div class="advanced-search" style="margin-top: 1rem;">
            <div class="search-filters">
                <select id="priceRange" class="search-filter">
                    <option value="">Rango de precio</option>
                    <option value="0-5000">$0 - $5,000</option>
                    <option value="5000-15000">$5,000 - $15,000</option>
                    <option value="15000-30000">$15,000 - $30,000</option>
                    <option value="30000+">$30,000+</option>
                </select>
                <select id="productType" class="search-filter">
                    <option value="">Tipo de producto</option>
                    <option value="Laptop">Laptop</option>
                    <option value="Desktop">Desktop</option>
                    <option value="Láser">Láser</option>
                    <option value="Inkjet">Inkjet</option>
                    <option value="Multifunción">Multifunción</option>
                    <option value="Audífonos">Audífonos</option>
                    <option value="Monitor">Monitor</option>
                </select>
            </div>
        </div>
    `;
    
    searchContainer.insertAdjacentHTML('beforeend', advancedSearchHTML);
    
    // Add event listeners for advanced filters
    document.getElementById('priceRange').addEventListener('change', applyAdvancedFilters);
    document.getElementById('productType').addEventListener('change', applyAdvancedFilters);
}

function applyAdvancedFilters() {
    try {
        const priceRange = document.getElementById('priceRange').value;
        const productType = document.getElementById('productType').value;
        const searchTerm = document.getElementById('searchInput')?.value.toLowerCase().trim() || '';
        
        let filteredProducts = [...products];
        
        // Apply text search
        if (searchTerm) {
            filteredProducts = filteredProducts.filter(product => 
                product.name.toLowerCase().includes(searchTerm) ||
                product.type.toLowerCase().includes(searchTerm) ||
                product.category.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm)
            );
        }
        
        // Apply price filter
        if (priceRange) {
            if (priceRange === '30000+') {
                filteredProducts = filteredProducts.filter(product => product.price >= 30000);
            } else {
                const [min, max] = priceRange.split('-').map(Number);
                filteredProducts = filteredProducts.filter(product => 
                    product.price >= min && product.price <= max
                );
            }
        }
        
        // Apply type filter
        if (productType) {
            filteredProducts = filteredProducts.filter(product => product.type === productType);
        }
        
        currentProducts = filteredProducts;
        displayProducts(currentProducts);
        
    } catch (error) {
        handleError(error, 'applying advanced filters');
    }
}

// Product comparison functionality
let comparisonList = [];

function addToComparison(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    if (comparisonList.find(p => p.id === productId)) {
        showNotification('El producto ya está en la comparación', 'warning');
        return;
    }
    
    if (comparisonList.length >= 3) {
        showNotification('Máximo 3 productos para comparar', 'warning');
        return;
    }
    
    comparisonList.push(product);
    updateComparisonUI();
    showNotification(`${product.name} agregado a comparación`, 'success');
}

function removeFromComparison(productId) {
    comparisonList = comparisonList.filter(p => p.id !== productId);
    updateComparisonUI();
}

function updateComparisonUI() {
    // Update comparison counter
    const comparisonCount = document.getElementById('comparisonCount');
    if (comparisonCount) {
        comparisonCount.textContent = comparisonList.length;
    }
    
    // Show/hide comparison button
    const comparisonBtn = document.getElementById('showComparison');
    if (comparisonBtn) {
        comparisonBtn.style.display = comparisonList.length > 1 ? 'block' : 'none';
    }
}

function showComparison() {
    if (comparisonList.length < 2) {
        showNotification('Selecciona al menos 2 productos para comparar', 'warning');
        return;
    }
    
    // Create comparison modal content
    const comparisonHTML = createComparisonTable();
    
    // Show in modal or new window
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'block';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 1000px;">
            <div class="modal-header">
                <h3>Comparación de Productos</h3>
                <span class="close" onclick="this.closest('.modal').remove()">&times;</span>
            </div>
            <div class="modal-body">
                ${comparisonHTML}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

function createComparisonTable() {
    const headers = ['Característica', ...comparisonList.map(p => p.name)];
    const rows = [
        ['Tipo', ...comparisonList.map(p => p.type)],
        ['Precio', ...comparisonList.map(p => `$${formatPrice(p.price)}`)],
        ['Categoría', ...comparisonList.map(p => p.category)],
        ['Descripción', ...comparisonList.map(p => truncateText(p.description, 100))]
    ];
    
    let tableHTML = '<table class="comparison-table" style="width: 100%; border-collapse: collapse;">';
    
    // Header
    tableHTML += '<thead><tr>';
    headers.forEach(header => {
        tableHTML += `<th style="padding: 1rem; border: 1px solid #e5e7eb; background: #f8f9fa;">${header}</th>`;
    });
    tableHTML += '</tr></thead>';
    
    // Body
    tableHTML += '<tbody>';
    rows.forEach(row => {
        tableHTML += '<tr>';
        row.forEach((cell, index) => {
            const style = index === 0 ? 'font-weight: 600; background: #f8f9fa;' : '';
            tableHTML += `<td style="padding: 1rem; border: 1px solid #e5e7eb; ${style}">${cell}</td>`;
        });
        tableHTML += '</tr>';
    });
    tableHTML += '</tbody></table>';
    
    return tableHTML;
}

// Initialize advanced features
function initializeAdvancedFeatures() {
    // Add comparison functionality to product cards
    const style = document.createElement('style');
    style.textContent = `
        .product-card {
            position: relative;
        }
        .product-card:hover .comparison-btn {
            opacity: 1;
        }
        .comparison-btn {
            position: absolute;
            top: 10px;
            right: 10px;
            background: #3b82f6;
            color: white;
            border: none;
            border-radius: 50%;
            width: 35px;
            height: 35px;
            cursor: pointer;
            opacity: 0;
            transition: opacity 0.3s ease;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    `;
    document.head.appendChild(style);
}

// Export functions for global access
window.openProductModal = openProductModal;
window.openServiceModal = openServiceModal;
window.setModalImage = setModalImage;
window.changeModalImage = changeModalImage;
window.closeProductModal = closeProductModal;
window.addToQuote = addToQuote;
window.toggleQuoteModal = toggleQuoteModal;
window.updateQuantity = updateQuantity;
window.removeFromQuote = removeFromQuote;
window.clearQuote = clearQuote;
window.showClientForm = showClientForm;
window.closeClientModal = closeClientModal;
window.generatePDF = generatePDF;
window.generateCatalogPDF = generateCatalogPDF;
window.addServiceToQuote = addServiceToQuote;
window.handleImageError = handleImageError;

