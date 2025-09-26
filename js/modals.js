// Modal Management
let currentModalProduct = null;
let currentImageIndex = 0;

// Product Modal Functions
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    currentModalProduct = product;
    currentImageIndex = 0;
    
    // Update modal content
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductType').textContent = product.type;
    document.getElementById('modalProductPrice').textContent = `$${formatPrice(product.price)}`;
    document.getElementById('modalProductDescription').textContent = product.description;
    
    // Setup images
    setupModalImages(product);
    
    // Show modal
    document.getElementById('productModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function openServiceModal(serviceId) {
    const service = services.find(s => s.id === serviceId);
    if (!service) return;
    
    currentModalProduct = service;
    
    // Update modal content
    document.getElementById('modalProductName').textContent = service.name;
    document.getElementById('modalProductType').textContent = service.type;
    document.getElementById('modalProductPrice').textContent = `$${formatPrice(service.price)}`;
    document.getElementById('modalProductDescription').textContent = service.description;
    
    // Setup service icon instead of images
    const mainImageContainer = document.querySelector('.main-image-container');
    const thumbnailContainer = document.getElementById('modalThumbnails');
    const imageNav = document.getElementById('imageNav');
    
    mainImageContainer.innerHTML = `
        <div class="no-image-placeholder" style="font-size: 4rem; color: #3b82f6;">
            <i class="${service.icon}"></i>
        </div>
    `;
    thumbnailContainer.innerHTML = '';
    imageNav.style.display = 'none';
    
    // Show modal
    document.getElementById('productModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function setupModalImages(product) {
    const mainImage = document.getElementById('modalMainImage');
    const thumbnailContainer = document.getElementById('modalThumbnails');
    const imageNav = document.getElementById('imageNav');
    
    if (!product.images || product.images.length === 0) {
        // No images available
        const mainImageContainer = document.querySelector('.main-image-container');
        mainImageContainer.innerHTML = createNoImagePlaceholder();
        thumbnailContainer.innerHTML = '';
        imageNav.style.display = 'none';
        return;
    }
    
    // Set main image
    mainImage.src = `images/${product.images[0]}`;
    mainImage.alt = product.name;
    mainImage.style.display = 'block';
    mainImage.onerror = function() {
        this.parentElement.innerHTML = createNoImagePlaceholder();
    };
    
    // Show/hide navigation
    imageNav.style.display = product.images.length > 1 ? 'flex' : 'none';
    
    // Create thumbnails
    if (product.images.length > 1) {
        thumbnailContainer.innerHTML = product.images.map((image, index) => `
            <img src="images/${image}" alt="${product.name}" class="thumbnail ${index === 0 ? 'active' : ''}" 
                 onclick="setModalImage(${index})"
                 onerror="this.style.display='none'">
        `).join('');
    } else {
        thumbnailContainer.innerHTML = '';
    }
}

function setModalImage(index) {
    if (!currentModalProduct || !currentModalProduct.images) return;
    
    currentImageIndex = index;
    const mainImage = document.getElementById('modalMainImage');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    mainImage.src = `images/${currentModalProduct.images[index]}`;
    
    // Update active thumbnail
    thumbnails.forEach((thumb, i) => {
        thumb.classList.toggle('active', i === index);
    });
}

function changeModalImage(direction) {
    if (!currentModalProduct || !currentModalProduct.images || currentModalProduct.images.length <= 1) return;
    
    let newIndex = currentImageIndex + direction;
    
    if (newIndex < 0) {
        newIndex = currentModalProduct.images.length - 1;
    } else if (newIndex >= currentModalProduct.images.length) {
        newIndex = 0;
    }
    
    setModalImage(newIndex);
}

function closeProductModal() {
    document.getElementById('productModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    currentModalProduct = null;
}

// Quote Modal Functions
function toggleQuoteModal() {
    const modal = document.getElementById('quoteModal');
    const isVisible = modal.style.display === 'block';
    
    if (isVisible) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    } else {
        updateQuoteTable();
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Client Form Modal Functions
function showClientForm() {
    if (quoteItems.length === 0) {
        showNotification('Agrega productos a la cotización primero', 'warning');
        return;
    }
    
    document.getElementById('clientModal').style.display = 'block';
}

function closeClientModal() {
    document.getElementById('clientModal').style.display = 'none';
    document.getElementById('clientForm').reset();
}

function handleClientFormSubmit(e) {
    e.preventDefault();
    
    const clientName = document.getElementById('clientName').value.trim();
    const clientPhone = document.getElementById('clientPhone').value.trim();
    const clientEmail = document.getElementById('clientEmail').value.trim();
    
    // Validation
    if (!clientName) {
        showNotification('Por favor ingresa tu nombre', 'warning');
        return;
    }
    
    if (!clientPhone) {
        showNotification('Por favor ingresa tu teléfono', 'warning');
        return;
    }
    
    if (!clientEmail || !validateEmail(clientEmail)) {
        showNotification('Por favor ingresa un email válido', 'warning');
        return;
    }
    
    const clientData = {
        name: clientName,
        phone: clientPhone,
        email: clientEmail
    };
    
    generatePDF(clientData);
    closeClientModal();
}

// Modal Event Listeners Setup
function setupModalEventListeners() {
    // Modal close on outside click
    window.addEventListener('click', function(event) {
        const productModal = document.getElementById('productModal');
        const quoteModal = document.getElementById('quoteModal');
        const clientModal = document.getElementById('clientModal');
        
        if (event.target === productModal) {
            closeProductModal();
        }
        if (event.target === quoteModal) {
            toggleQuoteModal();
        }
        if (event.target === clientModal) {
            closeClientModal();
        }
    });
    
    // Escape key to close modals
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const productModal = document.getElementById('productModal');
            const quoteModal = document.getElementById('quoteModal');
            const clientModal = document.getElementById('clientModal');
            
            if (productModal.style.display === 'block') {
                closeProductModal();
            }
            if (quoteModal.style.display === 'block') {
                toggleQuoteModal();
            }
            if (clientModal.style.display === 'block') {
                closeClientModal();
            }
        }
    });
    
    // Client form submission
    const clientForm = document.getElementById('clientForm');
    if (clientForm) {
        clientForm.addEventListener('submit', handleClientFormSubmit);
    }
    
    // Arrow key navigation for images
    document.addEventListener('keydown', function(event) {
        const productModal = document.getElementById('productModal');
        if (productModal.style.display === 'block' && currentModalProduct && currentModalProduct.images) {
            if (event.key === 'ArrowLeft') {
                changeModalImage(-1);
            } else if (event.key === 'ArrowRight') {
                changeModalImage(1);
            }
        }
    });
}

// Initialize Modal System
function initializeModals() {
    setupModalEventListeners();
    
    // Add modal backdrop click handlers
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    });
}
