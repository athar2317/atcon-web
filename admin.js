// --- State Management ---
// Default Mock Data
const defaultProducts = [
    { id: 1, name: "Interlocking Pavers", category: "Pavers", price: "$4.50", stock: "In Stock", stockClass: "completed", image: "assets/pavers_product.jpg" },
    { id: 2, name: "Hollow Concrete Blocks", category: "Structural", price: "$8.20", stock: "In Stock", stockClass: "completed", image: "assets/blocks_product.jpg" },
    { id: 3, name: "Retaining Wall Units", category: "Retaining Walls", price: "$15.00", stock: "Low Stock", stockClass: "pending", image: "assets/retaining_product.jpg" },
    { id: 4, name: "Heavy Duty Kerb Stones", category: "Kerbs & Edging", price: "$12.50", stock: "In Stock", stockClass: "completed", image: "assets/kerb_product.jpg" }
];

const defaultOrders = [
    { id: "ORD-9204", customer: "BuildTech Corp", items: "120x Hollow Blocks", total: "$1,084", status: "Delivered", statusClass: "completed" },
    { id: "ORD-9205", customer: "EverGreen Landscaping", items: "80x Retaining Wall Units", total: "$1,200", status: "In Transit", statusClass: "pending" },
    { id: "ORD-9206", customer: "City Council Paving", items: "500x Kerb Stones", total: "$6,250", status: "Processing", statusClass: "pending" }
];

// Initialize LocalStorage Data
let products = JSON.parse(localStorage.getItem('atcon_products')) || defaultProducts;
let orders = JSON.parse(localStorage.getItem('atcon_orders')) || defaultOrders;

const saveProducts = () => {
    localStorage.setItem('atcon_products', JSON.stringify(products));
    renderProducts();
};

// --- DOM Elements ---
const tableBody = document.getElementById('product-table-body');
const navLinks = document.querySelectorAll('.admin-nav a');
const views = document.querySelectorAll('.admin-view');
const statProducts = document.getElementById('stat-products');
const statCustomers = document.getElementById('stat-customers');
const statOrders = document.getElementById('stat-orders');

// --- Functions ---
const deleteProduct = (id) => {
    Swal.fire({
        title: 'Are you sure?',
        text: "You won't be able to revert this product deletion!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ff6b00',
        cancelButtonColor: '#374151',
        confirmButtonText: 'Yes, delete it!',
        background: '#ffffff',
        color: '#0a192f'
    }).then((result) => {
        if (result.isConfirmed) {
            products = products.filter(p => p.id !== id);
            saveProducts();
            Swal.fire({
                title: 'Deleted!',
                text: 'Your product has been deleted.',
                icon: 'success',
                background: '#ffffff',
                color: '#0a192f',
                confirmButtonColor: '#ff6b00',
            });
        }
    });
};

const renderProducts = () => {
    if(!tableBody) return;
    tableBody.innerHTML = '';
    
    // Update dashboard stat
    if(statProducts) {
        statProducts.setAttribute('data-target', products.length);
    }

    if (products.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: #a0aab8;">No products found. Add a new product above.</td></tr>`;
        return;
    }

    products.forEach(product => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="product-cell">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=2000'">
                    <span>${product.name}</span>
                </div>
            </td>
            <td>${product.category}</td>
            <td>${product.price}</td>
            <td><span class="status-badge ${product.stockClass}">${product.stock}</span></td>
            <td>
                <a href="#" class="edit-btn" data-id="${product.id}" style="color: #a0aab8; margin-right: 10px; display:inline-flex; align-items:center;"><i data-lucide="edit" style="width:16px; height:16px;"></i></a>
                <a href="#" class="delete-btn" data-id="${product.id}" style="color: #ef4444; display:inline-flex; align-items:center;"><i data-lucide="trash-2" style="width:16px; height:16px;"></i></a>
            </td>
        `;
        tableBody.appendChild(tr);
    });
    
    lucide.createIcons();

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            deleteProduct(parseInt(btn.getAttribute('data-id')));
        });
    });
    
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const id = parseInt(btn.getAttribute('data-id'));
            const product = products.find(p => p.id === id);
            
            Swal.fire({
                title: 'Edit Product',
                html:
                    `<input id="edit-input1" class="swal2-input" value="${product.name}">` +
                    `<input id="edit-input2" class="swal2-input" value="${product.price}">` +
                    `<select id="edit-input3" class="swal2-input"><option value="In Stock" ${product.stock==='In Stock'?'selected':''}>In Stock</option><option value="Low Stock" ${product.stock==='Low Stock'?'selected':''}>Low Stock</option></select>`,
                focusConfirm: false,
                background: '#ffffff',
                color: '#0a192f',
                confirmButtonColor: '#ff6b00',
                showCancelButton: true,
                cancelButtonColor: '#374151',
                preConfirm: () => {
                    return { 
                        name: document.getElementById('edit-input1').value,
                        price: document.getElementById('edit-input2').value,
                        stock: document.getElementById('edit-input3').value,
                    }
                }
            }).then((result) => {
                if(result.isConfirmed) {
                    product.name = result.value.name;
                    product.price = result.value.price;
                    product.stock = result.value.stock;
                    product.stockClass = product.stock === 'In Stock' ? 'completed' : 'pending';
                    saveProducts();
                    Swal.fire({title:'Updated!', icon:'success', background: '#ffffff', color: '#0a192f', confirmButtonColor: '#ff6b00'});
                }
            });
        });
    });
};

const renderOrders = () => {
    const ordersBody = document.getElementById('orders-table-body');
    if(!ordersBody) return;
    ordersBody.innerHTML = '';
    
    if(statOrders) statOrders.setAttribute('data-target', 1204 + orders.length);

    orders.forEach(o => {
        ordersBody.innerHTML += `<tr>
            <td><strong>${o.id}</strong></td>
            <td>${o.customer}</td>
            <td>${o.items}</td>
            <td>${o.total}</td>
            <td><span class="status-badge ${o.statusClass}">${o.status}</span></td>
            <td><a href="#" style="color:#a0aab8;"><i data-lucide="eye" style="width:16px; height:16px;"></i></a></td>
        </tr>`;
    });
};

const renderLeads = () => {
    const leadsBody = document.getElementById('customers-table-body');
    if(!leadsBody) return;
    leadsBody.innerHTML = '';
    
    let leads = JSON.parse(localStorage.getItem('atcon_leads')) || [];
    
    // Add mock lead if totally empty just so table isn't visually dead
    if(leads.length === 0) {
        leads = [{ id: 1, date: new Date().toLocaleDateString(), name: "David Miller", email: "david.m@residential.com", phone: "555-0192", details: "Need quote for a 500sqft driveway using cobblestone.", status: "Contacted" }];
        localStorage.setItem('atcon_leads', JSON.stringify(leads));
    }
    
    if(statCustomers) statCustomers.setAttribute('data-target', 84 + leads.length);

    // Reverse leads so newest from frontend modal appear on top
    [...leads].reverse().forEach(l => {
        leadsBody.innerHTML += `<tr>
            <td>${l.date}</td>
            <td><strong>${l.name}</strong></td>
            <td>${l.email}<br><span style="font-size:0.8rem; color:#a0aab8">${l.phone || 'No phone'}</span></td>
            <td><div style="max-width:250px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${l.details}</div></td>
            <td><span class="status-badge ${l.status === 'New' ? 'pending' : 'completed'}">${l.status}</span></td>
        </tr>`;
    });
};

const renderDashboardWidgets = () => {
    const dashLeadsBody = document.getElementById('dashboard-leads-body');
    if(!dashLeadsBody) return;
    dashLeadsBody.innerHTML = '';
    
    let leads = JSON.parse(localStorage.getItem('atcon_leads')) || [];
    let recentLeads = [...leads].reverse().slice(0, 4);
    
    if(recentLeads.length === 0) {
        dashLeadsBody.innerHTML = `<tr><td style="text-align:center; color:#a0aab8; padding: 2rem;">No recent leads found.</td></tr>`;
        return;
    }
    
    recentLeads.forEach(l => {
        dashLeadsBody.innerHTML += `
        <tr>
            <td style="padding: 1rem 0; border-bottom: 1px solid rgba(10,25,47,0.08);">
                <div style="font-weight:600; color:var(--admin-text); font-size:0.95rem;">${l.name}</div>
                <div style="font-size:0.8rem; color:#64748b; margin-top:4px;">${l.date} &bull; ${l.email.split('@')[0]}@...</div>
            </td>
            <td style="text-align:right; border-bottom: 1px solid rgba(10,25,47,0.08);">
                <span class="status-badge ${l.status === 'New' ? 'pending' : 'completed'}">${l.status}</span>
            </td>
        </tr>`;
    });
};

// --- Initialization ---
document.addEventListener("DOMContentLoaded", () => {
    
    renderProducts();
    renderOrders();
    renderLeads();
    renderDashboardWidgets();

    // 1. Navigation Tab Logic
    navLinks.forEach((link, index) => {
        if(index === navLinks.length - 1) return; // Skip return to site
        
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            views.forEach(v => v.style.display = 'none');
            
            const tabText = link.innerText.trim();
            if(tabText === "Dashboard") {
                document.getElementById('dashboard-section').style.display = 'block';
            } else if (tabText === "Products") {
                document.getElementById('products-section').style.display = 'block';
            } else if (tabText === "Orders") {
                document.getElementById('orders-section').style.display = 'block';
            } else if (tabText === "Customers") {
                renderLeads(); // Re-render to catch new leads submitted in another tab
                document.getElementById('customers-section').style.display = 'block';
            } else if (tabText === "Settings") {
                document.getElementById('settings-section').style.display = 'block';
            } else if (tabText === "Analytics") {
                // Link analytics directly back to dashboard since it hosts the Advanced Chart
                document.getElementById('dashboard-section').style.display = 'block';
            } else {
                document.getElementById('placeholder-section').style.display = 'flex';
                // Remove h3 text update since we added lock icon explicitly in HTML
            }
        });
    });

    // 1.5 Settings Save Logic
    const saveSettingsBtn = document.getElementById('save-settings-btn');
    if (saveSettingsBtn) {
        saveSettingsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const originalText = saveSettingsBtn.innerHTML;
            saveSettingsBtn.innerHTML = 'Saving...';
            
            setTimeout(() => {
                Swal.fire({
                    title: 'Settings Saved',
                    text: 'Your global configuration has been updated successfully.',
                    icon: 'success',
                    background: '#ffffff',
                    color: '#0a192f',
                    confirmButtonColor: '#ff6b00',
                });
                saveSettingsBtn.innerHTML = originalText;
                lucide.createIcons();
            }, 600);
        });
    }

    // 2. SweetAlert Add Product Form
    const attachAddProduct = (e) => {
        e.preventDefault();
        Swal.fire({
            title: 'Add New Product',
            html:
                '<input id="swal-input1" class="swal2-input" placeholder="Product Name">' +
                '<input id="swal-input2" class="swal2-input" placeholder="Category (e.g. Pavers)">' +
                '<input id="swal-input3" class="swal2-input" placeholder="Price (e.g. $10.00)">',
            focusConfirm: false,
            background: '#ffffff',
            color: '#0a192f',
            confirmButtonColor: '#ff6b00',
            showCancelButton: true,
            cancelButtonColor: '#374151',
            preConfirm: () => {
                const name = document.getElementById('swal-input1').value;
                const category = document.getElementById('swal-input2').value;
                const price = document.getElementById('swal-input3').value;
                if(!name || !category || !price) {
                    Swal.showValidationMessage(`Please fill all fields`);
                }
                return { name, category, price }
            }
        }).then((result) => {
            if (result.isConfirmed) {
                const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
                products.push({
                    id: newId,
                    name: result.value.name,
                    category: result.value.category,
                    price: result.value.price,
                    stock: "In Stock",
                    stockClass: "completed",
                    image: "https://images.unsplash.com/photo-1541888086425-d81bb19240f5?q=80&w=200" 
                });
                saveProducts();
                
                Swal.fire({
                    title: 'Added!',
                    text: 'New product has been added to the catalog.',
                    icon: 'success',
                    background: '#ffffff',
                    color: '#0a192f',
                    confirmButtonColor: '#ff6b00',
                });
            }
        });
    };

    // Attach to the Product form Add button, and the dashboard Quick Action add button
    document.querySelector('.admin-section a.btn-add').addEventListener('click', attachAddProduct);
    const triggerAddProductBtn = document.querySelector('.trigger-add-product');
    if(triggerAddProductBtn) triggerAddProductBtn.addEventListener('click', attachAddProduct);

    // Dashboard Quick Actions Routing
    const viewOrdersBtn = document.querySelector('.trigger-view-orders');
    if(viewOrdersBtn) {
        viewOrdersBtn.addEventListener('click', (e) => {
            e.preventDefault();
            Array.from(navLinks).find(l => l.innerText.includes('Orders'))?.click();
        });
    }

    const viewLeadsBtn = document.querySelector('.trigger-view-leads');
    if(viewLeadsBtn) {
        viewLeadsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            Array.from(navLinks).find(l => l.innerText.includes('Customers'))?.click();
        });
    }

    // 3. Counter Animation for Stats
    setTimeout(() => {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target') || 0;
                const count = +(counter.innerText.replace(/[^0-9]/g, '') || 0);
                const inc = target / 40;

                if (count < target) {
                    let current = Math.ceil(count + inc);
                    if (counter.innerText.includes('$') || counter.id === 'stat-revenue') {
                        counter.innerText = '$' + current.toLocaleString();
                    } else {
                        counter.innerText = current.toLocaleString();
                    }
                    setTimeout(updateCount, 30);
                } else {
                    if (counter.id === 'stat-revenue') {
                        counter.innerText = '$' + target.toLocaleString();
                    } else {
                        counter.innerText = target.toLocaleString();
                    }
                }
            };
            updateCount();
        });
    }, 500); // Small delay to let data load first

    // 4. Chart.js Advanced Render
    const ctx = document.getElementById('revenueChart').getContext('2d');
    
    let gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(255, 107, 0, 0.5)');
    gradient.addColorStop(1, 'rgba(255, 107, 0, 0.0)');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'],
            datasets: [{
                label: 'Monthly Revenue ($)',
                data: [42000, 58000, 50000, 85000, 72000, 95000, 110000, 105000, 120000, 124500],
                borderColor: '#ff6b00',
                backgroundColor: gradient,
                borderWidth: 3,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#ff6b00',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#ffffff',
                    titleColor: '#64748b',
                    bodyColor: '#0a192f',
                    borderColor: 'rgba(10,25,47,0.1)',
                    borderWidth: 1,
                    padding: 10,
                    displayColors: false,
                    callbacks: {
                        label: function(context) { return '$' + context.parsed.y.toLocaleString(); }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(10, 25, 47, 0.05)', drawBorder: false },
                    ticks: { color: '#64748b', callback: function(value) { return '$' + (value / 1000) + 'k'; } }
                },
                x: {
                    grid: { display: false, drawBorder: false },
                    ticks: { color: '#64748b' }
                }
            },
            interaction: { intersect: false, mode: 'index' },
        }
    });

});
