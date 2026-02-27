// Custom Cursor Logic
document.addEventListener('DOMContentLoaded', () => {
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Smooth follow for the outline
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Expand cursor outline on hoverable elements
    const hoverables = document.querySelectorAll('a, button, .card');
    hoverables.forEach(el => {
        el.addEventListener('mouseover', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(2)';
            cursorOutline.style.backgroundColor = 'rgba(43, 108, 176, 0.2)';
            cursorOutline.style.borderColor = 'transparent';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(0)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.backgroundColor = 'transparent';
            cursorOutline.style.borderColor = '';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
});

const translations = {
    en: {
        nav_home: "Home",
        nav_jewelry: "Jewelry",
        nav_cosmetics: "Cosmetics",
        nav_perfumes: "Perfumes",
        nav_watches: "Watches",
        nav_bags: "Bags",
        nav_delivery: "Delivery",
        hero_title: "Elegance Redefined",
        hero_subtitle: "Discover premium jewelry, cosmetics, perfumes, watches, and exclusive shopping bags.",
        hero_btn: "Shop Now",
        title_jewelry: "Jewelry",
        title_cosmetics: "Cosmetics",
        title_perfumes: "Perfumes",
        title_watches: "Watches",
        title_bags: "Shopping Bags",
        title_delivery: "Home Delivery",
        delivery_desc: "Get your favorite products delivered right to your doorstep with our fast, safe, and reliable delivery service.",
        footer_title: "NBH Traders",
        footer_text: "Premium products for your lifestyle.",
        footer_links_title: "Quick Links",
        footer_contact_title: "Contact Us",
        footer_address: "123 Market Street, City",
        footer_phone: "+1 234 567 890",
        footer_email: "info@nbhtraders.com",
        footer_rights: "All rights reserved."
    },
    ur: {
        nav_home: "ہوم",
        nav_jewelry: "جیولری",
        nav_cosmetics: "کاسمیٹکس",
        nav_perfumes: "پرفیوم",
        nav_watches: "گھڑیاں",
        nav_bags: "شاپنگ بیگز",
        nav_delivery: "ہوم ڈیلوری",
        hero_title: "جدت اور نزاکت",
        hero_subtitle: "شاندار جیولری، کاسمیٹکس، پرفیوم، گھڑیاں اور دیدہ زیب شاپنگ بیگز دریافت کریں۔",
        hero_btn: "ابھی خریدیے",
        title_jewelry: "جیولری",
        title_cosmetics: "کاسمیٹکس",
        title_perfumes: "پرفیوم",
        title_watches: "گھڑیاں",
        title_bags: "شاپنگ بیگز",
        title_delivery: "ہوم ڈیلوری",
        delivery_desc: "ہماری تیز، محفوظ اور قابل اعتماد ڈیلوری سروس کے ساتھ اپنی پسندیدہ مصنوعات اپنے دروازے پر حاصل کریں۔",
        footer_title: "این بی ایچ ٹریڈرز",
        footer_text: "آپ کے لائف اسٹائل کے لیے بہترین مصنوعات۔",
        footer_links_title: "اہم لنکس",
        footer_contact_title: "رابطہ کریں",
        footer_address: "123 مارکیٹ اسٹریٹ، شہر",
        footer_phone: "+1 234 567 890",
        footer_email: "info@nbhtraders.com",
        footer_rights: "جملہ حقوق محفوظ ہیں۔"
    }
};

let currentLang = 'en';

document.getElementById('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ur' : 'en';

    // Update HTML attributes
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'en' ? 'ltr' : 'rtl';

    // Update button text
    document.getElementById('lang-toggle').textContent = currentLang === 'en' ? 'اردو' : 'English';
    document.getElementById('lang-toggle').style.fontFamily = currentLang === 'en' ? 'var(--font-ur)' : 'var(--font-en)';

    // Update translations in DOM
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    // Re-render products to update language
    renderAllProducts();
});

// Mock Data
const products = {
    jewelry: [
        { id: 1, name: { en: "Diamond Ring", ur: "ہیرے کی انگوٹھی" }, price: "$1,200", img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&auto=format&fit=crop" },
        { id: 2, name: { en: "Gold Necklace", ur: "سونے کا ہار" }, price: "$850", img: "https://images.unsplash.com/photo-1599643478524-fb66f72487e4?w=500&auto=format&fit=crop" },
        { id: 3, name: { en: "Pearl Earrings", ur: "موتی کی بالیاں" }, price: "$400", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&auto=format&fit=crop" },
        { id: 4, name: { en: "Sapphire Bracelet", ur: "نیلم کا بریسلیٹ" }, price: "$950", img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=500&auto=format&fit=crop" }
    ],
    cosmetics: [
        { id: 5, name: { en: "Matte Lipstick", ur: "میٹ لپ اسٹک" }, price: "$35", img: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&auto=format&fit=crop" },
        { id: 6, name: { en: "Foundation", ur: "فاؤنڈیشن" }, price: "$50", img: "https://images.unsplash.com/photo-1599305090598-fe179d501227?w=500&auto=format&fit=crop" },
        { id: 7, name: { en: "Eyeshadow Palette", ur: "آئی شیڈو پیلیٹ" }, price: "$65", img: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?w=500&auto=format&fit=crop" },
        { id: 8, name: { en: "Mascara", ur: "مسکارا" }, price: "$28", img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&auto=format&fit=crop" }
    ],
    perfumes: [
        { id: 9, name: { en: "Oud Wood", ur: "عود کی لکڑی" }, price: "$180", img: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=500&auto=format&fit=crop" },
        { id: 10, name: { en: "Floral Essence", ur: "پھولوں کا عطر" }, price: "$120", img: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=500&auto=format&fit=crop" },
        { id: 11, name: { en: "Musk Supreme", ur: "مسک سپریم" }, price: "$200", img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=500&auto=format&fit=crop" },
        { id: 12, name: { en: "Citrus Bloom", ur: "سٹرس بلوم" }, price: "$140", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&auto=format&fit=crop" }
    ],
    watches: [
        { id: 13, name: { en: "Classic Chronograph", ur: "کلاسک کرونوگراف" }, price: "$550", img: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=500&auto=format&fit=crop" },
        { id: 14, name: { en: "Luxury Gold Watch", ur: "لکژری گولڈ واچ" }, price: "$1,200", img: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=500&auto=format&fit=crop" },
        { id: 15, name: { en: "Minimalist Leather", ur: "سادہ لیدر واچ" }, price: "$300", img: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=500&auto=format&fit=crop" },
        { id: 16, name: { en: "Diver's Watch", ur: "ڈائیورز واچ" }, price: "$850", img: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=500&auto=format&fit=crop" }
    ],
    bags: [
        { id: 17, name: { en: "Brown Paper Bag", ur: "براؤن پیپر بیگ" }, price: "$2", img: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500&auto=format&fit=crop" },
        { id: 18, name: { en: "Eco-friendly Tote", ur: "ایکو فرینڈلی ٹوٹ بیگ" }, price: "$5", img: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=500&auto=format&fit=crop" },
        { id: 19, name: { en: "White Shopping Bag", ur: "سفید شاپنگ بیگ" }, price: "$3", img: "https://images.unsplash.com/photo-1605908226922-4467c6ebc93b?w=500&auto=format&fit=crop" },
        { id: 20, name: { en: "Gift Bag", ur: "گفٹ بیگ" }, price: "$8", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&auto=format&fit=crop" }
    ]
};

function renderProducts(categoryId, dataArray, animClass = 'anim-up') {
    const container = document.getElementById(`grid-${categoryId}`);
    if (!container) return;

    container.innerHTML = '';

    dataArray.forEach((product, index) => {
        const title = product.name[currentLang];
        const card = document.createElement('div');
        card.className = `card animate-on-scroll ${animClass}`; // Added specific animation classes
        card.style.transitionDelay = `${index * 100}ms`; // Stagger effect
        card.innerHTML = `
            <div class="card-img">
                <img src="${product.img}" alt="${title}" onerror="this.onerror=null; this.src='https://placehold.co/500x500/E2E8F0/1A202C?text=${encodeURIComponent(product.name.en)}';">
            </div>
            <div class="card-body">
                <h3 class="card-title">${title}</h3>
                <p class="card-price">${product.price}</p>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderAllProducts() {
    renderProducts('jewelry', products.jewelry, 'anim-up');
    renderProducts('cosmetics', products.cosmetics, 'anim-left');
    renderProducts('perfumes', products.perfumes, 'anim-right');
    renderProducts('watches', products.watches, 'anim-zoom');
    renderProducts('bags', products.bags, 'anim-flip');
}

// Initialize scroll observer
function initScrollObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show-scroll');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll, .section-title, .delivery-content').forEach(el => observer.observe(el));
}

// Initial render
document.addEventListener('DOMContentLoaded', () => {
    renderAllProducts();
    setTimeout(initScrollObserver, 100); // Wait for DOM injection
});
