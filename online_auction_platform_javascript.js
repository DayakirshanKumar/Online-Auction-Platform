/* 1. CONSTANTS, STORAGE KEYS & SVG VISUAL LIBRARY*/
const STORAGE_KEYS = {
    USERS: 'oap_users_v2',
    CURRENT_USER: 'oap_current_user_v2',
    ITEMS: 'oap_items_v2',
    CART: 'oap_cart_v2',
    WATCHLIST: 'oap_watchlist_v2',
    ORDERS: 'oap_orders_v2'
};

const CATEGORIES = ['All', 'Electronics', 'Watches', 'Collectibles', 'Art & Antiques', 'Vehicles', 'Fashion'];
const MIN_BID_INCREMENT = 500;

// Built-in crisp SVG illustrations & gradient themes so images never break
const VISUAL_THEMES = {
    laptop: {
        bg: 'linear-gradient(135deg, #1e3a8a, #3b82f6)',
        svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="14" width="44" height="28" rx="4" fill="#fff" fill-opacity="0.18" stroke="#fff" stroke-width="2.5"/><path d="M4 46h56l-4 5H8l-4-5z" fill="#fff"/><circle cx="32" cy="28" r="5" fill="#fbbf24"/></svg>`
    },
    camera: {
        bg: 'linear-gradient(135deg, #0f172a, #475569)',
        svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="8" y="18" width="48" height="32" rx="6" fill="#fff" fill-opacity="0.16" stroke="#fff" stroke-width="2.5"/><path d="M22 18l4-6h12l4 6" stroke="#fff" stroke-width="2.5"/><circle cx="32" cy="34" r="10" stroke="#fbbf24" stroke-width="3"/><circle cx="32" cy="34" r="4" fill="#fff"/></svg>`
    },
    watch: {
        bg: 'linear-gradient(135deg, #78350f, #d97706)',
        svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="24" y="6" width="16" height="12" rx="2" fill="#fff" fill-opacity="0.3"/><rect x="24" y="46" width="16" height="12" rx="2" fill="#fff" fill-opacity="0.3"/><circle cx="32" cy="32" r="16" fill="#0f172a" stroke="#fef3c7" stroke-width="3"/><path d="M32 22v10l7 4" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/></svg>`
    },
    art: {
        bg: 'linear-gradient(135deg, #581c87, #a855f7)',
        svg: `<svg viewBox="0 0 64 64" fill="none"><rect x="10" y="12" width="44" height="40" rx="4" fill="#fff" fill-opacity="0.15" stroke="#fef3c7" stroke-width="3"/><circle cx="23" cy="24" r="5" fill="#fbbf24"/><path d="M14 46l12-14 9 9 7-7 8 12H14z" fill="#fff" fill-opacity="0.85"/></svg>`
    },
    collectible: {
        bg: 'linear-gradient(135deg, #065f46, #10b981)',
        svg: `<svg viewBox="0 0 64 64" fill="none"><polygon points="32,8 40,24 58,26 45,38 48,56 32,47 16,56 19,38 6,26 24,24" fill="#fbbf24" stroke="#fff" stroke-width="2.5"/></svg>`
    },
    vehicle: {
        bg: 'linear-gradient(135deg, #991b1b, #ef4444)',
        svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="17" cy="44" r="9" stroke="#fff" stroke-width="3"/><circle cx="47" cy="44" r="9" stroke="#fff" stroke-width="3"/><path d="M17 44l10-16h14l6 16M27 28l-4-8h8M41 28l5-8h6" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    fashion: {
        bg: 'linear-gradient(135deg, #831843, #ec4899)',
        svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M22 22c0-6 4.5-10 10-10s10 4 10 10" stroke="#fef3c7" stroke-width="3"/><rect x="12" y="22" width="40" height="30" rx="5" fill="#fff" fill-opacity="0.2" stroke="#fff" stroke-width="2.5"/><circle cx="32" cy="36" r="4" fill="#fbbf24"/></svg>`
    },
    antique: {
        bg: 'linear-gradient(135deg, #115e59, #14b8a6)',
        svg: `<svg viewBox="0 0 64 64" fill="none"><path d="M24 12h16l-3 8c6 4 9 11 9 18 0 8-5 14-14 14s-14-6-14-14c0-7 3-14 9-18l-3-8z" fill="#fff" fill-opacity="0.22" stroke="#fef3c7" stroke-width="2.5"/><path d="M22 36h20" stroke="#fbbf24" stroke-width="2.5"/></svg>`
    }
};

/* 2. DEFAULT SEED DATA (USERS & 8+ REALISTIC AUCTION ITEMS */
function getDefaultUsers() {
    return [
        { id: 'u_admin', name: 'DMN team', email: 'admin@auction.com', password: 'admin123', role: 'admin' },
        { id: 'u_bidder', name: 'User', email: 'User@auction.com', password: 'user123', role: 'bidder' },
        { id: 'u_User2', name: 'User2 ', email: 'User2@auction.com', password: 'user123', role: 'bidder' }
    ];
}

function getDefaultItems() {
    const now = Date.now();
    const hr = 3600 * 1000;
    return [
        {
            id: 'item_1',
            title: 'Apple MacBook Pro 14" M3 Pro (18GB / 512GB)',
            category: 'Electronics',
            basePrice: 110000,
            currentBid: 124500,
            buyNowPrice: 158000,
            endTime: now + 4.5 * hr,
            condition: 'Like New',
            seller: 'TechVault India',
            visual: 'laptop',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjQ6d3AL_09KpuPw5FLnEASbnpO6-EZLfovyK_mGGrMz9LXuEGcm3LNwg7&s=10',
            sold: false,
            description: 'Space Black MacBook Pro M3 Pro with original box, 98% battery health, and AppleCare+ coverage remaining. Verified by our electronics inspection team.',
            bids: [
                { bidderName: 'User2 ', bidderEmail: 'User2@auction.com', amount: 124500, time: now - 1800000 },
                { bidderName: 'User', bidderEmail: 'user@auction.com', amount: 118000, time: now - 5400000 }
            ],
            reviews: [
                { userName: 'Vikram Singh', rating: 5, comment: 'Seller provides authentic Apple devices with full invoice.', date: '2026-11-20' }
            ]
        },
        {
            id: 'item_2',
            title: 'Omega Speedmaster Moonwatch Professional',
            category: 'Watches',
            basePrice: 320000,
            currentBid: 365000,
            buyNowPrice: 440000,
            endTime: now + 18 * hr,
            condition: 'Mint',
            seller: 'Horology House Mumbai',
            visual: 'watch',
            imageUrl: 'https://www.swatch.com/dw/image/v2/BDNV_PRD/on/demandware.static/-/Library-Sites-swarp-global/default/dwf04b360b/images/Swatch/collections/2026/moonswatch-silver-snowflake/umbrella/d_mssilver_umbrella_960x1200.png?im=Resize,width=768,type=downsize',
            sold: false,
            description: 'Iconic chronograph with Co-Axial Master Chronometer calibre 3861, sapphire crystal, stainless steel bracelet, and complete authenticity papers.',
            bids: [
                { bidderName: 'User', bidderEmail: 'user@auction.com', amount: 365000, time: now - 2400000 },
                { bidderName: 'User2 ', bidderEmail: 'User2@auction.com', amount: 340000, time: now - 7200000 }
            ],
            reviews: [
                { userName: 'Kabir Malhotra', rating: 5, comment: 'Stunning timepiece and super smooth verification process.', date: '2026-11-22' },
                { userName: 'Meera Nair', rating: 4, comment: 'Great condition, box and papers look immaculate.', date: '2026-11-25' }
            ]
        },
        {
            id: 'item_3',
            title: '1983 World Cup Signed Commemorative Cricket Bat',
            category: 'Collectibles',
            basePrice: 45000,
            currentBid: 62000,
            buyNowPrice: 95000,
            endTime: now + 3.2 * hr,
            condition: 'Vintage',
            seller: 'Heritage Sports Memorabilia',
            visual: 'collectible',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3rw3FJx5po_QbAishRLiHxmZwPgdLphm6DUCgPSOW9kGBO6kDL9iHDCnC&s=10',
            sold: false,
            description: 'Collector-grade English Willow bat featuring authenticated signatures from legendary 1983 Indian cricket icons, encased in a UV-protected display frame.',
            bids: [
                { bidderName: 'User2 ', bidderEmail: 'User2@auction.com', amount: 62000, time: now - 900000 }
            ],
            reviews: [
                { userName: 'Siddharth Rao', rating: 5, comment: 'Certificate of authenticity included. True collector gem!', date: '2026-11-18' }
            ]
        },
        {
            id: 'item_4',
            title: 'Hand-Painted Tanjore Gold Foil Artwork (24x30")',
            category: 'Art & Antiques',
            basePrice: 28000,
            currentBid: 34500,
            buyNowPrice: 52000,
            endTime: now + 30 * hr,
            condition: 'Brand New',
            seller: 'Kala Kendra Galleries',
            visual: 'art',
            imageUrl: 'https://i.etsystatic.com/17534100/r/il/860095/2186419135/il_570xN.2186419135_gc5h.jpg',
            sold: false,
            description: 'Traditional South Indian Tanjore painting crafted with 22K gold leaf, natural mineral pigments, and classic Burma teakwood frame.',
            bids: [
                { bidderName: 'User', bidderEmail: 'user@auction.com', amount: 34500, time: now - 4100000 }
            ],
            reviews: [
                { userName: 'Priya Iyer', rating: 5, comment: 'Exquisite craftsmanship and rich gold foil detailing.', date: '2026-11-24' }
            ]
        },
        {
            id: 'item_5',
            title: 'Royal Enfield Interceptor 650 Custom Cafe Racer',
            category: 'Vehicles',
            basePrice: 195000,
            currentBid: 228000,
            buyNowPrice: 285000,
            endTime: now + 42 * hr,
            condition: 'Excellent',
            seller: 'Punjab Moto Classics',
            visual: 'vehicle',
            imageUrl: 'https://www.royalenfield.com/content/dam/royal-enfield-revamp/header/shop/configure/continental-gt.webp',
            sold: false,
            description: 'Single-owner 2024 Interceptor 650 with only 4,200 km on the odometer. Features bespoke brushed-chrome tank, leather seat, and full service history.',
            bids: [
                { bidderName: 'User2 ', bidderEmail: 'User2@auction.com', amount: 228000, time: now - 3600000 },
                { bidderName: 'User', bidderEmail: 'user@auction.com', amount: 215000, time: now - 8600000 }
            ],
            reviews: []
        },
        {
            id: 'item_6',
            title: 'Sony Alpha A7 IV Mirrorless Camera + 24-70mm GM',
            category: 'Electronics',
            basePrice: 145000,
            currentBid: 162000,
            buyNowPrice: 215000,
            endTime: now + 11 * hr,
            condition: 'Mint',
            seller: 'LensCraft Studio Delhi',
            visual: 'camera',
            imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Sony_A7_IV_%28ILCE-7M4%29_-_by_Henry_S%C3%B6derlund_%2851739988735%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
            sold: false,
            description: '33MP full-frame sensor with under 3,500 shutter actuations. Includes 24-70mm f/2.8 lens, dual batteries, and weather-sealed carry case.',
            bids: [
                { bidderName: 'User', bidderEmail: 'user@auction.com', amount: 162000, time: now - 1200000 }
            ],
            reviews: [
                { userName: 'Arjun Kapoor', rating: 4, comment: 'Clean sensor and razor-sharp lens glass.', date: '2026-11-26' }
            ]
        },
        {
            id: 'item_7',
            title: 'Sabyasachi Embroidered Velvet Designer Clutch',
            category: 'Fashion',
            basePrice: 22000,
            currentBid: 27500,
            buyNowPrice: 42000,
            endTime: now + 5.2 * hr,
            condition: 'Brand New',
            seller: 'LuxeCloset Bengaluru',
            visual: 'fashion',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRW7dF3Eps5hfS6ZnDrNnohIPqU59IwiKuDPHCFFA6aQ&s=10',
            sold: false,
            description: 'Limited-edition royal burgundy velvet clutch with antique brass Tiger emblem, zardosi embroidery, and detachable gold chain strap.',
            bids: [
                { bidderName: 'User2 ', bidderEmail: 'User2@auction.com', amount: 27500, time: now - 2100000 }
            ],
            reviews: [
                { userName: 'Neha Joshi', rating: 5, comment: '100% authentic with original dust bag and tags.', date: '2026-11-27' }
            ]
        },
        {
            id: 'item_8',
            title: '19th Century Bidriware Silver-Inlaid Antique Vase',
            category: 'Art & Antiques',
            basePrice: 35000,
            currentBid: 41000,
            buyNowPrice: 68000,
            endTime: now + 26 * hr,
            condition: 'Vintage',
            seller: 'Deccan Heritage Curators',
            visual: 'antique',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB2A1_RqkEYL8JtGZsqd8FWQvOH_njrwthH62XFcYP_A&s=10',
            sold: false,
            description: 'Rare museum-quality Bidriware metalwork vase featuring intricate floral pure silver inlay from Karnataka, accompanied by provenance documentation.',
            bids: [],
            reviews: []
        },
        {
            id: 'item_9',
            title: 'Ray ban meta glasses',
            category: 'Fashion',
            basePrice: 35000,
            currentBid: 35000,
            buyNowPrice: 40000,
            endTime: now + 40 * hr,
            condition: 'Brand New',
            seller: 'DMN team',
            visual: 'fashion',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQpRT-dsV9qJ01NgWiJTAw0IHV85Dr6BDYXh9e8BOy9NQ&s=10',
            sold: false,
            description: 'Ray ban meta glasses gen 3. brand new condition',
            bids: [],
            reviews: []
        },
        {
            id: 'item_10',
            title: 'Cristiano Ronaldo CR7 signed Jersey',
            category: 'Collectibles',
            basePrice: 7000,
            currentBid: 7000,
            buyNowPrice: 12000,
            endTime: now + 70 * hr,
            condition: 'Excellent',
            seller: 'DMN team',
            visual: 'collectible',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXo9lGCpfWwyCSF4c8Cq1JKoUx-T8_-XtATT9zwzL9NQ&s=10',
            sold: false,
            description: 'CR7 signed jersey',
            bids: [],
            reviews: []
        },
        {
            id: 'item_11',
            title: '1890 Indian silver coin',
            category: 'Collectibles',
            basePrice: 100000,
            currentBid: 100000,
            buyNowPrice: 180000,
            endTime: now + 70 * hr,
            condition: 'Vintage',
            seller: 'DMN team',
            visual: 'collectible',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2Tby0Iu-B-f3PK1tOKM7W97VsZR1g7uijasgAOLiB0Fg2saB61I5s9ePA&s=10',
            sold: false,
            description: '1890 Indian silver coin in new condition.',
            bids: [],
            reviews: []
        },
        {
            id: 'item_12',
            title: 'Maruti Suzuki Swift',
            category: 'Vehicles',
            basePrice: 400000,
            currentBid: 400000,
            buyNowPrice: 550000,
            endTime: now + 70 * hr,
            condition: 'Brand New',
            seller: 'DMN team',
            visual: 'vehicle',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqPufqmyo-UJOHWK5jrsKi9CoLc7V-peHEGJYjd5kqLQ&s=10',
            sold: false,
            description: 'Brand new condition. 9897 Km run only. 8 months old.',
            bids: [],
            reviews: []
        },
        {
            id: 'item_13',
            title: 'Washing Machine',
            category: 'Electronics',
            basePrice: 10000,
            currentBid: 10000,
            buyNowPrice: 20000,
            endTime: now + 70 * hr,
            condition: 'Brand New',
            seller: 'DMN team',
            visual: 'laptop',
            imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQluKQ3VMCbTBRCrXrrcJprNqnJ9OmTVMewI3VOUswi3UzKWF06i9V0Y0w&s=10',
            sold: false,
            description: 'Brand new Condition. 2 months used only.',
            bids: [],
            reviews: []
        },
        {
            id: 'item_14',
            title: 'iPhone 17 Pro',
            category: 'Electronics',
            basePrice: 95000,
            currentBid: 95000,
            buyNowPrice: 105000,
            endTime: now + 70 * hr,
            condition: 'Brand New',
            seller: 'DMN team',
            visual: 'laptop',
            imageUrl: 'https://zonealpha.in/cdn/shop/files/Picsart_26-11-02_12-07-05-225.jpg?v=1794396550&width=3464',
            sold: false,
            description: 'Brand new condition iphone17 pro. Only 2 months used.',
            bids: [],
            reviews: []
        },
    ];
}

/* 3. APPLICATION STATE & LOCALSTORAGE HELPERS*/
let users = [];
let currentUser = null;
let items = [];
let cart = [];      // Array of { itemId, userEmail, price, title, category }
let watchlist = []; // Array of itemId strings for current user
let orders = [];    // Array of completed orders

let selectedCategory = 'All';
let activeDetailItemId = null;
let activeDetailTab = 'bidding';
let activeDrawerTab = 'cart';
let selectedReviewRating = 0;
let pendingConfirmAction = null;

function loadState() {
    try {
        users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || getDefaultUsers();
        currentUser = JSON.parse(localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) || null;
        items = JSON.parse(localStorage.getItem(STORAGE_KEYS.ITEMS)) || getDefaultItems();
        cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART)) || [];
        watchlist = JSON.parse(localStorage.getItem(STORAGE_KEYS.WATCHLIST)) || [];
        orders = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS)) || [];
        saveState();
    } catch (err) {
        console.error('Error loading localStorage:', err);
        users = getDefaultUsers();
        items = getDefaultItems();
    }
}

function saveState() {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    localStorage.setItem(STORAGE_KEYS.ITEMS, JSON.stringify(items));
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    localStorage.setItem(STORAGE_KEYS.WATCHLIST, JSON.stringify(watchlist));
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

function resetDemoData() {
    items = getDefaultItems();
    cart = [];
    watchlist = [];
    orders = [];
    saveState();
    renderAll();
    showToast('Demo data has been restored!', 'info');
}

/*4. UTILITY FUNCTIONS (CURRENCY, TIMER, RATINGS, TOASTS */
function formatINR(amount) {
    return '₹' + Number(amount || 0).toLocaleString('en-IN');
}

function formatTimeLeft(endTime) {
    const diff = endTime - Date.now();
    if (diff <= 0) return { text: 'Auction Ended', ended: true, urgent: false };
    const hrs = Math.floor(diff / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    const pad = (n) => String(n).padStart(2, '0');
    return {
        text: `${hrs}h ${pad(mins)}m ${pad(secs)}s`,
        ended: false,
        urgent: diff < 6 * 3600000
    };
}

function getAverageRating(item) {
    if (!item.reviews || item.reviews.length === 0) return { avg: 0, count: 0 };
    const sum = item.reviews.reduce((acc, r) => acc + r.rating, 0);
    return { avg: (sum / item.reviews.length).toFixed(1), count: item.reviews.length };
}

function getVisualMarkup(item) {
    const theme = VISUAL_THEMES[item.visual] || VISUAL_THEMES.collectible;
    if (item.imageUrl && item.imageUrl.trim() !== '') {
        return `<img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title)}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
                <div style="display:none;">${theme.svg}</div>`;
    }
    return theme.svg;
}

function escapeHtml(str) {
    return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(30px)';
        toast.style.transition = 'all 0.25s ease';
        setTimeout(() => toast.remove(), 260);
    }, 3200);
}

/*5. NAVIGATION, MODALS & DRAWER CONTROLS */
function showView(viewName) {
    const catView = document.getElementById('catalogueView');
    const admView = document.getElementById('adminView');
    const navCat = document.getElementById('navCatalogue');
    const navAdm = document.getElementById('navAdmin');

    if (viewName === 'admin') {
        if (!currentUser || currentUser.role !== 'admin') {
            showToast('Please login as Admin to access the Admin Dashboard.', 'info');
            openAuthModal('login');
            fillDemoCreds('admin@auction.com', 'admin123');
            return;
        }
        catView.classList.add('hidden');
        admView.classList.remove('hidden');
        navCat.classList.remove('active');
        navAdm.classList.add('active');
        renderAdminTable();
    } else {
        admView.classList.add('hidden');
        catView.classList.remove('hidden');
        navAdm.classList.remove('active');
        navCat.classList.add('active');
        renderCatalogue();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function handleAdminNavClick() {
    showView('admin');
}

function toggleMobileMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
}

function openModal(id) {
    document.getElementById(id).classList.add('open');
}

function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    if (id === 'itemDetailModal') activeDetailItemId = null;
}

function openConfirmModal(message, onConfirm) {
    document.getElementById('confirmMessage').textContent = message;
    pendingConfirmAction = onConfirm;
    openModal('confirmModal');
}

document.getElementById('confirmProceedBtn').addEventListener('click', () => {
    if (typeof pendingConfirmAction === 'function') {
        pendingConfirmAction();
    }
    pendingConfirmAction = null;
    closeModal('confirmModal');
});

/* 6. AUTHENTICATION (LOGIN, REGISTER & VALIDATION) */
function openAuthModal(tab = 'login') {
    switchAuthTab(tab);
    clearAuthErrors();
    openModal('authModal');
}

function switchAuthTab(tab) {
    const isLogin = tab === 'login';
    document.getElementById('loginForm').classList.toggle('hidden', !isLogin);
    document.getElementById('registerForm').classList.toggle('hidden', isLogin);
    document.getElementById('demoQuickFill').classList.toggle('hidden', !isLogin);
    document.getElementById('tabLogin').classList.toggle('active', isLogin);
    document.getElementById('tabRegister').classList.toggle('active', !isLogin);
    document.getElementById('authModalTitle').textContent = isLogin ? 'Sign In to Bid' : 'Create Your Account';
    clearAuthErrors();
}

function clearAuthErrors() {
    ['errLoginEmail', 'errLoginPassword', 'errRegName', 'errRegEmail', 'errRegPassword', 'errRegConfirm']
        .forEach(id => { document.getElementById(id).textContent = ''; });
}

function fillDemoCreds(email, pass) {
    switchAuthTab('login');
    document.getElementById('loginEmail').value = email;
    document.getElementById('loginPassword').value = pass;
    showToast(`Filled credentials for ${email}`, 'info');
}

function quickSwitchAdmin() {
    const admin = users.find(u => u.role === 'admin');
    if (admin) {
        currentUser = admin;
        saveState();
        updateNavbarAuth();
        showView('admin');
        showToast(`Logged in as ${admin.name} (Admin)`, 'success');
    }
}

function handleLogin(e) {
    e.preventDefault();
    clearAuthErrors();
    const email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const password = document.getElementById('loginPassword').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valid = true;

    if (!emailRegex.test(email)) {
        document.getElementById('errLoginEmail').textContent = 'Please enter a valid email address.';
        valid = false;
    }
    if (password.length < 6) {
        document.getElementById('errLoginPassword').textContent = 'Password must be at least 6 characters.';
        valid = false;
    }
    if (!valid) return;

    const user = users.find(u => u.email.toLowerCase() === email && u.password === password);
    if (!user) {
        document.getElementById('errLoginPassword').textContent = 'Invalid email or password. Try the quick-fill demo buttons!';
        return;
    }

    currentUser = user;
    saveState();
    closeModal('authModal');
    renderAll();
    showToast(`Welcome back, ${user.name}!`, 'success');
}

function handleRegister(e) {
    e.preventDefault();
    clearAuthErrors();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim().toLowerCase();
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;
    const role = document.getElementById('regRole').value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let valid = true;

    if (name.length < 2) {
        document.getElementById('errRegName').textContent = 'Full name must be at least 2 characters.';
        valid = false;
    }
    if (!emailRegex.test(email)) {
        document.getElementById('errRegEmail').textContent = 'Please enter a valid email address.';
        valid = false;
    } else if (users.some(u => u.email.toLowerCase() === email)) {
        document.getElementById('errRegEmail').textContent = 'This email is already registered.';
        valid = false;
    }
    if (password.length < 6) {
        document.getElementById('errRegPassword').textContent = 'Password must be at least 6 characters.';
        valid = false;
    }
    if (password !== confirm) {
        document.getElementById('errRegConfirm').textContent = 'Passwords do not match.';
        valid = false;
    }
    if (!valid) return;

    const newUser = { id: 'u_' + Date.now(), name, email, password, role };
    users.push(newUser);
    currentUser = newUser;
    saveState();
    document.getElementById('registerForm').reset();
    closeModal('authModal');
    renderAll();
    showToast(`Account created! Welcome, ${name}.`, 'success');
}

function logoutUser() {
    currentUser = null;
    saveState();
    showView('catalogue');
    renderAll();
    showToast('You have been logged out.', 'info');
}

function updateNavbarAuth() {
    const btnAuth = document.getElementById('btnOpenAuth');
    const mobileAuth = document.getElementById('mobileAuthBtn');
    const pill = document.getElementById('userProfilePill');

    if (currentUser) {
        btnAuth.classList.add('hidden');
        mobileAuth.classList.add('hidden');
        pill.classList.remove('hidden');
        document.getElementById('userAvatarInitial').textContent = currentUser.name.charAt(0).toUpperCase();
        document.getElementById('userDisplayName').textContent = currentUser.name;
        document.getElementById('userDisplayRole').textContent = currentUser.role;
    } else {
        btnAuth.classList.remove('hidden');
        mobileAuth.classList.remove('hidden');
        pill.classList.add('hidden');
    }

    // Update Cart Badge Count for current user
    const userCart = getUserCart();
    document.getElementById('navCartCount').textContent = userCart.length;
}

/* 7. HERO STATS, CATEGORY PILLS & CATALOGUE RENDERING*/
function renderStats() {
    const activeCount = items.filter(i => !i.sold && i.endTime > Date.now()).length;
    const totalBids = items.reduce((sum, i) => sum + (i.bids ? i.bids.length : 0), 0);
    document.getElementById('statActiveAuctions').textContent = activeCount;
    document.getElementById('statTotalBids').textContent = totalBids;
    document.getElementById('statUsers').textContent = users.length;
}

function renderCategoryPills() {
    const container = document.getElementById('categoryPills');
    container.innerHTML = CATEGORIES.map(cat => `
        <button class="pill ${selectedCategory === cat ? 'active' : ''}" onclick="selectCategory('${cat}')">${cat}</button>
      `).join('');
}

function selectCategory(cat) {
    selectedCategory = cat;
    renderCategoryPills();
    renderCatalogue();
}

function resetFilters() {
    selectedCategory = 'All';
    document.getElementById('searchInput').value = '';
    document.getElementById('statusFilter').value = 'all';
    document.getElementById('sortSelect').value = 'featured';
    renderCategoryPills();
    renderCatalogue();
}

function renderCatalogue() {
    const search = document.getElementById('searchInput').value.trim().toLowerCase();
    const status = document.getElementById('statusFilter').value;
    const sort = document.getElementById('sortSelect').value;

    let filtered = items.filter(item => {
        const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
        const matchesSearch = !search ||
            item.title.toLowerCase().includes(search) ||
            item.description.toLowerCase().includes(search) ||
            item.category.toLowerCase().includes(search);

        const timeInfo = formatTimeLeft(item.endTime);
        let matchesStatus = true;
        if (status === 'active') matchesStatus = !item.sold && !timeInfo.ended;
        else if (status === 'ending') matchesStatus = !item.sold && !timeInfo.ended && timeInfo.urgent;
        else if (status === 'buynow') matchesStatus = !item.sold && !timeInfo.ended && item.buyNowPrice > 0;

        return matchesCat && matchesSearch && matchesStatus;
    });

    // Apply Sorting
    if (sort === 'price_asc') filtered.sort((a, b) => a.currentBid - b.currentBid);
    else if (sort === 'price_desc') filtered.sort((a, b) => b.currentBid - a.currentBid);
    else if (sort === 'most_bids') filtered.sort((a, b) => (b.bids.length) - (a.bids.length));
    else if (sort === 'ending_soon') filtered.sort((a, b) => a.endTime - b.endTime);

    document.getElementById('resultsCount').textContent = `Showing ${filtered.length} of ${items.length} items`;

    const grid = document.getElementById('catalogueGrid');
    if (filtered.length === 0) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3 style="margin-bottom:8px;">No matching auction items found</h3>
            <p style="color:var(--text-muted);margin-bottom:16px;">Try adjusting your search keywords or category filters.</p>
            <button class="btn btn-primary btn-sm" onclick="resetFilters()">Reset All Filters</button>
          </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(item => {
        const theme = VISUAL_THEMES[item.visual] || VISUAL_THEMES.collectible;
        const timeInfo = formatTimeLeft(item.endTime);
        const rating = getAverageRating(item);
        const isWatched = watchlist.includes(item.id);
        const isClosed = item.sold || timeInfo.ended;

        return `
          <article class="auction-card">
            <div class="card-visual" style="background:${theme.bg};">
              ${getVisualMarkup(item)}
              <div class="card-badges">
                <span class="badge badge-cat">${escapeHtml(item.category)}</span>
                ${item.sold ? '<span class="badge badge-sold">Sold</span>' : (timeInfo.urgent && !timeInfo.ended ? '<span class="badge badge-ending">Ending Soon</span>' : '')}
              </div>
              <button class="watchlist-btn ${isWatched ? 'active' : ''}" onclick="toggleWatchlist('${item.id}')" title="Toggle Watchlist">
                ${isWatched ? '♥' : '♡'}
              </button>
              <div class="timer-strip ${timeInfo.urgent && !isClosed ? 'urgent' : ''}">
                <span>${item.sold ? 'Sold Out' : 'Ends in'}</span>
                <span class="live-timer" data-endtime="${item.endTime}" data-sold="${item.sold}">
                  ${item.sold ? 'Completed' : timeInfo.text}
                </span>
              </div>
            </div>

            <div class="card-body">
              <div class="card-top-meta">
                <span>${item.bids.length} Bid${item.bids.length === 1 ? '' : 's'} • ${escapeHtml(item.condition)}</span>
                <span class="rating-chip">★ ${rating.count > 0 ? rating.avg : 'New'}</span>
              </div>

              <h3 class="card-title">${escapeHtml(item.title)}</h3>

              <div class="price-box">
                <div>
                  <span class="price-label">Current Bid</span>
                  <span class="price-current">${formatINR(item.currentBid)}</span>
                </div>
                <div class="price-base">
                  <span class="price-label">Base Price</span>
                  <span>${formatINR(item.basePrice)}</span>
                </div>
              </div>

              <div class="card-footer">
                <button class="btn ${isClosed ? 'btn-outline' : 'btn-primary'} btn-full" onclick="openItemDetail('${item.id}')">
                  ${isClosed ? 'View Details' : 'View &amp; Place Bid'}
                </button>
              </div>
            </div>
          </article>
        `;
    }).join('');
}

/*8. ITEM DETAILS MODAL, LIVE BIDDING, BUY NOW & REVIEWS*/
function openItemDetail(itemId, tab = 'bidding') {
    activeDetailItemId = itemId;
    activeDetailTab = tab;
    selectedReviewRating = 0;
    renderItemDetailModal();
    openModal('itemDetailModal');
}

function switchDetailTab(tab) {
    activeDetailTab = tab;
    renderItemDetailModal();
}

function renderItemDetailModal() {
    const item = items.find(i => i.id === activeDetailItemId);
    if (!item) return;

    const theme = VISUAL_THEMES[item.visual] || VISUAL_THEMES.collectible;
    const timeInfo = formatTimeLeft(item.endTime);
    const isClosed = item.sold || timeInfo.ended;
    const minNextBid = item.currentBid + MIN_BID_INCREMENT;
    const rating = getAverageRating(item);

    document.getElementById('detailModalTitle').textContent = item.title;

    const biddingTabHtml = `
        <div class="detail-grid">
          <div>
            <div class="detail-visual" style="background:${theme.bg};">
              ${getVisualMarkup(item)}
              <div class="timer-strip ${timeInfo.urgent && !isClosed ? 'urgent' : ''}">
                <span>${item.sold ? 'Status' : 'Time Remaining'}</span>
                <span class="live-timer" data-endtime="${item.endTime}" data-sold="${item.sold}">
                  ${item.sold ? 'Sold' : timeInfo.text}
                </span>
              </div>
            </div>

            <div class="meta-list">
              <div class="meta-item">Category<strong>${escapeHtml(item.category)}</strong></div>
              <div class="meta-item">Condition<strong>${escapeHtml(item.condition)}</strong></div>
              <div class="meta-item">Seller<strong>${escapeHtml(item.seller)}</strong></div>
              <div class="meta-item">Base Price<strong>${formatINR(item.basePrice)}</strong></div>
            </div>

            <p style="font-size:0.9rem;color:var(--text-muted);">${escapeHtml(item.description)}</p>
          </div>

          <div>
            <div class="bid-box">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
                <div>
                  <span class="price-label">Current Highest Bid</span>
                  <div style="font-size:1.65rem;font-weight:800;color:var(--primary);">${formatINR(item.currentBid)}</div>
                </div>
                <div style="text-align:right;">
                  <span class="price-label">Buy Now Price</span>
                  <div style="font-size:1.1rem;font-weight:700;color:var(--accent-gold);">${formatINR(item.buyNowPrice)}</div>
                </div>
              </div>

              ${isClosed ? `
                <div style="padding:12px;background:var(--danger-bg);color:var(--danger);border-radius:8px;font-weight:600;text-align:center;">
                  ${item.sold ? 'This item has been sold.' : 'This auction has ended.'}
                </div>
              ` : `
                <form onsubmit="handlePlaceBid(event, '${item.id}')" novalidate>
                  <label class="form-label" for="bidAmountInput">Your Bid (Min: ${formatINR(minNextBid)})</label>
                  <div style="display:flex;gap:8px;">
                    <input type="number" id="bidAmountInput" class="form-control" value="${minNextBid}" min="${minNextBid}" step="100" />
                    <button type="submit" class="btn btn-primary">Place Bid</button>
                  </div>
                  <span class="error-msg" id="errBidAmount"></span>
                </form>

                <button class="btn btn-gold btn-full" style="margin-top:6px;" onclick="handleBuyNow('${item.id}')">
                  ⚡ Buy Now for ${formatINR(item.buyNowPrice)}
                </button>
              `}
            </div>

            <h4 style="font-size:0.95rem;font-weight:700;margin-top:16px;">Bid History (${item.bids.length})</h4>
            <div class="bid-history-list">
              ${item.bids.length === 0
            ? `<div class="history-row" style="color:var(--text-muted);">No bids yet. Be the first to bid!</div>`
            : item.bids.map((b, idx) => `
                  <div class="history-row">
                    <div>
                      <strong>${escapeHtml(b.bidderName)}</strong> ${idx === 0 ? '<span class="status-pill status-leading">Highest</span>' : ''}
                      <div style="font-size:0.75rem;color:var(--text-muted);">${new Date(b.time).toLocaleString('en-IN')}</div>
                    </div>
                    <strong style="color:var(--primary);">${formatINR(b.amount)}</strong>
                  </div>
                `).join('')
        }
            </div>
          </div>
        </div>
      `;

    const reviewsTabHtml = `
        <div style="display:flex;align-items:center;justify-content:space-between;background:#f8fafc;border:1px solid var(--border);padding:16px;border-radius:12px;margin-bottom:18px;">
          <div>
            <div style="font-size:1.8rem;font-weight:800;color:var(--accent-gold);">★ ${rating.count > 0 ? rating.avg : '0.0'} <span style="font-size:0.95rem;color:var(--text-muted);font-weight:500;">/ 5.0</span></div>
            <div style="font-size:0.86rem;color:var(--text-muted);">Based on ${rating.count} verified review${rating.count === 1 ? '' : 's'}</div>
          </div>
          <div style="font-size:0.85rem;color:var(--text-muted);">Seller: <strong>${escapeHtml(item.seller)}</strong></div>
        </div>

        <form onsubmit="handleAddReview(event, '${item.id}')" style="margin-bottom:20px;background:#ffffff;border:1px solid var(--border);padding:16px;border-radius:12px;" novalidate>
          <h4 style="font-size:0.96rem;margin-bottom:10px;">Write a Review</h4>
          <div class="form-group">
            <label class="form-label">Select Rating (1–5 Stars)</label>
            <div class="star-picker" id="starPicker">
              ${[1, 2, 3, 4, 5].map(n => `<span class="${n <= selectedReviewRating ? 'active' : ''}" onclick="setReviewRating(${n})">★</span>`).join('')}
            </div>
            <span class="error-msg" id="errReviewRating"></span>
          </div>
          <div class="form-group">
            <label class="form-label" for="reviewComment">Your Review</label>
            <textarea id="reviewComment" class="form-control" rows="2" placeholder="Share your experience with this item or seller..."></textarea>
            <span class="error-msg" id="errReviewComment"></span>
          </div>
          <button type="submit" class="btn btn-primary btn-sm">Submit Review</button>
        </form>

        <h4 style="font-size:0.95rem;margin-bottom:8px;">Customer Reviews (${item.reviews.length})</h4>
        <div class="reviews-list">
          ${item.reviews.length === 0
            ? `<div class="review-card" style="color:var(--text-muted);">No reviews yet. Be the first to rate this listing!</div>`
            : item.reviews.map(r => `
              <div class="review-card">
                <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
                  <strong>${escapeHtml(r.userName)}</strong>
                  <span style="color:#d97706;font-weight:700;">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
                </div>
                <p style="color:var(--text-main);margin-bottom:4px;">${escapeHtml(r.comment)}</p>
                <span style="font-size:0.74rem;color:var(--text-muted);">${escapeHtml(r.date)}</span>
              </div>
            `).join('')
        }
        </div>
      `;

    document.getElementById('itemDetailBody').innerHTML = `
        <div class="tabs">
          <button class="tab-btn ${activeDetailTab === 'bidding' ? 'active' : ''}" onclick="switchDetailTab('bidding')">Details &amp; Live Bidding</button>
          <button class="tab-btn ${activeDetailTab === 'reviews' ? 'active' : ''}" onclick="switchDetailTab('reviews')">Reviews &amp; Ratings (${item.reviews.length})</button>
        </div>
        ${activeDetailTab === 'bidding' ? biddingTabHtml : reviewsTabHtml}
      `;
}

function handlePlaceBid(e, itemId) {
    e.preventDefault();
    const errEl = document.getElementById('errBidAmount');
    errEl.textContent = '';

    if (!currentUser) {
        errEl.textContent = 'Please login first to place a bid.';
        showToast('Login required to place bids.', 'info');
        openAuthModal('login');
        return;
    }

    const item = items.find(i => i.id === itemId);
    if (!item || item.sold || item.endTime <= Date.now()) {
        errEl.textContent = 'This auction is no longer accepting bids.';
        return;
    }

    const bidVal = Number(document.getElementById('bidAmountInput').value);
    const minRequired = item.currentBid + MIN_BID_INCREMENT;

    if (!bidVal || isNaN(bidVal) || bidVal < minRequired) {
        errEl.textContent = `Bid must be at least ${formatINR(minRequired)} (minimum increment ₹${MIN_BID_INCREMENT}).`;
        return;
    }

    item.currentBid = bidVal;
    item.bids.unshift({
        bidderName: currentUser.name,
        bidderEmail: currentUser.email,
        amount: bidVal,
        time: Date.now()
    });

    saveState();
    renderAll();
    renderItemDetailModal();
    showToast(`Bid of ${formatINR(bidVal)} placed successfully!`, 'success');
}

function handleBuyNow(itemId) {
    if (!currentUser) {
        showToast('Please login to use Buy Now.', 'info');
        openAuthModal('login');
        return;
    }

    const item = items.find(i => i.id === itemId);
    if (!item || item.sold) {
        showToast('This item is no longer available.', 'error');
        return;
    }

    const alreadyInCart = cart.some(c => c.itemId === itemId && c.userEmail === currentUser.email);
    if (!alreadyInCart) {
        cart.push({
            itemId: item.id,
            userEmail: currentUser.email,
            title: item.title,
            category: item.category,
            price: item.buyNowPrice
        });
        saveState();
        updateNavbarAuth();
    }

    closeModal('itemDetailModal');
    openDrawer('cart');
    showToast(`"${item.title}" added to your Cart for checkout!`, 'success');
}

function setReviewRating(stars) {
    selectedReviewRating = stars;
    const spans = document.querySelectorAll('#starPicker span');
    spans.forEach((sp, idx) => sp.classList.toggle('active', idx < stars));
}

function handleAddReview(e, itemId) {
    e.preventDefault();
    const errRating = document.getElementById('errReviewRating');
    const errComment = document.getElementById('errReviewComment');
    errRating.textContent = '';
    errComment.textContent = '';

    if (!currentUser) {
        errRating.textContent = 'Please login to submit a review.';
        openAuthModal('login');
        return;
    }

    const comment = document.getElementById('reviewComment').value.trim();
    let valid = true;

    if (selectedReviewRating < 1 || selectedReviewRating > 5) {
        errRating.textContent = 'Please select a star rating (1 to 5).';
        valid = false;
    }
    if (comment.length < 5) {
        errComment.textContent = 'Review comment must be at least 5 characters.';
        valid = false;
    }
    if (!valid) return;

    const item = items.find(i => i.id === itemId);
    if (!item) return;

    item.reviews.unshift({
        userName: currentUser.name,
        rating: selectedReviewRating,
        comment,
        date: new Date().toISOString().split('T')[0]
    });

    selectedReviewRating = 0;
    saveState();
    renderCatalogue();
    renderItemDetailModal();
    showToast('Thank you! Your review has been published.', 'success');
}

/* 9. WATCHLIST, CART, MY BIDS & ORDERS DRAWER*/
function toggleWatchlist(itemId) {
    const idx = watchlist.indexOf(itemId);
    if (idx > -1) {
        watchlist.splice(idx, 1);
        showToast('Removed from Watchlist.', 'info');
    } else {
        watchlist.push(itemId);
        showToast('Added to Watchlist!', 'success');
    }
    saveState();
    renderCatalogue();
    if (document.getElementById('activityDrawer').classList.contains('open')) {
        renderDrawerContent();
    }
}

function getUserCart() {
    if (!currentUser) return [];
    return cart.filter(c => c.userEmail === currentUser.email);
}

function removeFromCart(itemId) {
    if (!currentUser) return;
    cart = cart.filter(c => !(c.itemId === itemId && c.userEmail === currentUser.email));
    saveState();
    updateNavbarAuth();
    renderDrawerContent();
    showToast('Item removed from Cart.', 'info');
}

function openDrawer(tab = 'cart') {
    activeDrawerTab = tab;
    document.getElementById('activityDrawer').classList.add('open');
    switchDrawerTab(tab);
}

function closeDrawer() {
    document.getElementById('activityDrawer').classList.remove('open');
}

function switchDrawerTab(tab) {
    activeDrawerTab = tab;
    ['Cart', 'Watchlist', 'Bids', 'Orders'].forEach(name => {
        document.getElementById('dTab' + name).classList.toggle('active', name.toLowerCase() === tab);
    });
    renderDrawerContent();
}

function renderDrawerContent() {
    const container = document.getElementById('drawerContent');

    if (activeDrawerTab === 'cart') {
        if (!currentUser) {
            container.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:30px;">Please login to view your Cart &amp; Won Items.</p>
            <button class="btn btn-primary btn-full" style="margin-top:14px;" onclick="closeDrawer(); openAuthModal('login');">Login Now</button>`;
            return;
        }
        const userCart = getUserCart();
        if (userCart.length === 0) {
            container.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:30px;">Your cart is empty. Click <strong>Buy Now</strong> on any item to claim it immediately!</p>`;
            return;
        }
        const subtotal = userCart.reduce((s, c) => s + c.price, 0);
        container.innerHTML = `
          ${userCart.map(c => `
            <div class="drawer-item">
              <div>
                <strong style="font-size:0.9rem;display:block;">${escapeHtml(c.title)}</strong>
                <span style="font-size:0.82rem;color:var(--brand);font-weight:700;">${formatINR(c.price)}</span>
              </div>
              <button class="btn btn-outline btn-sm" onclick="removeFromCart('${c.itemId}')">Remove</button>
            </div>
          `).join('')}
          <div class="summary-box" style="margin-top:16px;">
            <div class="summary-line"><span>Items (${userCart.length})</span><strong>${formatINR(subtotal)}</strong></div>
            <div class="summary-line"><span>Platform Fee (2%)</span><strong>${formatINR(Math.round(subtotal * 0.02))}</strong></div>
            <div class="summary-line summary-total"><span>Total</span><span>${formatINR(Math.round(subtotal * 1.02))}</span></div>
          </div>
          <button class="btn btn-gold btn-full" onclick="openCheckoutModal()">Proceed to Checkout →</button>
        `;
    } else if (activeDrawerTab === 'watchlist') {
        const watchedItems = items.filter(i => watchlist.includes(i.id));
        if (watchedItems.length === 0) {
            container.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:30px;">No items in your Watchlist yet. Click the ♡ icon on any auction card.</p>`;
            return;
        }
        container.innerHTML = watchedItems.map(item => `
          <div class="drawer-item">
            <div>
              <strong style="font-size:0.9rem;display:block;">${escapeHtml(item.title)}</strong>
              <span style="font-size:0.82rem;color:var(--text-muted);">Current Bid: <strong style="color:var(--primary);">${formatINR(item.currentBid)}</strong></span>
            </div>
            <div style="display:flex;gap:6px;">
              <button class="btn btn-primary btn-sm" onclick="closeDrawer(); openItemDetail('${item.id}');">View</button>
              <button class="btn btn-outline btn-sm" onclick="toggleWatchlist('${item.id}')">✕</button>
            </div>
          </div>
        `).join('');
    } else if (activeDrawerTab === 'bids') {
        if (!currentUser) {
            container.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:30px;">Please login to track your active bids.</p>`;
            return;
        }
        const myBidItems = items.filter(i => i.bids.some(b => b.bidderEmail === currentUser.email));
        if (myBidItems.length === 0) {
            container.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:30px;">You haven't placed any bids yet.</p>`;
            return;
        }
        container.innerHTML = myBidItems.map(item => {
            const myHighest = Math.max(...item.bids.filter(b => b.bidderEmail === currentUser.email).map(b => b.amount));
            const isLeading = item.bids[0] && item.bids[0].bidderEmail === currentUser.email;
            return `
            <div class="drawer-item">
              <div>
                <strong style="font-size:0.9rem;display:block;">${escapeHtml(item.title)}</strong>
                <div style="font-size:0.8rem;color:var(--text-muted);margin:3px 0;">
                  Your Bid: <strong>${formatINR(myHighest)}</strong> | Top: <strong>${formatINR(item.currentBid)}</strong>
                </div>
                <span class="status-pill ${isLeading ? 'status-leading' : 'status-outbid'}">
                  ${isLeading ? '✓ Leading' : '⚠ Outbid'}
                </span>
              </div>
              <button class="btn btn-primary btn-sm" onclick="closeDrawer(); openItemDetail('${item.id}');">Bid</button>
            </div>
          `;
        }).join('');
    } else if (activeDrawerTab === 'orders') {
        if (!currentUser) {
            container.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:30px;">Please login to view your order history.</p>`;
            return;
        }
        const myOrders = orders.filter(o => o.userEmail === currentUser.email);
        if (myOrders.length === 0) {
            container.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:30px;">No completed orders yet.</p>`;
            return;
        }
        container.innerHTML = myOrders.map(ord => `
          <div class="summary-box" style="margin-bottom:12px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
              <strong style="color:var(--brand);">${ord.orderId}</strong>
              <span class="status-pill status-leading">Confirmed</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:8px;">${ord.date} • ${escapeHtml(ord.paymentMethod)}</div>
            ${ord.items.map(it => `<div class="summary-line"><span>${escapeHtml(it.title)}</span><span>${formatINR(it.price)}</span></div>`).join('')}
            <div class="summary-line summary-total"><span>Total Paid</span><span>${formatINR(ord.grandTotal)}</span></div>
          </div>
        `).join('');
    }
}

/* 10. CHECKOUT & ORDER CONFIRMATION WORKFLOW */
function openCheckoutModal() {
    const userCart = getUserCart();
    if (userCart.length === 0) {
        showToast('Your cart is empty.', 'error');
        return;
    }
    closeDrawer();

    const subtotal = userCart.reduce((s, c) => s + c.price, 0);
    const fee = Math.round(subtotal * 0.02);
    const grandTotal = subtotal + fee;

    document.getElementById('checkoutModalTitle').textContent = 'Secure Checkout';
    document.getElementById('checkoutModalBody').innerHTML = `
        <div class="summary-box">
          <h4 style="font-size:0.9rem;margin-bottom:10px;">Order Summary</h4>
          ${userCart.map(c => `<div class="summary-line"><span>${escapeHtml(c.title)}</span><strong>${formatINR(c.price)}</strong></div>`).join('')}
          <div class="summary-line" style="color:var(--text-muted);"><span>Platform Fee (2%)</span><span>${formatINR(fee)}</span></div>
          <div class="summary-line summary-total"><span>Grand Total</span><span>${formatINR(grandTotal)}</span></div>
        </div>

        <form id="checkoutForm" onsubmit="handleCheckoutSubmit(event)" novalidate>
          <div class="form-group">
            <label class="form-label" for="chkName">Full Name *</label>
            <input type="text" id="chkName" class="form-control" value="${escapeHtml(currentUser ? currentUser.name : '')}" />
            <span class="error-msg" id="errChkName"></span>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label" for="chkPhone">10-Digit Phone *</label>
              <input type="tel" id="chkPhone" class="form-control" placeholder="9876543210" maxlength="10" />
              <span class="error-msg" id="errChkPhone"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="chkPin">6-Digit PIN Code *</label>
              <input type="text" id="chkPin" class="form-control" placeholder="143001" maxlength="6" />
              <span class="error-msg" id="errChkPin"></span>
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="chkAddress">Shipping Address *</label>
            <textarea id="chkAddress" class="form-control" rows="2" placeholder="House No., Street, City, State"></textarea>
            <span class="error-msg" id="errChkAddress"></span>
          </div>
          <div class="form-group">
            <label class="form-label" for="chkPayment">Payment Method *</label>
            <select id="chkPayment" class="form-control">
              <option value="UPI">UPI (GPay / PhonePe / Paytm)</option>
              <option value="Credit/Debit Card">Credit / Debit Card</option>
              <option value="Net Banking">Net Banking</option>
              <option value="Cash on Delivery">Cash on Delivery</option>
            </select>
          </div>
          <button type="submit" class="btn btn-gold btn-full">Pay &amp; Confirm Order (${formatINR(grandTotal)})</button>
        </form>
      `;
    openModal('checkoutModal');
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    ['errChkName', 'errChkPhone', 'errChkPin', 'errChkAddress'].forEach(id => {
        document.getElementById(id).textContent = '';
    });

    const name = document.getElementById('chkName').value.trim();
    const phone = document.getElementById('chkPhone').value.trim();
    const pin = document.getElementById('chkPin').value.trim();
    const address = document.getElementById('chkAddress').value.trim();
    const paymentMethod = document.getElementById('chkPayment').value;
    let valid = true;

    if (name.length < 2) {
        document.getElementById('errChkName').textContent = 'Enter a valid recipient name.';
        valid = false;
    }
    if (!/^\d{10}$/.test(phone)) {
        document.getElementById('errChkPhone').textContent = 'Enter a valid 10-digit mobile number.';
        valid = false;
    }
    if (!/^\d{6}$/.test(pin)) {
        document.getElementById('errChkPin').textContent = 'Enter a valid 6-digit PIN code.';
        valid = false;
    }
    if (address.length < 10) {
        document.getElementById('errChkAddress').textContent = 'Please provide a complete address (min 10 chars).';
        valid = false;
    }
    if (!valid) return;

    const userCart = getUserCart();
    const subtotal = userCart.reduce((s, c) => s + c.price, 0);
    const fee = Math.round(subtotal * 0.02);
    const grandTotal = subtotal + fee;
    const orderId = 'OAP-' + new Date().getFullYear() + '-' + Math.floor(1000 + Math.random() * 9000);

    // Mark purchased items as sold
    userCart.forEach(c => {
        const target = items.find(i => i.id === c.itemId);
        if (target) target.sold = true;
    });

    const newOrder = {
        orderId,
        userEmail: currentUser.email,
        customerName: name,
        phone,
        address: `${address} - ${pin}`,
        paymentMethod,
        items: userCart,
        subtotal,
        fee,
        grandTotal,
        date: new Date().toLocaleString('en-IN')
    };

    orders.unshift(newOrder);
    // Clear user's cart
    cart = cart.filter(c => c.userEmail !== currentUser.email);
    saveState();
    renderAll();

    // Show Order Confirmation Receipt
    document.getElementById('checkoutModalTitle').textContent = '🎉 Order Confirmed!';
    document.getElementById('checkoutModalBody').innerHTML = `
        <div style="text-align:center;padding:10px 0 18px;">
          <div style="font-size:3rem;margin-bottom:8px;">✅</div>
          <h3 style="color:var(--success);margin-bottom:4px;">Thank You, ${escapeHtml(name)}!</h3>
          <p style="color:var(--text-muted);font-size:0.9rem;">Your auction order has been placed successfully.</p>
          <div style="display:inline-block;margin-top:10px;background:#eff6ff;color:var(--brand);padding:6px 14px;border-radius:999px;font-weight:700;">
            Order ID: ${orderId}
          </div>
        </div>
        <div class="summary-box">
          <div class="summary-line"><span>Payment Method</span><strong>${escapeHtml(paymentMethod)}</strong></div>
          <div class="summary-line"><span>Delivery Address</span><span style="text-align:right;max-width:60%;">${escapeHtml(newOrder.address)}</span></div>
          <div class="summary-line summary-total"><span>Total Paid</span><span>${formatINR(grandTotal)}</span></div>
        </div>
        <div style="display:flex;gap:10px;">
          <button class="btn btn-outline btn-full" onclick="closeModal('checkoutModal')">Continue Browsing</button>
          <button class="btn btn-primary btn-full" onclick="closeModal('checkoutModal'); openDrawer('orders');">View My Orders</button>
        </div>
      `;
    showToast(`Order ${orderId} confirmed!`, 'success');
}

/* 11. ADMIN DASHBOARD (CREATE, READ, UPDATE, DELETE) */
function renderAdminTable() {
    document.getElementById('adminItemCount').textContent = items.length;
    const tbody = document.getElementById('adminTableBody');
    tbody.innerHTML = items.map(item => {
        const ended = item.endTime <= Date.now();
        const statusLabel = item.sold
            ? '<span class="status-pill status-outbid">Sold</span>'
            : (ended ? '<span class="status-pill status-outbid">Ended</span>' : '<span class="status-pill status-leading">Active</span>');

        return `
          <tr>
            <td><strong>${escapeHtml(item.title)}</strong></td>
            <td>${escapeHtml(item.category)}</td>
            <td><strong>${formatINR(item.currentBid)}</strong></td>
            <td>${item.bids.length}</td>
            <td>${statusLabel}</td>
            <td>
              <div style="display:flex;gap:6px;">
                <button class="btn btn-outline btn-sm" onclick="startEditItem('${item.id}')">Edit</button>
                <button class="btn btn-danger btn-sm" onclick="confirmDeleteItem('${item.id}')">Delete</button>
              </div>
            </td>
          </tr>
        `;
    }).join('');
}

function clearAdminErrors() {
    ['errItemTitle', 'errItemBasePrice', 'errItemBuyNow', 'errItemDuration', 'errItemDescription']
        .forEach(id => { document.getElementById(id).textContent = ''; });
}

function handleAdminFormSubmit(e) {
    e.preventDefault();
    clearAdminErrors();

    const editId = document.getElementById('editItemId').value;
    const title = document.getElementById('itemTitle').value.trim();
    const category = document.getElementById('itemCategory').value;
    const condition = document.getElementById('itemCondition').value;
    const basePrice = Number(document.getElementById('itemBasePrice').value);
    const buyNowPrice = Number(document.getElementById('itemBuyNow').value);
    const durationHrs = Number(document.getElementById('itemDuration').value);
    const visual = document.getElementById('itemVisual').value;
    const imageUrl = document.getElementById('itemImageUrl').value.trim();
    const description = document.getElementById('itemDescription').value.trim();

    let valid = true;
    if (title.length < 3) {
        document.getElementById('errItemTitle').textContent = 'Title must be at least 3 characters.';
        valid = false;
    }
    if (!basePrice || basePrice < 100) {
        document.getElementById('errItemBasePrice').textContent = 'Base price must be at least ₹100.';
        valid = false;
    }
    if (!buyNowPrice || buyNowPrice <= basePrice) {
        document.getElementById('errItemBuyNow').textContent = 'Buy Now price must be greater than Base Price.';
        valid = false;
    }
    if (!durationHrs || durationHrs < 1) {
        document.getElementById('errItemDuration').textContent = 'Duration must be at least 1 hour.';
        valid = false;
    }
    if (description.length < 10) {
        document.getElementById('errItemDescription').textContent = 'Description must be at least 10 characters.';
        valid = false;
    }
    if (!valid) return;

    if (editId) {
        // UPDATE existing item
        const item = items.find(i => i.id === editId);
        if (item) {
            item.title = title;
            item.category = category;
            item.condition = condition;
            item.basePrice = basePrice;
            if (item.currentBid < basePrice) item.currentBid = basePrice;
            item.buyNowPrice = buyNowPrice;
            item.endTime = Date.now() + durationHrs * 3600000;
            item.visual = visual;
            item.imageUrl = imageUrl;
            item.description = description;
            showToast('Auction item updated successfully!', 'success');
        }
    } else {
        // CREATE new item
        items.unshift({
            id: 'item_' + Date.now(),
            title,
            category,
            basePrice,
            currentBid: basePrice,
            buyNowPrice,
            endTime: Date.now() + durationHrs * 3600000,
            condition,
            seller: currentUser ? currentUser.name : 'Verified Admin',
            visual,
            imageUrl,
            sold: false,
            description,
            bids: [],
            reviews: []
        });
        showToast('New auction item added to catalogue!', 'success');
    }

    saveState();
    resetAdminForm();
    renderAll();
    renderAdminTable();
}

function startEditItem(itemId) {
    const item = items.find(i => i.id === itemId);
    if (!item) return;

    document.getElementById('editItemId').value = item.id;
    document.getElementById('itemTitle').value = item.title;
    document.getElementById('itemCategory').value = item.category;
    document.getElementById('itemCondition').value = item.condition;
    document.getElementById('itemBasePrice').value = item.basePrice;
    document.getElementById('itemBuyNow').value = item.buyNowPrice;
    const remainingHrs = Math.max(1, Math.round((item.endTime - Date.now()) / 3600000));
    document.getElementById('itemDuration').value = remainingHrs;
    document.getElementById('itemVisual').value = item.visual || 'collectible';
    document.getElementById('itemImageUrl').value = item.imageUrl || '';
    document.getElementById('itemDescription').value = item.description;

    document.getElementById('adminFormTitle').textContent = '✏️ Edit Auction Item';
    document.getElementById('adminSubmitBtn').textContent = 'Update Item';
    document.getElementById('adminCancelEditBtn').classList.remove('hidden');
    clearAdminErrors();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetAdminForm() {
    document.getElementById('adminItemForm').reset();
    document.getElementById('editItemId').value = '';
    document.getElementById('adminFormTitle').textContent = '➕ Add New Auction Item';
    document.getElementById('adminSubmitBtn').textContent = 'Add Auction Item';
    document.getElementById('adminCancelEditBtn').classList.add('hidden');
    clearAdminErrors();
}

function confirmDeleteItem(itemId) {
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    openConfirmModal(`Are you sure you want to delete "${item.title}"?`, () => {
        items = items.filter(i => i.id !== itemId);
        cart = cart.filter(c => c.itemId !== itemId);
        watchlist = watchlist.filter(id => id !== itemId);
        saveState();
        renderAll();
        renderAdminTable();
        showToast('Auction item deleted.', 'info');
    });
}

/* 12. LIVE COUNTDOWN TICKER & INITIALIZATION */
function updateLiveTimers() {
    document.querySelectorAll('.live-timer').forEach(el => {
        if (el.dataset.sold === 'true') return;
        const endTime = Number(el.dataset.endtime);
        const info = formatTimeLeft(endTime);
        el.textContent = info.text;
    });
}

function renderAll() {
    updateNavbarAuth();
    renderStats();
    renderCategoryPills();
    renderCatalogue();
}

// Initialize Application on Load
window.addEventListener('DOMContentLoaded', () => {
    loadState();
    renderAll();
    setInterval(updateLiveTimers, 1000);
});
// localStorage.clear(); // Clear localStorage for testing purposes (remove in production)
