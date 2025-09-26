// Quote System
let quoteItems = [];

// Quote Management Functions
function addToQuote() {
    if (!currentModalProduct) return;
    
    const existingItem = quoteItems.find(item => item.id === currentModalProduct.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        quoteItems.push({
            id: currentModalProduct.id,
            name: currentModalProduct.name,
            type: currentModalProduct.type,
            price: currentModalProduct.price,
            quantity: 1
        });
    }
    
    updateCartCount();
    updateQuoteTable();
    closeProductModal();
    
    // Save to localStorage
    saveToLocalStorage('quoteItems', quoteItems);
    
    // Show success message
    showNotification('Producto agregado a la cotización', 'success');
}

function updateCartCount() {
    const totalItems = quoteItems.reduce((sum, item) => sum + item.quantity, 0);
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = totalItems;
        
        // Add animation
        cartCount.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 200);
    }
}

function updateQuoteTable() {
    const tableBody = document.getElementById('quoteTableBody');
    const totalElement = document.getElementById('quoteTotal');
    
    if (!tableBody || !totalElement) return;
    
    if (quoteItems.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="5" class="text-center" style="padding: 2rem; color: #6b7280;">
                    <i class="fas fa-shopping-cart" style="font-size: 2rem; margin-bottom: 1rem; display: block;"></i>
                    No hay productos en la cotización
                </td>
            </tr>
        `;
        totalElement.textContent = '0';
        return;
    }
    
    tableBody.innerHTML = quoteItems.map(item => `
        <tr>
            <td>
                <div style="font-weight: 600; color: #1e3a8a;">${item.name}</div>
                <div style="font-size: 0.9rem; color: #6b7280;">${item.type}</div>
            </td>
            <td>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)" title="Disminuir cantidad">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)" title="Aumentar cantidad">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </td>
            <td style="text-align: right; font-weight: 500;">$${formatPrice(item.price)}</td>
            <td style="text-align: right; font-weight: 600; color: #1e3a8a;">$${formatPrice(item.price * item.quantity)}</td>
            <td style="text-align: center;">
                <button class="btn-remove" onclick="removeFromQuote(${item.id})" title="Eliminar producto">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
    
    const total = quoteItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalElement.textContent = formatPrice(total);
}

function updateQuantity(itemId, change) {
    const item = quoteItems.find(item => item.id === itemId);
    if (!item) return;
    
    item.quantity += change;
    
    if (item.quantity <= 0) {
        removeFromQuote(itemId);
    } else {
        updateCartCount();
        updateQuoteTable();
        saveToLocalStorage('quoteItems', quoteItems);
    }
}

function removeFromQuote(itemId) {
    const itemName = quoteItems.find(item => item.id === itemId)?.name || 'Producto';
    
    quoteItems = quoteItems.filter(item => item.id !== itemId);
    updateCartCount();
    updateQuoteTable();
    saveToLocalStorage('quoteItems', quoteItems);
    
    showNotification(`${itemName} eliminado de la cotización`, 'info');
}

function clearQuote() {
    if (quoteItems.length === 0) {
        showNotification('La cotización ya está vacía', 'info');
        return;
    }
    
    if (confirm('¿Estás seguro de que quieres limpiar toda la cotización?')) {
        quoteItems = [];
        updateCartCount();
        updateQuoteTable();
        saveToLocalStorage('quoteItems', quoteItems);
        showNotification('Cotización limpiada', 'info');
    }
}

// Load quote from localStorage on page load
function loadQuoteFromStorage() {
    const savedQuote = loadFromLocalStorage('quoteItems', []);
    if (savedQuote && Array.isArray(savedQuote)) {
        quoteItems = savedQuote;
        updateCartCount();
    }
}

// Export quote data
function exportQuoteData() {
    if (quoteItems.length === 0) {
        showNotification('No hay productos en la cotización para exportar', 'warning');
        return;
    }
    
    const quoteData = {
        items: quoteItems,
        total: quoteItems.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        date: new Date().toISOString(),
        itemCount: quoteItems.reduce((sum, item) => sum + item.quantity, 0)
    };
    
    const dataStr = JSON.stringify(quoteData, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `cotizacion_stdtec_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    
    showNotification('Cotización exportada exitosamente', 'success');
}

// Import quote data
function importQuoteData(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const quoteData = JSON.parse(e.target.result);
            if (quoteData.items && Array.isArray(quoteData.items)) {
                quoteItems = quoteData.items;
                updateCartCount();
                updateQuoteTable();
                saveToLocalStorage('quoteItems', quoteItems);
                showNotification('Cotización importada exitosamente', 'success');
            } else {
                showNotification('Formato de archivo inválido', 'error');
            }
        } catch (error) {
            showNotification('Error al leer el archivo', 'error');
        }
    };
    reader.readAsText(file);
}

// Share quote via WhatsApp
function shareQuoteWhatsApp() {
    if (quoteItems.length === 0) {
        showNotification('No hay productos en la cotización para compartir', 'warning');
        return;
    }
    
    const total = quoteItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = quoteItems.reduce((sum, item) => sum + item.quantity, 0);
    
    let message = `🛒 *Cotización STD TEC*\n\n`;
    message += `📅 Fecha: ${new Date().toLocaleDateString('es-MX')}\n`;
    message += `📦 Productos: ${itemCount} artículo(s)\n\n`;
    
    quoteItems.forEach((item, index) => {
        message += `${index + 1}. *${item.name}*\n`;
        message += `   Tipo: ${item.type}\n`;
        message += `   Cantidad: ${item.quantity}\n`;
        message += `   Precio: $${formatPrice(item.price)}\n`;
        message += `   Subtotal: $${formatPrice(item.price * item.quantity)}\n\n`;
    });
    
    message += `💰 *TOTAL: $${formatPrice(total)}*\n\n`;
    message += `📞 Para procesar esta cotización, contáctanos:\n`;
    message += `WhatsApp: +52 427 371 9797\n`;
    message += `Email: cyberstdtec@gmail.com`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/524273719797?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}

// Share quote via Email
function shareQuoteEmail() {
    if (quoteItems.length === 0) {
        showNotification('No hay productos en la cotización para compartir', 'warning');
        return;
    }
    
    const total = quoteItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = quoteItems.reduce((sum, item) => sum + item.quantity, 0);
    
    const subject = `Cotización STD TEC - ${new Date().toLocaleDateString('es-MX')}`;
    
    let body = `Cotización STD TEC\n\n`;
    body += `Fecha: ${new Date().toLocaleDateString('es-MX')}\n`;
    body += `Productos: ${itemCount} artículo(s)\n\n`;
    body += `DETALLE:\n`;
    body += `${'='.repeat(50)}\n`;
    
    quoteItems.forEach((item, index) => {
        body += `${index + 1}. ${item.name}\n`;
        body += `   Tipo: ${item.type}\n`;
        body += `   Cantidad: ${item.quantity}\n`;
        body += `   Precio: $${formatPrice(item.price)}\n`;
        body += `   Subtotal: $${formatPrice(item.price * item.quantity)}\n\n`;
    });
    
    body += `${'='.repeat(50)}\n`;
    body += `TOTAL: $${formatPrice(total)}\n\n`;
    body += `Para procesar esta cotización, favor de contactar:\n`;
    body += `WhatsApp: +52 427 371 9797\n`;
    body += `Email: cyberstdtec@gmail.com\n\n`;
    body += `STD TEC - Tienda en Linea, lo mejor en calidad y tecnologia`;
    
    const encodedSubject = encodeURIComponent(subject);
    const encodedBody = encodeURIComponent(body);
    const emailUrl = `mailto:?subject=${encodedSubject}&body=${encodedBody}`;
    
    window.location.href = emailUrl;
}

// Initialize quote system
function initializeQuoteSystem() {
    loadQuoteFromStorage();
    
    // Add export/import buttons if needed
    const quoteActions = document.querySelector('.quote-actions');
    if (quoteActions) {
        // Add share buttons with consistent styling
        const shareButtons = document.createElement('div');
        shareButtons.className = 'share-buttons';
        shareButtons.style.cssText = 'display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-top: 1rem;';
        
        shareButtons.innerHTML = `
            <button class="btn-whatsapp-share" onclick="shareQuoteWhatsApp()">
                <i class="fab fa-whatsapp"></i>
                Compartir WhatsApp
            </button>
            <button class="btn-email-share" onclick="shareQuoteEmail()">
                <i class="fas fa-envelope"></i>
                Compartir Email
            </button>
        `;
        
        quoteActions.appendChild(shareButtons);
    }
}

// Add service directly to quote
function addServiceToQuote(serviceId) {
    try {
        const service = services.find(s => s.id === serviceId);
        if (!service) {
            showNotification('Servicio no encontrado', 'error');
            return;
        }
        
        // Check if service already exists in quote
        const existingItem = quoteItems.find(item => item.id === serviceId);
        
        if (existingItem) {
            existingItem.quantity += 1;
            showNotification(`${service.name} - Cantidad actualizada en cotización`, 'success');
        } else {
            quoteItems.push({
                id: service.id,
                name: service.name,
                type: service.type,
                price: service.price,
                quantity: 1,
                category: service.category || 'Servicios'
            });
            showNotification(`${service.name} agregado a cotización`, 'success');
        }
        
        updateCartCount();
        updateQuoteTable();
        saveToLocalStorage('quoteItems', quoteItems);
        
    } catch (error) {
        console.error('Error adding service to quote:', error);
        showNotification('Error al agregar servicio a cotización', 'error');
    }
}
