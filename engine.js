/* --- ZAHRA LUXURY® MASTER ENGINE (UPDATED 2026) --- */

// 1. EXTENDED INVENTORY DATABASE
const items = [
    { id: 101, name: "Midnight Velvet Kaftan", price: 28500, cat: "new", imgs: ["https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=800", "https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=800"] },
    { id: 102, name: "Ivory Silk Ensemble", price: 32000, cat: "new", imgs: ["https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800", "https://images.unsplash.com/photo-1560778517-5674d8259f9c?w=800"] },
    { id: 103, name: "Emerald Festive Wrap", price: 15500, cat: "sale", imgs: ["https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800", "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800"] },
    { id: 104, name: "Gold Dust Chiffon", price: 21000, cat: "new", imgs: ["https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800", "https://images.unsplash.com/photo-1539008835657-9e8e9680fe0a?w=800"] },
    { id: 105, name: "Noir Luxe Jora", price: 45000, cat: "sale", imgs: ["https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800", "https://images.unsplash.com/photo-1494578379344-d6c710382a3d?w=800"] },
    { id: 106, name: "Rosewood Organza", price: 24500, cat: "new", imgs: ["https://images.unsplash.com/photo-1604467794349-0b74285de7e7?w=800", "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800"] },
    { id: 107, name: "Pearl White Pret", price: 12500, cat: "new", imgs: ["https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800", "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800"] },
    { id: 108, name: "Sapphire Silk Suit", price: 19500, cat: "sale", imgs: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800", "https://images.unsplash.com/photo-1590736704728-f4730bb30770?w=800"] }
];

// DATA PERSISTENCE: Reload par data yahan se recover hoga
let bag = JSON.parse(localStorage.getItem('zahra_cart_2026')) || [];
let currentViewing = null;

// UI Helper: Cart counter update karna
function updateUIElements() {
    const counter = document.getElementById('bag-count');
    if(counter) counter.innerText = bag.length;
}

// 2. RENDER STORE ITEMS
function buildStore() {
    const newUI = document.getElementById('new-arrivals-ui');
    const bestUI = document.getElementById('best-sales-ui');
    if(!newUI || !bestUI) return;

    // Reset containers to prevent duplicate items
    newUI.innerHTML = "";
    bestUI.innerHTML = "";

    items.forEach(item => {
        const html = `
            <div class="product-item" onclick="showProduct(${item.id})">
                <div class="product-img-box"><img src="${item.imgs[0]}" alt="${item.name}" loading="lazy"></div>
                <div class="product-info">
                    <span>${item.cat.toUpperCase()}</span>
                    <h3>${item.name}</h3>
                    <p class="product-price">PKR ${item.price.toLocaleString()}</p>
                </div>
            </div>
        `;
        if(item.cat === "new") newUI.innerHTML += html;
        else bestUI.innerHTML += html;
    });
    updateUIElements();
}

// 3. PRODUCT MODAL LOGIC
window.showProduct = (id) => {
    currentViewing = items.find(i => i.id === id);
    document.getElementById('title-ui').innerText = currentViewing.name;
    document.getElementById('price-ui').innerText = "PKR " + currentViewing.price.toLocaleString();
    
    const gallery = document.getElementById('gallery-ui');
    gallery.innerHTML = currentViewing.imgs.map(src => `<img src="${src}" alt="product view">`).join('');
    
    document.getElementById('product-modal').style.display = 'block';
    document.body.style.overflow = 'hidden'; // Scroll lock
};

// 4. CART CORE LOGIC (With LocalStorage)
window.addToBag = () => {
    bag.push(currentViewing);
    // SAVE TO LOCAL STORAGE: Yeh browser memory mein data save karta hai
    localStorage.setItem('zahra_cart_2026', JSON.stringify(bag));
    updateUIElements();
    alert("✓ " + currentViewing.name + " has been added to your bag.");
    closeModals();
};

window.openBag = () => {
    if(bag.length === 0) return alert("Your Shopping Bag is empty.");
    
    const list = document.getElementById('bag-items-ui');
    let total = bag.reduce((sum, item) => sum + item.price, 0);
    
    list.innerHTML = bag.map((item, index) => `
        <div style="display:flex; justify-content:space-between; margin-bottom:20px; align-items:center; border-bottom:1px solid #f0f0f0; padding-bottom:10px;">
            <div style="display:flex; align-items:center; gap:15px;">
                <img src="${item.imgs[0]}" style="width:50px; height:60px; object-fit:cover;">
                <div>
                    <p style="font-weight:700; font-size:14px;">${item.name}</p>
                    <p style="font-size:13px; color:var(--gold);">PKR ${item.price.toLocaleString()}</p>
                </div>
            </div>
            <button onclick="removeItem(${index})" style="background:none; border:none; color:#ff4d4d; cursor:pointer; font-weight:bold;">REMOVE</button>
        </div>
    `).join('');
    
    list.innerHTML += `
        <div style="margin-top:30px; border-top:2px solid #000; padding-top:20px;">
            <div style="display:flex; justify-content:space-between; font-family:'Cinzel'; font-size:22px;">
                <span>GRAND TOTAL</span>
                <span>PKR ${total.toLocaleString()}</span>
            </div>
        </div>
    `;
    
    document.getElementById('checkout-modal').style.display = 'block';
    document.body.style.overflow = 'hidden';
};

window.removeItem = (index) => {
    bag.splice(index, 1);
    // UPDATE STORAGE AFTER REMOVAL
    localStorage.setItem('zahra_cart_2026', JSON.stringify(bag));
    updateUIElements();
    openBag(); // Refresh the list view
};

window.closeModals = () => {
    document.querySelectorAll('.lux-modal').forEach(m => m.style.display = 'none');
    document.body.style.overflow = 'auto';
};

// 5. ORDER SUBMISSION (Email Handler)
const form = document.getElementById('checkoutForm');
if(form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const info = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            email: document.getElementById('email').value,
            items: bag.map(b => b.name).join(', '),
            total: bag.reduce((s, i) => s + i.price, 0)
        };

        const mailBody = `NEW ORDER RECEIVED%0D%0A----------------%0D%0AItems: ${info.items}%0D%0ATotal Bill: PKR ${info.total.toLocaleString()}%0D%0A----------------%0D%0ACUSTOMER DETAILS%0D%0AName: ${info.name}%0D%0APhone: ${info.phone}%0D%0AAddress: ${info.address}%0D%0AEmail: ${info.email}`;
        
        // Open default mail client
        window.location.href = `mailto:sales@zahraluxe.com?subject=New Order: ${info.name}&body=${mailBody}`;
        
        // Clean up
        bag = [];
        localStorage.removeItem('zahra_cart_2026');
        updateUIElements();
        alert("Thank you! Your order draft has been prepared.");
        closeModals();
    });
}

// 6. HERO SLIDER LOGIC
let slidePtr = 0;
const slides = document.querySelectorAll('.slide-master');
if(slides.length > 0) {
    setInterval(() => {
        slides[slidePtr].classList.remove('active');
        slidePtr = (slidePtr + 1) % slides.length;
        slides[slidePtr].classList.add('active');
    }, 6000);
}

// Initialize on Load
window.onload = buildStore;