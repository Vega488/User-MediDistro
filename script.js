// ============================================================
// MEDIDISTRO RS - COMPLETE JAVASCRIPT
// ============================================================

// ===== DATA PRODUK =====
const products = [
    { id: 'PR001', name: 'Masker Bedah', category: 'APD', price: 35000, stock: 45, unit: 'box', image: '🛡️' },
    { id: 'PR002', name: 'Sarung Tangan Latex', category: 'APD', price: 65000, stock: 120, unit: 'box', image: '🧤' },
    { id: 'PR003', name: 'Termometer Digital', category: 'Diagnostik', price: 85000, stock: 30, unit: 'unit', image: '🌡️' },
    { id: 'PR004', name: 'Tensimeter Digital', category: 'Diagnostik', price: 320000, stock: 25, unit: 'unit', image: '🩺' },
    { id: 'PR005', name: 'Stetoskop', category: 'Diagnostik', price: 140000, stock: 40, unit: 'unit', image: '🫀' },
    { id: 'PR006', name: 'Oksimeter', category: 'Diagnostik', price: 180000, stock: 25, unit: 'unit', image: '💉' },
    { id: 'PR007', name: 'Nebulizer', category: 'Terapi', price: 390000, stock: 20, unit: 'unit', image: '🫁' },
    { id: 'PR008', name: 'Kursi Roda', category: 'Mobilitas', price: 1500000, stock: 20, unit: 'unit', image: '♿' },
    { id: 'PR009', name: 'Tongkat', category: 'Mobilitas', price: 120000, stock: 30, unit: 'unit', image: '🦯' },
    { id: 'PR010', name: 'Infus Set', category: 'Consumable', price: 10000, stock: 50, unit: 'pcs', image: '💧' },
    { id: 'PR011', name: 'Syringe 3ml', category: 'Consumable', price: 90000, stock: 25, unit: 'box', image: '💉' },
    { id: 'PR012', name: 'Kasa Steril', category: 'Consumable', price: 22000, stock: 5, unit: 'pack', image: '🩹' },
    { id: 'PR013', name: 'Perban Elastis', category: 'Consumable', price: 26000, stock: 30, unit: 'roll', image: '🔄' },
    { id: 'PR014', name: 'Alkohol Swab', category: 'Consumable', price: 28000, stock: 40, unit: 'box', image: '🧴' },
    { id: 'PR015', name: 'Rapid Test', category: 'Diagnostik', price: 50000, stock: 25, unit: 'kit', image: '🧪' },
    { id: 'PR016', name: 'ECG Gel', category: 'Consumable', price: 38000, stock: 35, unit: 'tube', image: '🧫' },
    { id: 'PR017', name: 'Glukometer', category: 'Diagnostik', price: 250000, stock: 30, unit: 'unit', image: '🩸' },
    { id: 'PR018', name: 'Strip Gula', category: 'Consumable', price: 125000, stock: 25, unit: 'box', image: '📊' },
    { id: 'PR019', name: 'Walker', category: 'Mobilitas', price: 850000, stock: 15, unit: 'unit', image: '🚶' },
    { id: 'PR020', name: 'Suction Catheter', category: 'Consumable', price: 13000, stock: 30, unit: 'pcs', image: '🧵' },
    { id: 'PR021', name: 'Nasal Cannula', category: 'Consumable', price: 18000, stock: 5, unit: 'pcs', image: '🫁' },
    { id: 'PR022', name: 'Face Shield', category: 'APD', price: 18000, stock: 40, unit: 'pcs', image: '🛡️' },
    { id: 'PR023', name: 'Pulse Monitor', category: 'Diagnostik', price: 480000, stock: 20, unit: 'unit', image: '📈' }
];

// ============================================================
// STATE MANAGEMENT
// ============================================================
let currentUser = null;
let cart = [];
let orders = [];
let isLoggedIn = false;
let currentPage = 'home';
let paymentTimer = null;
let paymentCountdown = 20;
let pendingOrderData = null;

// ============================================================
// INIT
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    loadFromStorage();
    renderFeaturedProducts();
    renderProducts();
    updateCartBadge();
    updateOrderCount();
    updateUserStatus();
    document.getElementById('katalogCount').textContent = products.length + ' produk';
});

// ============================================================
// LOCAL STORAGE
// ============================================================
function loadFromStorage() {
    const savedUser = localStorage.getItem('medidistro_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        isLoggedIn = true;
    }
    const savedCart = localStorage.getItem('medidistro_cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    const savedOrders = localStorage.getItem('medidistro_orders');
    if (savedOrders) {
        orders = JSON.parse(savedOrders);
    }
}

function saveToStorage() {
    if (currentUser) {
        localStorage.setItem('medidistro_user', JSON.stringify(currentUser));
    }
    localStorage.setItem('medidistro_cart', JSON.stringify(cart));
    localStorage.setItem('medidistro_orders', JSON.stringify(orders));
}

// ============================================================
// NAVIGATION
// ============================================================
function showPage(page) {
    currentPage = page;
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === page);
    });
    document.querySelectorAll('.page').forEach(p => {
        p.classList.toggle('active', p.id === `page-${page}`);
    });
    closeMobileMenu();
    closeCart();
    if (page === 'pesanan') {
        renderOrders();
    }
    if (page === 'katalog') {
        renderProducts();
    }
}

function toggleMobileMenu() {
    document.getElementById('navMenu').classList.toggle('open');
}

function closeMobileMenu() {
    document.getElementById('navMenu').classList.remove('open');
}

function closeAll() {
    closeMobileMenu();
    closeCart();
}

// ============================================================
// CART FUNCTIONS
// ============================================================
function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('open');
    document.getElementById('overlay').classList.toggle('show');
}

function closeCart() {
    document.getElementById('cartSidebar').classList.remove('open');
    document.getElementById('overlay').classList.remove('show');
}

function addToCart(productId, quantity) {
    if (!isLoggedIn) {
        showNotification('error', '⚠️ Silakan login terlebih dahulu!');
        showPage('login');
        return;
    }
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const qty = parseInt(quantity) || 1;
    if (qty <= 0) {
        showNotification('error', '⚠️ Jumlah minimal 1');
        return;
    }
    if (qty > product.stock) {
        showNotification('error', `⚠️ Stok tidak mencukupi! Tersisa ${product.stock} ${product.unit}`);
        return;
    }
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        if (existing.qty + qty > product.stock) {
            showNotification('error', `⚠️ Stok tidak mencukupi! Tersisa ${product.stock} ${product.unit}`);
            return;
        }
        existing.qty += qty;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, qty: qty, unit: product.unit, stock: product.stock });
    }
    saveToStorage();
    updateCartBadge();
    renderCart();
    showNotification('success', `✅ ${product.name} ditambahkan ke keranjang!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveToStorage();
    updateCartBadge();
    renderCart();
}

function updateCartQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    const product = products.find(p => p.id === productId);
    const newQty = item.qty + delta;
    if (newQty <= 0) {
        removeFromCart(productId);
        return;
    }
    if (newQty > product.stock) {
        showNotification('error', `⚠️ Stok tidak mencukupi! Tersisa ${product.stock} ${product.unit}`);
        return;
    }
    item.qty = newQty;
    saveToStorage();
    updateCartBadge();
    renderCart();
}

function updateCartBadge() {
    const total = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartBadge').textContent = total;
}

function renderCart() {
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    const checkoutBtn = document.querySelector('.btn-checkout');
    if (cart.length === 0) {
        container.innerHTML = `<p class="empty-cart"><i class="fas fa-shopping-bag"></i>Keranjang kosong</p>`;
        totalEl.textContent = 'Rp 0';
        checkoutBtn.disabled = true;
        return;
    }
    let html = '';
    let total = 0;
    cart.forEach(item => {
        const subtotal = item.price * item.qty;
        total += subtotal;
        html += `
            <div class="cart-item">
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatRupiah(item.price)}</div>
                    <div class="cart-item-qty">
                        <button onclick="updateCartQty('${item.id}', -1)">−</button>
                        <span>${item.qty}</span>
                        <button onclick="updateCartQty('${item.id}', 1)">+</button>
                        <button class="cart-item-remove" onclick="removeFromCart('${item.id}')">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div style="font-weight:700;color:var(--primary);">${formatRupiah(subtotal)}</div>
            </div>
        `;
    });
    container.innerHTML = html;
    totalEl.textContent = formatRupiah(total);
    checkoutBtn.disabled = false;
}

// ============================================================
// CHECKOUT & PAYMENT
// ============================================================
function checkout() {
    if (!isLoggedIn) {
        showNotification('error', '⚠️ Silakan login terlebih dahulu!');
        showPage('login');
        return;
    }
    if (cart.length === 0) {
        showNotification('error', '⚠️ Keranjang kosong!');
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    pendingOrderData = {
        items: cart.map(item => ({ name: item.name, qty: item.qty, price: item.price })),
        total: total,
        cartItems: cart.map(item => ({ id: item.id, qty: item.qty }))
    };
    showPayment(total);
}

function showPayment(total) {
    paymentCountdown = 20;
    document.getElementById('paymentAmount').textContent = formatRupiah(total);
    document.getElementById('paymentStatus').textContent = '⏳ Menunggu Pembayaran';
    document.getElementById('paymentStatus').className = 'payment-status waiting';
    document.getElementById('timerCircle').style.strokeDashoffset = '0';
    document.getElementById('timerNumber').textContent = '20';
    document.getElementById('timerNumber').style.color = 'var(--primary)';
    document.getElementById('timerCircle').style.stroke = '#0066cc';
    document.getElementById('qrisOverlay').classList.remove('show');
    document.getElementById('qrisOverlay').innerHTML = `
        <div class="qris-loader"></div>
        <span>Menunggu Pembayaran...</span>
    `;
    document.getElementById('btnPaymentCheck').innerHTML = '<i class="fas fa-check"></i> Saya Sudah Bayar';
    document.getElementById('btnPaymentCheck').disabled = true;
    document.getElementById('paymentStatus').textContent = '⏳ Menunggu Pembayaran';
    document.getElementById('paymentStatus').className = 'payment-status waiting';
    showPage('payment');
    startPaymentTimer();
}

function startPaymentTimer() {
    if (paymentTimer) clearInterval(paymentTimer);
    const totalDuration = 20;
    const circle = document.getElementById('timerCircle');
    const circumference = 339.292;
    paymentTimer = setInterval(() => {
        paymentCountdown--;
        document.getElementById('timerNumber').textContent = paymentCountdown;
        const progress = (totalDuration - paymentCountdown) / totalDuration;
        const offset = circumference * progress;
        circle.style.strokeDashoffset = offset;
        if (paymentCountdown <= 5) {
            circle.style.stroke = '#e53e3e';
            document.getElementById('timerNumber').style.color = '#e53e3e';
        }
        if (paymentCountdown <= 0) {
            clearInterval(paymentTimer);
            paymentTimer = null;
            document.getElementById('qrisOverlay').classList.add('show');
            document.getElementById('paymentStatus').textContent = '⏳ Menunggu Pembayaran...';
            setTimeout(() => {
                document.getElementById('btnPaymentCheck').disabled = false;
                document.getElementById('paymentStatus').textContent = '⏳ Silakan konfirmasi pembayaran';
            }, 2000);
        }
    }, 1000);
}

function checkPayment() {
    document.getElementById('btnPaymentCheck').disabled = true;
    document.getElementById('paymentStatus').textContent = '🔄 Memverifikasi pembayaran...';
    document.getElementById('qrisOverlay').classList.add('show');
    document.getElementById('qrisOverlay').innerHTML = `
        <div class="qris-loader"></div>
        <span>Memverifikasi Pembayaran...</span>
    `;
    setTimeout(() => {
        document.getElementById('paymentStatus').textContent = '✅ Pembayaran Berhasil!';
        document.getElementById('paymentStatus').className = 'payment-status success';
        document.getElementById('qrisOverlay').innerHTML = `
            <div style="font-size:48px;">✅</div>
            <span>Pembayaran Berhasil!</span>
        `;
        if (paymentTimer) {
            clearInterval(paymentTimer);
            paymentTimer = null;
        }
        document.getElementById('btnPaymentCheck').innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses Pesanan...';
        document.getElementById('btnPaymentCheck').disabled = true;
        setTimeout(() => {
            processOrderAfterPayment();
            showNotification('success', '✅ Pembayaran berhasil! Pesanan sedang diproses.');
            showPage('pesanan');
            renderOrders();
            resetPayment();
        }, 2000);
    }, 2000);
}

function processOrderAfterPayment() {
    if (pendingOrderData) {
        const order = {
            id: 'ORD' + String(orders.length + 1).padStart(3, '0'),
            date: new Date().toLocaleDateString('id-ID'),
            items: pendingOrderData.items,
            total: pendingOrderData.total,
            status: 'Menunggu Diproses',
            user: currentUser.name,
            payment: 'QRIS'
        };
        orders.push(order);
        pendingOrderData.cartItems.forEach(item => {
            const product = products.find(p => p.id === item.id);
            if (product) {
                product.stock -= item.qty;
            }
        });
        cart = [];
        pendingOrderData = null;
        saveToStorage();
        updateCartBadge();
        renderCart();
        updateOrderCount();
    }
}

function cancelPayment() {
    if (paymentTimer) {
        clearInterval(paymentTimer);
        paymentTimer = null;
    }
    pendingOrderData = null;
    showNotification('info', '💳 Pembayaran dibatalkan.');
    showPage('katalog');
    resetPayment();
}

function resetPayment() {
    paymentCountdown = 20;
    document.getElementById('timerNumber').textContent = '20';
    document.getElementById('timerNumber').style.color = 'var(--primary)';
    document.getElementById('timerCircle').style.stroke = '#0066cc';
    document.getElementById('timerCircle').style.strokeDashoffset = '0';
    document.getElementById('qrisOverlay').classList.remove('show');
    document.getElementById('qrisOverlay').innerHTML = `
        <div class="qris-loader"></div>
        <span>Menunggu Pembayaran...</span>
    `;
    document.getElementById('btnPaymentCheck').innerHTML = '<i class="fas fa-check"></i> Saya Sudah Bayar';
    document.getElementById('btnPaymentCheck').disabled = true;
    document.getElementById('paymentStatus').textContent = '⏳ Menunggu Pembayaran';
    document.getElementById('paymentStatus').className = 'payment-status waiting';
    pendingOrderData = null;
}

// ============================================================
// ORDER FUNCTIONS
// ============================================================
function updateOrderCount() {
    document.getElementById('orderCount').textContent = orders.length + ' pesanan';
    document.getElementById('orderBadge').textContent = orders.filter(o => o.status !== 'Selesai').length;
}

function renderOrders() {
    const container = document.getElementById('orderList');
    const filter = document.getElementById('filterOrderStatus').value;
    let filtered = orders;
    if (filter) {
        filtered = orders.filter(o => o.status === filter);
    }
    if (filtered.length === 0) {
        container.innerHTML = `
            <p class="empty-state-small">
                <i class="fas fa-clipboard-list"></i>
                ${orders.length === 0 ? 'Belum ada pesanan.' : 'Tidak ada pesanan dengan status ini.'}
                ${orders.length === 0 ? '<a href="#" onclick="showPage(\'katalog\')">Mulai belanja</a>' : ''}
            </p>
        `;
        return;
    }
    let html = '';
    filtered.forEach(order => {
        const statusClass = order.status.toLowerCase().replace(' ', '');
        const items = order.items.map(i => `${i.name} x${i.qty}`).join(', ');
        html += `
            <div class="order-item">
                <div class="order-info">
                    <div class="order-id">${order.id}</div>
                    <div class="order-date">${order.date} • ${order.user}</div>
                    <div class="order-products">${items}</div>
                </div>
                <div style="text-align:right;">
                    <div class="order-total">${formatRupiah(order.total)}</div>
                    <span class="order-status ${statusClass}">${order.status}</span>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

function filterOrders() {
    renderOrders();
}

// ============================================================
// PRODUCT FUNCTIONS
// ============================================================
function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    const featured = products.slice(0, 6);
    container.innerHTML = featured.map(p => `
        <div class="product-card">
            <div style="font-size:32px;margin-bottom:6px;">${p.image}</div>
            <div class="product-name">${p.name}</div>
            <div class="product-category">${p.category}</div>
            <div class="product-price">${formatRupiah(p.price)}</div>
            <div class="product-stock">Stok: ${p.stock} ${p.unit}</div>
            <div class="product-actions">
                <input type="number" id="qty_${p.id}" value="1" min="1" max="${p.stock}">
                <button onclick="addToCart('${p.id}', document.getElementById('qty_${p.id}').value)" ${p.stock === 0 ? 'disabled' : ''}>
                    <i class="fas fa-cart-plus"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function renderProducts() {
    const container = document.getElementById('productGrid');
    const search = document.getElementById('searchProduct').value.toLowerCase();
    const category = document.getElementById('filterCategory').value;
    let filtered = products;
    if (search) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(search) || p.id.toLowerCase().includes(search));
    }
    if (category) {
        filtered = filtered.filter(p => p.category === category);
    }
    document.getElementById('katalogCount').textContent = filtered.length + ' produk';
    if (filtered.length === 0) {
        container.innerHTML = `<p class="empty-state-small" style="grid-column:1/-1;"><i class="fas fa-search"></i>Tidak ada produk yang ditemukan</p>`;
        return;
    }
    container.innerHTML = filtered.map(p => `
        <div class="product-card">
            <div style="font-size:32px;margin-bottom:6px;">${p.image}</div>
            <div class="product-name">${p.name}</div>
            <div class="product-category">${p.category}</div>
            <div class="product-price">${formatRupiah(p.price)}</div>
            <div class="product-stock">Stok: ${p.stock} ${p.unit}</div>
            <div class="product-actions">
                <input type="number" id="qty_${p.id}" value="1" min="1" max="${p.stock}">
                <button onclick="addToCart('${p.id}', document.getElementById('qty_${p.id}').value)" ${p.stock === 0 ? 'disabled' : ''}>
                    <i class="fas fa-cart-plus"></i> Tambah
                </button>
            </div>
        </div>
    `).join('');
}

function filterProducts() {
    renderProducts();
}

function filterCategory(category) {
    document.getElementById('filterCategory').value = category;
    showPage('katalog');
    renderProducts();
}

// ============================================================
// AUTH FUNCTIONS
// ============================================================
function switchAuth(tab) {
    document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
    document.querySelector(`.auth-tab:nth-child(${tab === 'login' ? 1 : 2})`).classList.add('active');
    document.getElementById('formLogin').style.display = tab === 'login' ? 'block' : 'none';
    document.getElementById('formRegister').style.display = tab === 'register' ? 'block' : 'none';
}

function registerUser(event) {
    event.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const phone = document.getElementById('regPhone').value.trim();
    const password = document.getElementById('regPassword').value;
    const strFile = document.getElementById('regStr').files[0];
    const ktpFile = document.getElementById('regKtp').files[0];
    if (!name || !email || !phone || !password) {
        showNotification('error', '⚠️ Semua field harus diisi!');
        return;
    }
    if (password.length < 6) {
        showNotification('error', '⚠️ Password minimal 6 karakter!');
        return;
    }
    if (!strFile || !ktpFile) {
        showNotification('error', '⚠️ Harap upload STR/SIP dan KTP!');
        return;
    }
    const user = { name, email, phone, password, strFile: strFile.name, ktpFile: ktpFile.name, verified: false, registeredAt: new Date().toISOString() };
    localStorage.setItem('medidistro_pending_user', JSON.stringify(user));
    showNotification('info', '✅ Pendaftaran berhasil! Silakan tunggu verifikasi dari admin maksimal 1x24 jam.');
    document.getElementById('formRegister').reset();
    switchAuth('login');
}

function loginUser(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    if (!email || !password) {
        showNotification('error', '⚠️ Email dan password harus diisi!');
        return;
    }
    const pendingUser = localStorage.getItem('medidistro_pending_user');
    if (pendingUser) {
        const user = JSON.parse(pendingUser);
        if (user.email === email && user.password === password) {
            if (!user.verified) {
                showNotification('error', '⚠️ Akun Anda belum diverifikasi. Silakan tunggu konfirmasi admin.');
                return;
            }
        }
    }
    currentUser = { name: email.split('@')[0], email: email, verified: true };
    isLoggedIn = true;
    localStorage.setItem('medidistro_user', JSON.stringify(currentUser));
    showNotification('success', '✅ Login berhasil! Selamat datang, ' + currentUser.name + '!');
    updateUserStatus();
    showPage('home');
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
}

function logoutUser() {
    currentUser = null;
    isLoggedIn = false;
    localStorage.removeItem('medidistro_user');
    updateUserStatus();
    showNotification('info', '👋 Anda telah logout.');
    showPage('home');
}

function updateUserStatus() {
    const dot = document.getElementById('userStatusDot');
    const text = document.getElementById('userStatusText');
    const btnLogin = document.getElementById('btnLogin');
    const btnLogout = document.getElementById('btnLogout');
    if (isLoggedIn && currentUser) {
        dot.className = 'status-dot-small active';
        text.textContent = currentUser.name + (currentUser.verified ? ' ✅' : ' ⏳');
        btnLogin.style.display = 'none';
        btnLogout.style.display = 'flex';
    } else {
        dot.className = 'status-dot-small';
        text.textContent = 'Belum Login';
        btnLogin.style.display = 'flex';
        btnLogout.style.display = 'none';
    }
}

// ============================================================
// NOTIFICATION
// ============================================================
function showNotification(type, message) {
    const container = document.getElementById('notification');
    const el = document.createElement('div');
    el.className = `notification ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(10px)';
        el.style.transition = 'all 0.3s ease';
        setTimeout(() => el.remove(), 300);
    }, 3500);
}

// ============================================================
// UTILITY
// ============================================================
function formatRupiah(value) {
    if (!value) return 'Rp 0';
    const num = parseFloat(value);
    if (isNaN(num)) return 'Rp 0';
    return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}

// ============================================================
// EXPOSE GLOBALS
// ============================================================
window.showPage = showPage;
window.toggleMobileMenu = toggleMobileMenu;
window.closeAll = closeAll;
window.toggleCart = toggleCart;
window.closeCart = closeCart;
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQty = updateCartQty;
window.checkout = checkout;
window.filterProducts = filterProducts;
window.filterCategory = filterCategory;
window.filterOrders = filterOrders;
window.switchAuth = switchAuth;
window.registerUser = registerUser;
window.loginUser = loginUser;
window.logoutUser = logoutUser;
window.showNotification = showNotification;
window.checkPayment = checkPayment;
window.cancelPayment = cancelPayment;
window.showPayment = showPayment;

console.log('🏥 MediDistro RS v3.0 loaded!');
console.log('📦 ' + products.length + ' products loaded.');
console.log('👥 ' + (isLoggedIn ? 'Logged in as ' + currentUser.name : 'Not logged in'));