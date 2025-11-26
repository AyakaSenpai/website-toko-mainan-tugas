// --- 1. DATA PRODUK ---
const products = [
    // --- KAMEN RIDER ---
    { id: 1, name: "Kamen Rider Decade", category: "Kamen rider", price: 700000, image: "https://www.hobbyfanclub.com/web/board/2020/4zrpq30adtuxoir4pzch26520202133072210.jpg" },
    { id: 2, name: "DX Kamen Rider Geats", category: "Kamen rider", price: 500000, image: "https://tse1.mm.bing.net/th/id/OIP.7anUD-dM78YBgkRZy_xNLwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 3, name: "DX Kamen Rider Valen Buster", category: "Kamen rider", price: 750000, image: "https://tse2.mm.bing.net/th/id/OIP.-cvxSpMe4bcSIpMu-QEEFwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 4, name: "DX Kamen Rider Gavv", category: "Kamen rider", price: 1250000, image: "https://tse1.mm.bing.net/th/id/OIP.2GvdiyqwFSuPuMYCZyxeHwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 22, name: "Kamen Rider Vram", category: "Kamen rider", price: 150000, image: "https://tse3.mm.bing.net/th/id/OIP.ezVGsDSPJQ_XM3NhDiaiZgHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 23, name: "Kamen Rider Ohma Zi-O", category: "Kamen rider", price: 150000, image: "https://i0.wp.com/artcity.my/wp-content/uploads/2023/02/Nn00Fwpl1647161104.jpg?fit=857%2C1200&ssl=1" },
    { id: 29, name: "Kamen Rider Build", category: "Kamen rider", price: 150000, image: "https://tse4.mm.bing.net/th/id/OIP.ZIQ2I3QTZOU2fKCzhflMjQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 30, name: "Kamen Rider Geats Form", category: "Kamen rider", price: 150000, image: "https://down-th.img.susercontent.com/file/th-11134207-7r98z-m02xngpsj55k84" },

    // --- GUNDAM ---
    { id: 5, name: "Gundam Luminou-RX 78-2", category: "Gundam", price: 320000, image: "https://th.bing.com/th/id/OIP.8UOEOJJHcijY6y-BsCcr_wHaJu?w=154&h=202&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
    { id: 6, name: "Gundam Exia HG 1/144", category: "Gundam", price: 550000, image: "https://en.otakustore.gr/pictures/gundam/6504_gundam-exia-hg-1144-model-kit_1_big.jpg" },
    { id: 7, name: "Gundam Barbatos Lupus", category: "Gundam", price: 85000, image: "https://bizweb.dktcdn.net/thumb/1024x1024/100/309/941/products/33453930-jpeg.jpg?v=1585664576887" },
    { id: 8, name: "Gundam Wing Zero EW MG", category: "Gundam", price: 150000, image: "https://tse1.mm.bing.net/th/id/OIP.fn-7UfS94dh9dRSUofpYsgHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3" },

    // --- HOTWELL ---
    { id: 9, name: "Hot Wheels Nissan Skyline GT-R", category: "Hotwell", price: 150000, image: "https://th.bing.com/th/id/OIP.MCdFTtfSdyXRsz61Iaub4gHaJL?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 10, name: "Hot Wheels Toyota Supra", category: "Hotwell", price: 150000, image: "https://tse3.mm.bing.net/th/id/OIP.sAzFm5PfwfTloV9KtOzcoQHaHa?w=1920&h=1920&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 11, name: "Hot Wheels Lamborghini", category: "Hotwell", price: 150000, image: "https://tse2.mm.bing.net/th/id/OIP.tWxb7LqCSTF7A3JN0gpi8QHaHa?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 12, name: "Hot Wheels Batmobile", category: "Hotwell", price: 150000, image: "https://tse2.mm.bing.net/th/id/OIP.HlBZGtIhwsCVzdGsYJR2-QHaKs?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 13, name: "Hot Wheels Ford Mustang", category: "Hotwell", price: 150000, image: "https://m.media-amazon.com/images/I/81vsShtxX2L.jpg" },

    // --- MARVEL ---
    { id: 14, name: "Iron Man Figure", category: "Marvel", price: 150000, image: "https://www.merchoid.com/media/catalog/product/cache/bfcb5e98c93238c53d4013e78676b669/a/v/avengers-iron-man-bust-figural-bank-deluxe-box-set-1.jpg" },
    { id: 15, name: "Spider-Man Action Figure", category: "Marvel", price: 150000, image: "https://i.pinimg.com/736x/0b/82/be/0b82be58c0d540c0d6596faa3a42a36d.jpg" },
    { id: 16, name: "Captain America Figure", category: "Marvel", price: 150000, image: "https://th.bing.com/th/id/OIP.PohN_AeTrFc4zmimCjED7QHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 17, name: "Hulk Figure", category: "Marvel", price: 150000, image: "https://mlpnk72yciwc.i.optimole.com/cqhiHLc.IIZS~2ef73/w:auto/h:auto/q:75/https://bleedingcool.com/wp-content/uploads/2025/04/MARVEL-LEGENDS-MAXIMUM-SERIES-HULK-Package-1.jpg" },

    // --- GODZILLA (Kategori Baru) ---
    { id: 24, name: "Godzilla 1995 Burning Ver.", category: "Godzilla", price: 150000, image: "https://tse2.mm.bing.net/th/id/OIP.L3Moi83RxhaDV2JxLqkY4gHaJR?w=600&h=751&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 25, name: "Godzilla vs Kong Set", category: "Godzilla", price: 150000, image: "https://th.bing.com/th/id/OIP.RWBMnFsV1iFaQks9EnrszwHaFj?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 26, name: "Godzilla Earth", category: "Godzilla", price: 150000, image: "https://th.bing.com/th/id/OIP.eI8ofDjh9uUjYh1WP1-FQgHaFT?w=235&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3" },
    { id: 27, name: "Mechagodzilla Figure", category: "Godzilla", price: 150000, image: "https://images.bigbadtoystore.com/images/p/full/2021/11/71a660a9-d818-416f-acb3-fc07fe765e19.jpg" },
    { id: 28, name: "Godzilla 1954 Classic", category: "Godzilla", price: 150000, image: "https://th-test-11.slatic.net/p/2c6cccefe96a6740423d19129892186a.jpg" },

    // --- ACTION FIGURE (Sisa Anime) ---
    { id: 18, name: "Naruto Uzumaki Figure", category: "Action Figure", price: 150000, image: "https://down-ph.img.susercontent.com/file/ph-11134207-7rasd-m3dj5d7xuhav4d" },
    { id: 19, name: "Luffy Gear 5 Figure", category: "Action Figure", price: 150000, image: "https://tse1.mm.bing.net/th/id/OIP.WBFSKsW2khN9lFe-86tOtAHaIO?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 20, name: "Goku Super Saiyan Figure", category: "Action Figure", price: 150000, image: "https://www.tinyminymo.com/cdn/shop/files/Goku-Super-Saiyan-Action-Figure_1200x1200.png?v=1693287221" },
    { id: 21, name: "Mikasa Ackerman Figure", category: "Action Figure", price: 150000, image: "https://tse3.mm.bing.net/th/id/OIP.tRkbh0KBMSE8HU0CDPv23gHaJ4?rs=1&pid=ImgDetMain&o=7&rm=3" },
];

// --- 2. STATE MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('WONDERTOYS_CART')) || [];

// --- 3. DOM ELEMENTS ---
const productListEl = document.getElementById('product-list');
const cartItemsEl = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-badge');
const totalPriceEl = document.getElementById('total-price');
const filterButtons = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('search-input');

// --- 4. FORMAT RUPIAH ---
const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
}

// --- 5. RENDER PRODUK ---
function renderProducts(items = products) {
    productListEl.innerHTML = ''; 

    if (items.length === 0) {
        productListEl.innerHTML = `<div class="empty-cart-msg" style="grid-column: 1/-1; text-align: center; padding: 2rem;">Produk tidak ditemukan :(</div>`;
        return;
    }

    productListEl.innerHTML = items.map(product => `
        <div class="product-card animate-in">
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <div class="card-body">
                <span class="product-cat">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <span class="product-price">${formatRupiah(product.price)}</span>
                <button class="btn-add" onclick="addToCart(${product.id})">
                    + Keranjang
                </button>
            </div>
        </div>
    `).join('');
}

// --- 6. LOGIKA FILTER KATEGORI ---
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-filter');
        
        if (category === 'all') {
            renderProducts(products);
        } else {
            const filtered = products.filter(p => p.category === category);
            renderProducts(filtered);
        }
    });
});

// --- 6.5 LOGIKA SEARCH / PENCARIAN ---
if(searchInput) {
    searchInput.addEventListener('input', (e) => {
        const keyword = e.target.value.toLowerCase();
        const filtered = products.filter(product => 
            product.name.toLowerCase().includes(keyword) || 
            product.category.toLowerCase().includes(keyword)
        );
        renderProducts(filtered);
        
        // Reset filter button ke 'Semua' jika sedang mencari
        filterButtons.forEach(b => b.classList.remove('active'));
        document.querySelector('[data-filter="all"]').classList.add('active');
    });
}

// --- 7. LOGIKA KERANJANG (DENGAN FITUR HAPUS YANG AMAN) ---
function saveCart() {
    localStorage.setItem('WONDERTOYS_CART', JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.innerText = totalItems;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = `<div class="empty-cart-msg">Keranjang masih kosong nih!</div>`;
        totalPriceEl.innerText = formatRupiah(0);
        return;
    }

    cartItemsEl.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="item-details">
                <div class="item-name">${item.name}</div>
                <div class="item-price">${formatRupiah(item.price)}</div>
                <div class="item-controls">
                    <div class="qty-control">
                        <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                        <span class="qty-val">${item.qty}</span>
                        <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                    </div>
                    <button class="btn-remove" onclick="removeItem(${item.id})">Hapus</button>
                </div>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    totalPriceEl.innerText = formatRupiah(total);
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.qty++;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart();
    showToast(`Berhasil menambahkan ${product.name}`);
    document.body.classList.add('cart-open'); 
}

function changeQty(id, change) {
    const idNumber = Number(id); // AMAN: Memaksa ID jadi angka
    const item = cart.find(item => item.id === idNumber);
    if (item) {
        item.qty += change;
        if (item.qty < 1) {
             // Fitur: kalau quantity 0, tanya user mau hapus atau tidak
             if(confirm('Hapus item ini dari keranjang?')) {
                removeItem(idNumber);
                return;
             } else {
                item.qty = 1;
             }
        }
        saveCart();
    }
}

function removeItem(id) {
    const idNumber = Number(id); // AMAN: Memaksa ID jadi angka agar cocok
    if(confirm('Yakin mau hapus mainan ini?')) {
        cart = cart.filter(item => item.id !== idNumber);
        saveCart();
    }
}

// --- 8. FITUR CHECKOUT KE WHATSAPP ---
function checkout() {
    // 1. Cek apakah keranjang kosong
    if (cart.length === 0) {
        showToast("Keranjang masih kosong, pilih mainan dulu ya!");
        return;
    }

    // 2. KONFIGURASI NOMOR WA (WAJIB GANTI)
    // Ganti '628123456789' dengan nomor HP kamu sendiri
    const phoneNumber = "+6281918761451"; 

    // 3. Menyusun Format Pesan Chat
    let message = "Halo Admin AKSTRI_TOYS, saya mau pesan mainan ini:\n\n";

    // Loop semua barang di keranjang
    cart.forEach((item, index) => {
        const subtotal = item.price * item.qty;
        message += `${index + 1}. ${item.name} (${item.qty} pcs) - ${formatRupiah(subtotal)}\n`;
    });

    // Hitung Total Akhir
    const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    message += `\n*Total Bayar: ${formatRupiah(total)}*`;
    message += `\n\nApakah stoknya ready kak? Mohon infonya.`;

    // 4. Buka Link WhatsApp
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    
    // Buka di tab baru
    window.open(url, '_blank');

    // 5. Kosongkan Keranjang
    cart = [];
    saveCart();
    document.body.classList.remove('cart-open');
    showToast("Mengalihkan ke WhatsApp...");
}

// --- 9. UI INTERAKSI ---
document.getElementById('cart-btn').addEventListener('click', () => document.body.classList.add('cart-open'));
document.getElementById('close-cart').addEventListener('click', () => document.body.classList.remove('cart-open'));
document.getElementById('cart-overlay').addEventListener('click', () => document.body.classList.remove('cart-open'));

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ========== DARK MODE TOGGLE ==========
const themeBtn = document.getElementById("theme-toggle");

// Cek preferensi dari localStorage
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    // Ubah icon tombol
    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "☀️";
        localStorage.setItem("theme", "dark");
    } else {
        themeBtn.textContent = "🌙";
        localStorage.setItem("theme", "light");
    }
});


// Init
renderProducts();
renderCart();