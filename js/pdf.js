// PDF Generation System
function generatePDF(clientData) {
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF({
            orientation: 'portrait',
            unit: 'mm',
            format: 'a4',
            putOnlyUsedFonts: true,
            floatPrecision: 16,
            compress: true
        });
        
        // Set font to support Spanish characters
        doc.setFont('helvetica');
        
        // Company colors
        const primaryBlue = [30, 58, 138];
        const lightBlue = [59, 130, 246];
        const darkGray = [55, 65, 81];
        
        // Add company header
        addPDFHeader(doc, primaryBlue, lightBlue);
        
        // Add client information
        const clientY = addClientInfo(doc, clientData, primaryBlue);
        
        // Add products table
        const tableY = addProductsTable(doc, clientY, primaryBlue, lightBlue);
        
        // Add total
        const totalY = addTotal(doc, tableY, primaryBlue);
        
        // Add footer
        addPDFFooter(doc, totalY, darkGray, primaryBlue);
        
        // Generate filename
        const fileName = generateFileName(clientData);
        
        // Save PDF
        doc.save(fileName);
        
        showNotification('PDF generado exitosamente', 'success');
        
        // Clear quote after successful PDF generation
        if (confirm('¿Deseas limpiar la cotización después de generar el PDF?')) {
            clearQuote();
        }
        
    } catch (error) {
        console.error('Error generating PDF:', error);
        showNotification('Error al generar el PDF', 'error');
    }
}

function addPDFHeader(doc, primaryBlue, lightBlue) {
    // Company name
    doc.setFontSize(24);
    doc.setTextColor(...primaryBlue);
    doc.setFont(undefined, 'bold');
    doc.text('STD TEC', 20, 25);
    
    // Company tagline
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    doc.text(cleanTextForPDF('Soluciones Tecnologicas y Servicios Especializados'), 20, 35);
    
    // Decorative line
    doc.setDrawColor(...lightBlue);
    doc.setLineWidth(2);
    doc.line(20, 40, 190, 40);
    
    // Document title
    doc.setFontSize(18);
    doc.setTextColor(...primaryBlue);
    doc.setFont(undefined, 'bold');
    doc.text(cleanTextForPDF('COTIZACION'), 20, 55);
    
    // Date
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    const currentDate = new Date().toLocaleDateString('es-MX');
    doc.text(cleanTextForPDF(`Fecha: ${currentDate}`), 140, 50);
}

function addClientInfo(doc, clientData, primaryBlue) {
    const startY = 70;
    
    // Client section title
    doc.setFontSize(12);
    doc.setTextColor(...primaryBlue);
    doc.setFont(undefined, 'bold');
    doc.text(cleanTextForPDF('DATOS DEL CLIENTE:'), 20, startY);
    
    // Client details
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    doc.text(cleanTextForPDF(`Nombre: ${clientData.name}`), 20, startY + 10);
    doc.text(cleanTextForPDF(`Telefono: ${clientData.phone}`), 20, startY + 17);
    doc.text(cleanTextForPDF(`Email: ${clientData.email}`), 20, startY + 24);
    
    return startY + 35;
}

function addProductsTable(doc, startY, primaryBlue, lightBlue) {
    // Prepare table data
    const tableData = quoteItems.map((item, index) => [
        (index + 1).toString(),
        cleanTextForPDF(truncateText(item.name, 45)),
        cleanTextForPDF(truncateText(item.type, 20)),
        item.quantity.toString(),
        `$${formatPrice(item.price)}`,
        `$${formatPrice(item.price * item.quantity)}`
    ]);
    
    // Add table
    doc.autoTable({
        startY: startY,
        head: [[cleanTextForPDF('#'), cleanTextForPDF('Producto'), cleanTextForPDF('Tipo'), cleanTextForPDF('Cant.'), cleanTextForPDF('Precio Unit.'), cleanTextForPDF('Subtotal')]],
        body: tableData,
        theme: 'grid',
        tableWidth: 'auto',
        showHead: 'everyPage',
        headStyles: {
            fillColor: lightBlue,
            textColor: [255, 255, 255],
            fontStyle: 'bold',
            fontSize: 10
        },
        bodyStyles: {
            fontSize: 8,
            cellPadding: 3
        },
        columnStyles: {
            0: { cellWidth: 12, halign: 'center' },
            1: { cellWidth: 60, overflow: 'linebreak' },
            2: { cellWidth: 25, overflow: 'linebreak' },
            3: { cellWidth: 18, halign: 'center' },
            4: { cellWidth: 27, halign: 'right' },
            5: { cellWidth: 28, halign: 'right' }
        },
        alternateRowStyles: {
            fillColor: [248, 249, 250]
        },
        margin: { left: 20, right: 20 }
    });
    
    return doc.lastAutoTable.finalY;
}

function addTotal(doc, startY, primaryBlue) {
    const total = quoteItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalY = startY + 15;
    
    // Total box
    doc.setFillColor(248, 249, 250);
    doc.rect(120, totalY - 5, 70, 15, 'F');
    doc.setDrawColor(...primaryBlue);
    doc.rect(120, totalY - 5, 70, 15);
    
    // Total text
    doc.setFontSize(14);
    doc.setTextColor(...primaryBlue);
    doc.setFont(undefined, 'bold');
    doc.text(cleanTextForPDF(`TOTAL: $${formatPrice(total)}`), 125, totalY + 5);
    
    // Summary info
    const itemCount = quoteItems.reduce((sum, item) => sum + item.quantity, 0);
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.setFont(undefined, 'normal');
    doc.text(cleanTextForPDF(`Total de articulos: ${itemCount}`), 20, totalY + 5);
    
    return totalY + 20;
}

function addPDFFooter(doc, startY, darkGray, primaryBlue) {
    const pageHeight = doc.internal.pageSize.height;
    let currentY = startY + 20;
    
    // Check if we need a new page for the footer content
    if (currentY > pageHeight - 80) {
        doc.addPage();
        currentY = 20;
    }
    
    // Terms and conditions
    doc.setFontSize(10);
    doc.setTextColor(...darkGray);
    doc.setFont(undefined, 'bold');
    doc.text(cleanTextForPDF('TERMINOS Y CONDICIONES:'), 20, currentY);
    
    doc.setFont(undefined, 'normal');
    const terms = [
        cleanTextForPDF('- Esta cotizacion tiene una validez de 30 dias.'),
        cleanTextForPDF('- Los precios estan sujetos a cambios sin previo aviso.'),
        cleanTextForPDF('- Para procesar su pedido, favor de contactarnos por WhatsApp o correo electronico.'),
        cleanTextForPDF('- Ofrecemos seguimiento en tiempo real de su pedido.'),
        cleanTextForPDF('- Garantia segun terminos del fabricante.')
    ];
    
    terms.forEach((term, index) => {
        doc.text(term, 20, currentY + 8 + (index * 5));
    });
    
    // Contact information
    const contactY = currentY + 35;
    doc.setFontSize(11);
    doc.setTextColor(...primaryBlue);
    doc.setFont(undefined, 'bold');
    doc.text(cleanTextForPDF('CONTACTO:'), 20, contactY);
    
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(cleanTextForPDF('WhatsApp: +52 427 371 9797'), 20, contactY + 8);
    doc.text(cleanTextForPDF('Email: cyberstdtec@gmail.com'), 20, contactY + 15);
    doc.text(cleanTextForPDF('Direccion: Calle Ignacio Allende 12, Centro, 76800 San Juan del Rio, Qro.'), 20, contactY + 22);
    
    // Footer note
    const noteY = contactY + 30;
    doc.setFontSize(9);
    doc.setTextColor(100, 100, 100);
    doc.setFont(undefined, 'italic');
    const noteText = cleanTextForPDF('Esta cotizacion fue generada automaticamente por el sistema STD TEC. Para cualquier duda o aclaracion, no dude en contactarnos.');
    const splitNote = doc.splitTextToSize(noteText, 170);
    doc.text(splitNote, 20, noteY);
    
    // Page footer - always at the bottom
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(cleanTextForPDF('STD TEC - Soluciones Tecnologicas y Servicios Especializados'), 20, pageHeight - 15);
    doc.text(cleanTextForPDF(`Pagina 1 de 1 - Generado el ${new Date().toLocaleString('es-MX')}`), 20, pageHeight - 10);
}


function generateFileName(clientData) {
    const date = new Date().toISOString().split('T')[0];
    const time = new Date().toTimeString().split(' ')[0].replace(/:/g, '');
    const clientName = clientData.name.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '');
    
    return `Cotizacion_STD_TEC_${clientName}_${date}_${time}.pdf`;
}

// Preview PDF function (optional)
function previewPDF(clientData) {
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Generate PDF content (same as generatePDF but don't save)
        const primaryBlue = [30, 58, 138];
        const lightBlue = [59, 130, 246];
        const darkGray = [55, 65, 81];
        
        addPDFHeader(doc, primaryBlue, lightBlue);
        const clientY = addClientInfo(doc, clientData, primaryBlue);
        const tableY = addProductsTable(doc, clientY, primaryBlue, lightBlue);
        const totalY = addTotal(doc, tableY, primaryBlue);
        addPDFFooter(doc, totalY, darkGray, primaryBlue);
        
        // Open in new window for preview
        const pdfBlob = doc.output('blob');
        const pdfUrl = URL.createObjectURL(pdfBlob);
        window.open(pdfUrl, '_blank');
        
    } catch (error) {
        console.error('Error previewing PDF:', error);
        showNotification('Error al previsualizar el PDF', 'error');
    }
}

// Email PDF function
function emailPDF(clientData) {
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Generate PDF
        const primaryBlue = [30, 58, 138];
        const lightBlue = [59, 130, 246];
        const darkGray = [55, 65, 81];
        
        addPDFHeader(doc, primaryBlue, lightBlue);
        const clientY = addClientInfo(doc, clientData, primaryBlue);
        const tableY = addProductsTable(doc, clientY, primaryBlue, lightBlue);
        const totalY = addTotal(doc, tableY, primaryBlue);
        addPDFFooter(doc, totalY, darkGray, primaryBlue);
        
        // Convert to base64
        const pdfBase64 = doc.output('datauristring');
        
        // Create email with PDF attachment (this would need a backend service)
        const subject = `Cotización STD TEC - ${clientData.name}`;
        const body = `Estimado/a ${clientData.name},\n\nAdjunto encontrará su cotización de STD TEC.\n\nGracias por su interés en nuestros productos y servicios.\n\nSaludos cordiales,\nEquipo STD TEC`;
        
        // For now, just open email client
        const encodedSubject = encodeURIComponent(subject);
        const encodedBody = encodeURIComponent(body);
        const emailUrl = `mailto:${clientData.email}?subject=${encodedSubject}&body=${encodedBody}`;
        
        window.location.href = emailUrl;
        
        showNotification('Cliente de correo abierto. Adjunte manualmente el PDF generado.', 'info');
        
    } catch (error) {
        console.error('Error emailing PDF:', error);
        showNotification('Error al preparar el email', 'error');
    }
}

// Generate Catalog PDF with Images
async function generateCatalogPDF() {
    // Mostrar indicador de carga
    const button = document.querySelector('.btn-catalog');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando imágenes...';
    button.disabled = true;
    
    try {
        console.log('Iniciando generación de catálogo PDF...');
        
        // Verificar que jsPDF esté disponible
        if (!window.jspdf) {
            console.error('jsPDF no está disponible en window.jspdf');
            showNotification('Error: jsPDF no está cargado. Verifica tu conexión a internet.', 'error');
            return;
        }
        
        // Verificar que los datos estén disponibles
        if (!products || products.length === 0) {
            console.error('No hay productos disponibles');
            showNotification('Error: No hay productos para incluir en el catálogo', 'error');
            return;
        }
        
        if (!services || services.length === 0) {
            console.error('No hay servicios disponibles');
            showNotification('Error: No hay servicios para incluir en el catálogo', 'error');
            return;
        }
        
        // Precargar todas las imágenes
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando imágenes...';
        const imageCache = await preloadProductImages();
        
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generando PDF...';
        
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        console.log('jsPDF inicializado correctamente');
        
        // Company colors
        const primaryBlue = [30, 58, 138];
        const lightBlue = [59, 130, 246];
        const darkGray = [55, 65, 81];
        const lightGray = [156, 163, 175];
        
        let currentY = 20;
        
        // Add catalog header
        currentY = addCatalogHeader(doc, primaryBlue, lightBlue, currentY);
        
        // Add products by category with images
        const categories = ['Computadoras', 'Impresoras', 'Audio y Video'];
        
        for (const category of categories) {
            const categoryProducts = products.filter(p => p.category === category);
            if (categoryProducts.length > 0) {
                currentY = addCategorySectionWithImages(doc, category, categoryProducts, primaryBlue, lightBlue, currentY, imageCache);
            }
        }
        
        // Add services section
        currentY = addServicesSection(doc, services, primaryBlue, lightBlue, currentY);
        
        // Add catalog footer
        addCatalogFooter(doc, primaryBlue, lightGray);
        
        // Generate filename
        const date = new Date().toISOString().split('T')[0];
        const fileName = `Catalogo_STD_TEC_${date}.pdf`;
        
        // Save PDF
        console.log('Guardando PDF con nombre:', fileName);
        
        // Usar setTimeout para asegurar que el PDF se genere correctamente
        setTimeout(() => {
            doc.save(fileName);
            console.log('PDF guardado exitosamente');
            showNotification('Catálogo PDF con imágenes generado exitosamente', 'success');
            
            // Restaurar botón después de un breve delay
            setTimeout(() => {
                const button = document.querySelector('.btn-catalog');
                if (button) {
                    button.innerHTML = '<i class="fas fa-file-pdf"></i> Descargar Catálogo PDF';
                    button.disabled = false;
                }
            }, 1000);
        }, 500);
        
    } catch (error) {
        console.error('Error generating catalog PDF:', error);
        showNotification('Error al generar el catálogo PDF: ' + error.message, 'error');
        
        // Restaurar botón en caso de error
        const button = document.querySelector('.btn-catalog');
        if (button) {
            button.innerHTML = '<i class="fas fa-file-pdf"></i> Descargar Catálogo PDF';
            button.disabled = false;
        }
    }
}

function addCatalogHeader(doc, primaryBlue, lightBlue, startY) {
    // Background header box
    doc.setFillColor(...primaryBlue);
    doc.rect(0, 0, 210, 60, 'F');
    
    // Company name with modern styling
    doc.setFontSize(32);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text(cleanTextForPDF('STD TEC'), 20, 25);
    
    // Company tagline
    doc.setFontSize(12);
    doc.setTextColor(200, 220, 255);
    doc.setFont(undefined, 'normal');
    doc.text(cleanTextForPDF('Soluciones Tecnologicas y Servicios Especializados'), 20, 35);
    
    // Date and version
    doc.setFontSize(10);
    doc.setTextColor(180, 200, 255);
    const currentDate = new Date().toLocaleDateString('es-MX');
    doc.text(cleanTextForPDF(`Catalogo actualizado: ${currentDate}`), 20, 45);
    doc.text(cleanTextForPDF('Version 2024'), 150, 45);
    
    // Decorative elements
    doc.setDrawColor(96, 165, 250);
    doc.setLineWidth(2);
    doc.line(20, 50, 190, 50);
    
    // Catalog title with background
    doc.setFillColor(248, 249, 250);
    doc.rect(0, 60, 210, 25, 'F');
    
    doc.setFontSize(18);
    doc.setTextColor(...primaryBlue);
    doc.setFont(undefined, 'bold');
    doc.text(cleanTextForPDF('CATALOGO DE PRODUCTOS Y SERVICIOS 2024'), 20, 75);
    
    return 95;
}

function addCategorySection(doc, categoryName, categoryProducts, primaryBlue, lightBlue, startY) {
    // Check if we need a new page
    if (startY > 200) {
        doc.addPage();
        startY = 20;
    }
    
    // Category header background
    doc.setFillColor(...primaryBlue);
    doc.roundedRect(15, startY - 5, 180, 20, 5, 5, 'F');
    
    // Category title
    doc.setFontSize(16);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text(cleanTextForPDF(categoryName.toUpperCase()), 20, startY + 8);
    
    // Product count
    doc.setFontSize(10);
    doc.setTextColor(200, 220, 255);
    doc.text(cleanTextForPDF(`${categoryProducts.length} productos`), 150, startY + 8);
    
    let currentY = startY + 25;
    
    // Add products
    categoryProducts.forEach((product, index) => {
        // Check if we need a new page
        if (currentY > 260) {
            doc.addPage();
            currentY = 20;
        }
        
        currentY = addProductToCatalog(doc, product, primaryBlue, lightBlue, currentY);
        currentY += 5; // Space between products
    });
    
    return currentY + 10;
}

// Category section with image support
function addCategorySectionWithImages(doc, categoryName, categoryProducts, primaryBlue, lightBlue, startY, imageCache) {
    // Check if we need a new page
    if (startY > 200) {
        doc.addPage();
        startY = 20;
    }
    
    // Category header background
    doc.setFillColor(...primaryBlue);
    doc.roundedRect(15, startY - 5, 180, 20, 5, 5, 'F');
    
    // Category title
    doc.setFontSize(16);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text(cleanTextForPDF(categoryName.toUpperCase()), 20, startY + 8);
    
    // Product count
    doc.setFontSize(10);
    doc.setTextColor(200, 220, 255);
    doc.text(cleanTextForPDF(`${categoryProducts.length} productos`), 150, startY + 8);
    
    let currentY = startY + 25;
    
    // Add products with images
    categoryProducts.forEach((product, index) => {
        // Check if we need a new page
        if (currentY > 260) {
            doc.addPage();
            currentY = 20;
        }
        
        currentY = addProductToCatalog(doc, product, primaryBlue, lightBlue, currentY, imageCache);
        currentY += 5; // Space between products
    });
    
    return currentY + 10;
}

function addProductToCatalog(doc, product, primaryBlue, lightBlue, startY, imageCache = {}) {
    const productHeight = 45;
    
    // Product card background
    doc.setFillColor(248, 249, 250);
    doc.roundedRect(15, startY - 5, 180, productHeight, 3, 3, 'F');
    
    // Product border
    doc.setDrawColor(...lightBlue);
    doc.setLineWidth(1);
    doc.roundedRect(15, startY - 5, 180, productHeight, 3, 3, 'S');
    
    // Image area
    const imageX = 20;
    const imageY = startY;
    const imageSize = 35;
    
    // Image background
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(imageX, imageY, imageSize, imageSize, 2, 2, 'F');
    doc.setDrawColor(200, 200, 200);
    doc.setLineWidth(0.5);
    doc.roundedRect(imageX, imageY, imageSize, imageSize, 2, 2, 'S');
    
    // Try to add real image
    if (product.images && product.images.length > 0) {
        const imagePath = product.images[0];
        const base64Image = imageCache[imagePath];
        
        if (base64Image) {
            try {
                // Add the actual image
                doc.addImage(base64Image, 'JPEG', imageX + 1, imageY + 1, imageSize - 2, imageSize - 2);
            } catch (error) {
                console.warn('Error adding image to PDF:', error);
                // Fallback to camera icon
                doc.setFontSize(16);
                doc.setTextColor(100, 100, 100);
                doc.text('📷', imageX + imageSize/2 - 4, imageY + imageSize/2 + 3);
            }
        } else {
            // Image not loaded, show camera icon
            doc.setFontSize(16);
            doc.setTextColor(100, 100, 100);
            doc.text('📷', imageX + imageSize/2 - 4, imageY + imageSize/2 + 3);
        }
    } else {
        // No image available
        doc.setFontSize(12);
        doc.setTextColor(150, 150, 150);
        doc.text('N/A', imageX + imageSize/2 - 5, imageY + imageSize/2 + 2);
    }
    
    // Product information area
    const infoX = imageX + imageSize + 10;
    const infoWidth = 180 - imageSize - 15;
    
    // Product name
    doc.setFontSize(12);
    doc.setTextColor(...primaryBlue);
    doc.setFont(undefined, 'bold');
    const productName = product.name.length > 35 ? 
        product.name.substring(0, 35) + '...' : 
        product.name;
    doc.text(productName, infoX, startY + 8);
    
    // Product type badge
    doc.setFillColor(...lightBlue);
    doc.roundedRect(infoX, startY + 12, 25, 6, 2, 2, 'F');
    doc.setFontSize(8);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text(product.type, infoX + 2, startY + 16);
    
    // Price
    doc.setFontSize(14);
    doc.setTextColor(...primaryBlue);
    doc.setFont(undefined, 'bold');
    doc.text(`$${formatPrice(product.price)}`, 150, startY + 16);
    
    // Product description
    doc.setFontSize(9);
    doc.setTextColor(80, 80, 80);
    doc.setFont(undefined, 'normal');
    const description = product.description.length > 80 ? 
        product.description.substring(0, 80) + '...' : 
        product.description;
    
    const splitDescription = doc.splitTextToSize(description, infoWidth - 10);
    doc.text(splitDescription, infoX, startY + 22);
    
    // Features or highlights
    if (product.images && product.images.length > 1) {
        doc.setFontSize(8);
        doc.setTextColor(...lightBlue);
        doc.text(`📸 ${product.images.length} imágenes disponibles`, infoX, startY + 32);
    }
    
    return startY + productHeight + 5;
}

function addServicesSection(doc, services, primaryBlue, lightBlue, startY) {
    // Check if we need a new page
    if (startY > 180) {
        doc.addPage();
        startY = 20;
    }
    
    // Services header background
    doc.setFillColor(16, 185, 129); // Green for services
    doc.roundedRect(15, startY - 5, 180, 20, 5, 5, 'F');
    
    // Services title with icon
    doc.setFontSize(16);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text('🛠️ SERVICIOS Y SOFTWARE', 20, startY + 8);
    
    // Service count
    doc.setFontSize(10);
    doc.setTextColor(200, 255, 220);
    doc.text(`${services.length} servicios`, 150, startY + 8);
    
    let currentY = startY + 25;
    
    // Add services
    services.forEach((service, index) => {
        // Check if we need a new page
        if (currentY > 260) {
            doc.addPage();
            currentY = 20;
        }
        
        currentY = addServiceToCatalog(doc, service, primaryBlue, lightBlue, currentY);
        currentY += 5; // Space between services
    });
    
    return currentY + 10;
}

function addServiceToCatalog(doc, service, primaryBlue, lightBlue, startY) {
    const serviceHeight = 40;
    
    // Service card background
    doc.setFillColor(240, 253, 244);
    doc.roundedRect(15, startY - 5, 180, serviceHeight, 3, 3, 'F');
    
    // Service border
    doc.setDrawColor(16, 185, 129);
    doc.setLineWidth(1);
    doc.roundedRect(15, startY - 5, 180, serviceHeight, 3, 3, 'S');
    
    // Service icon area
    const iconX = 20;
    const iconY = startY;
    const iconSize = 30;
    
    // Icon background
    doc.setFillColor(16, 185, 129);
    doc.circle(iconX + iconSize/2, iconY + iconSize/2, iconSize/2, 'F');
    
    // Service icon based on category
    let serviceIcon = '🛠️';
    if (service.category === 'Software') {
        serviceIcon = '💻';
    } else if (service.name.includes('Office')) {
        serviceIcon = '📄';
    } else if (service.name.includes('Adobe')) {
        serviceIcon = '🎨';
    } else if (service.name.includes('Antivirus')) {
        serviceIcon = '🛡️';
    } else if (service.name.includes('Backup')) {
        serviceIcon = '☁️';
    } else if (service.name.includes('Ciberseguridad')) {
        serviceIcon = '🔒';
    }
    
    doc.setFontSize(14);
    doc.text(serviceIcon, iconX + iconSize/2 - 4, iconY + iconSize/2 + 3);
    
    // Service information area
    const infoX = iconX + iconSize + 10;
    const infoWidth = 180 - iconSize - 15;
    
    // Service name
    doc.setFontSize(12);
    doc.setTextColor(...primaryBlue);
    doc.setFont(undefined, 'bold');
    const serviceName = service.name.length > 30 ? 
        service.name.substring(0, 30) + '...' : 
        service.name;
    doc.text(serviceName, infoX, startY + 8);
    
    // Service type badge
    doc.setFillColor(16, 185, 129);
    doc.roundedRect(infoX, startY + 12, 30, 6, 2, 2, 'F');
    doc.setFontSize(8);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text(service.type, infoX + 2, startY + 16);
    
    // Price
    doc.setFontSize(14);
    doc.setTextColor(16, 185, 129);
    doc.setFont(undefined, 'bold');
    doc.text(`$${formatPrice(service.price)}`, 150, startY + 16);
    
    // Service description
    doc.setFontSize(9);
    doc.setTextColor(80, 80, 80);
    doc.setFont(undefined, 'normal');
    const description = service.description.length > 70 ? 
        service.description.substring(0, 70) + '...' : 
        service.description;
    
    const splitDescription = doc.splitTextToSize(description, infoWidth - 10);
    doc.text(splitDescription, infoX, startY + 22);
    
    return startY + serviceHeight + 5;
}

function addCatalogFooter(doc, primaryBlue, lightGray) {
    const pageHeight = doc.internal.pageSize.height;
    const footerY = pageHeight - 50;
    
    // Footer background
    doc.setFillColor(248, 249, 250);
    doc.rect(0, footerY - 10, 210, 60, 'F');
    
    // Contact section background
    doc.setFillColor(...primaryBlue);
    doc.roundedRect(15, footerY - 5, 180, 35, 5, 5, 'F');
    
    // Contact title
    doc.setFontSize(14);
    doc.setTextColor(255, 255, 255);
    doc.setFont(undefined, 'bold');
    doc.text('📞 INFORMACIÓN DE CONTACTO', 20, footerY + 5);
    
    // Contact details with icons
    doc.setFontSize(10);
    doc.setTextColor(200, 220, 255);
    doc.setFont(undefined, 'normal');
    doc.text('📱 WhatsApp: +52 427 371 9797', 20, footerY + 12);
    doc.text('📧 Email: cyberstdtec@gmail.com', 20, footerY + 18);
    doc.text('📍 Dirección: Calle Ignacio Allende 12, Centro, 76800 San Juan del Río, Qro.', 20, footerY + 24);
    
    // Company slogan
    doc.setFontSize(9);
    doc.setTextColor(180, 200, 255);
    doc.setFont(undefined, 'italic');
    doc.text('"Tu socio tecnológico de confianza"', 120, footerY + 15);
    
    // Footer note
    doc.setFontSize(8);
    doc.setTextColor(...lightGray);
    doc.setFont(undefined, 'normal');
    doc.text('STD TEC - Soluciones Tecnológicas y Servicios Especializados', 20, pageHeight - 8);
    doc.text(`Catálogo generado automáticamente el ${new Date().toLocaleString('es-MX')}`, 20, pageHeight - 3);
    
    // Add page numbers
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(...lightGray);
        doc.text(`Página ${i} de ${pageCount}`, 180, pageHeight - 3);
    }
}

// Preload and convert images to base64
async function preloadProductImages() {
    const imageCache = {};
    const imagePromises = [];
    
    // Collect all unique image paths
    const imagePaths = new Set();
    products.forEach(product => {
        if (product.images && product.images.length > 0) {
            imagePaths.add(product.images[0]); // Only load first image for catalog
        }
    });
    
    // Load each image
    for (const imagePath of imagePaths) {
        const promise = loadImageAsBase64(`images/${imagePath}`)
            .then(base64 => {
                imageCache[imagePath] = base64;
                console.log(`Imagen cargada: ${imagePath}`);
            })
            .catch(error => {
                console.warn(`No se pudo cargar la imagen: ${imagePath}`, error);
                imageCache[imagePath] = null;
            });
        imagePromises.push(promise);
    }
    
    await Promise.all(imagePromises);
    console.log(`Cargadas ${Object.keys(imageCache).length} imágenes`);
    return imageCache;
}

// Load image and convert to base64
function loadImageAsBase64(imagePath) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        img.onload = function() {
            try {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                
                // Set canvas size to image size
                canvas.width = img.width;
                canvas.height = img.height;
                
                // Draw image on canvas
                ctx.drawImage(img, 0, 0);
                
                // Convert to base64
                const base64 = canvas.toDataURL('image/jpeg', 0.8);
                resolve(base64);
            } catch (error) {
                reject(error);
            }
        };
        
        img.onerror = function() {
            reject(new Error(`No se pudo cargar la imagen: ${imagePath}`));
        };
        
        // Try to load the image
        img.src = imagePath;
    });
}

// Function to properly encode Spanish text for PDF
function cleanTextForPDF(text) {
    if (!text) return '';
    
    // Convert to string and normalize
    let cleanText = String(text).normalize('NFD');
    
    // Replace problematic characters with their proper equivalents
    const replacements = {
        'á': 'a', 'à': 'a', 'ä': 'a', 'â': 'a',
        'é': 'e', 'è': 'e', 'ë': 'e', 'ê': 'e',
        'í': 'i', 'ì': 'i', 'ï': 'i', 'î': 'i',
        'ó': 'o', 'ò': 'o', 'ö': 'o', 'ô': 'o',
        'ú': 'u', 'ù': 'u', 'ü': 'u', 'û': 'u',
        'ñ': 'n',
        'Á': 'A', 'À': 'A', 'Ä': 'A', 'Â': 'A',
        'É': 'E', 'È': 'E', 'Ë': 'E', 'Ê': 'E',
        'Í': 'I', 'Ì': 'I', 'Ï': 'I', 'Î': 'I',
        'Ó': 'O', 'Ò': 'O', 'Ö': 'O', 'Ô': 'O',
        'Ú': 'U', 'Ù': 'U', 'Ü': 'U', 'Û': 'U',
        'Ñ': 'N',
        // Remove common problematic symbols
        '•': '-',
        '–': '-',
        '—': '-',
        '…': '...'
    };
    
    // Apply replacements
    for (const [accented, plain] of Object.entries(replacements)) {
        cleanText = cleanText.replace(new RegExp(accented, 'g'), plain);
    }
    
    // Remove any remaining diacritical marks
    cleanText = cleanText.replace(/[\u0300-\u036f]/g, '');
    
    // Remove any remaining special characters that could cause encoding issues
    // Keep only basic Latin characters, numbers, spaces, and common punctuation
    cleanText = cleanText.replace(/[^\x20-\x7E]/g, '');
    
    return cleanText;
}
