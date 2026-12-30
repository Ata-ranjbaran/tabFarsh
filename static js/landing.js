// ============================================
// TIMER
// ============================================
let totalSeconds = 7200;

function updateTimer() {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const timerElement = document.getElementById('timerDisplay');
    if (timerElement) {
        timerElement.textContent =
            `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    if (totalSeconds > 0) {
        totalSeconds--;
    } else {
        clearInterval(timerInterval);
        if (timerElement) timerElement.textContent = '۰۰:۰۰:۰۰';
    }
}

const timerInterval = setInterval(updateTimer, 1000);
updateTimer();

// ============================================
// SCROLL TO TOP
// ============================================
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// MODAL HELPERS
// ============================================
function openModal(id) {
    const modal = new bootstrap.Modal(document.getElementById(id));
    modal.show();
}

// ============================================
// SEARCH FUNCTION
// ============================================
function performSearch() {
    const query = document.getElementById('searchInput')?.value.trim();
    const resultsDiv = document.getElementById('searchResults');
    
    if (!query || !resultsDiv) {
        if (resultsDiv) resultsDiv.innerHTML = '<p class="text-muted text-center">لطفاً عبارت مورد نظر را وارد کنید.</p>';
        return;
    }
    
    const products = [
        { name: 'فرش دستباف سنتی', price: '۸,۵۰۰,۰۰۰' },
        { name: 'فرش ابریشم لوکس', price: '۱۲,۲۰۰,۰۰۰' },
        { name: 'فرش نفیس سلطنتی', price: '۱۷,۱۰۰,۰۰۰' },
        { name: 'تابلو شنی', price: '۷۸۰,۰۰۰' },
        { name: 'تابلو سیمرغ', price: '۷۲۰,۰۰۰' },
        { name: 'تابلو طرح گل', price: '۵۰۰,۰۰۰' }
    ];
    
    const results = products.filter(p => 
        p.name.includes(query) || 
        p.price.includes(query.replace(/[^0-9]/g, ''))
    );
    
    if (results.length > 0) {
        resultsDiv.innerHTML = `
            <div class="list-group">
                ${results.map(p => `
                    <a href="#" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
                        <span>${p.name}</span>
                        <span class="badge bg-danger">${p.price} تومان</span>
                    </a>
                `).join('')}
            </div>
        `;
    } else {
        resultsDiv.innerHTML = '<p class="text-muted text-center">هیچ محصولی یافت نشد.</p>';
    }
}

function setSearch(text) {
    const input = document.getElementById('searchInput');
    if (input) {
        input.value = text;
        performSearch();
    }
}

// ============================================
// CHAT FUNCTIONS
// ============================================
function sendChatMessage() {
    const input = document.getElementById('chatInput');
    if (!input) return;
    
    const message = input.value.trim();
    if (!message) return;
    
    const messagesDiv = document.getElementById('chatMessages');
    if (!messagesDiv) return;
    
    const now = new Date();
    const time = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');
    
    messagesDiv.innerHTML += `
        <div class="d-flex mb-3 justify-content-end">
            <div class="bg-danger text-white p-3 rounded-3 shadow-sm" style="max-width: 75%; border-left: 3px solid #7a2020;">
                <div class="d-flex align-items-center gap-2 mb-1 justify-content-end">
                    <small class="text-white-50">${time}</small>
                    <span class="badge bg-light text-dark">شما</span>
                </div>
                <p class="mb-0">${message}</p>
            </div>
        </div>
    `;
    
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    input.value = '';
    
    setTimeout(() => {
        const now2 = new Date();
        const time2 = now2.getHours().toString().padStart(2, '0') + ':' + now2.getMinutes().toString().padStart(2, '0');
        
        let reply = 'ممنون از پیام شما. کارشناسان ما به زودی پاسخ خواهند داد.';
        
        if (message.includes('قیمت')) {
            reply = 'قیمت محصولات از ۵۰۰,۰۰۰ تومان شروع می‌شود. برای مشاهده قیمت دقیق به صفحه محصول مراجعه کنید.';
        } else if (message.includes('ارسال')) {
            reply = 'ارسال سفارشات به سراسر کشور رایگان است (بالای ۱۵ میلیون تومان). زمان تحویل ۳-۵ روز کاری.';
        } else if (message.includes('تخفیف')) {
            reply = 'تخفیف‌های ویژه تا ۵۰٪ در بخش پیشنهادهای شگفت‌انگیز موجود است.';
        } else if (message.includes('محصولات')) {
            reply = 'ما انواع فرش دستباف، ابریشمی، سلطنتی و تابلوفرش‌های مدرن و کلاسیک را داریم.';
        } else if (message.includes('سلام') || message.includes('درود')) {
            reply = 'سلام! وقت بخیر. چطور می‌توانم به شما کمک کنم؟';
        }
        
        messagesDiv.innerHTML += `
            <div class="d-flex mb-3">
                <div class="bg-white p-3 rounded-3 shadow-sm" style="max-width: 75%; border-right: 3px solid var(--primary-red);">
                    <div class="d-flex align-items-center gap-2 mb-1">
                        <span class="badge bg-danger">پشتیبان</span>
                        <small class="text-muted">${time2}</small>
                    </div>
                    <p class="mb-0">${reply}</p>
                </div>
            </div>
        `;
        
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }, 800);
}

function quickReply(text) {
    const input = document.getElementById('chatInput');
    if (input) {
        input.value = text;
        sendChatMessage();
    }
}

function openChat() {
    openModal('chatModal');
}

// ============================================
// DEALS SECTION - افکت موس روی کارت‌ها
// ============================================
document.querySelectorAll('.deals-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', x + '%');
        card.style.setProperty('--mouse-y', y + '%');
    });
});

// ============================================
// TESTIMONIALS - افکت موس روی کارت‌ها
// ============================================
document.querySelectorAll('.testimonial-card-inner').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mouse-x', x + '%');
        card.style.setProperty('--mouse-y', y + '%');
    });
});

// ============================================
// TESTIMONIALS - اسکرول انیمیشن
// ============================================
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.testimonial-card-modern').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    observer.observe(card);
});

// ============================================
// BLOG ULTIMATE - اسکرول انیمیشن
// ============================================
const blogUltimateObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px'
});

document.querySelectorAll('.blog-card-ultimate').forEach(card => {
    card.classList.remove('visible');
    blogUltimateObserver.observe(card);
});

// ============================================
// BLOG ULTIMATE - افکت موس روی تصاویر
// ============================================
document.querySelectorAll('.blog-card-ultimate-image').forEach(image => {
    image.addEventListener('mousemove', (e) => {
        const rect = image.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        const shine = image.querySelector('.blog-image-shine');
        if (shine) {
            shine.style.setProperty('--mouse-x', x + '%');
            shine.style.setProperty('--mouse-y', y + '%');
        }
    });
});

// ============================================
// BLOG ULTIMATE - افکت ورود با تاخیر
// ============================================
document.querySelectorAll('.blog-card-ultimate').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px) scale(0.95)';
    card.style.transition = 'all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    
    const delay = card.getAttribute('data-delay') || index * 150;
    setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
    }, delay);
});

// ============================================
// PRODUCT SLIDER (قدیمی - حذف شده)
// ============================================
// کد اسلایدر قدیمی که با اسلایدر جدید تداخل دارد - کامنت شده
/*
(function() {
    const track = document.getElementById('sliderTrack');
    // ... کد قدیمی ...
})();
*/

// ============================================
// PREMIUM SLIDER - نسخه نهایی بدون باگ
// ============================================


// ===== تعریف متغیرها در بالا =====
let currentIndex = 0;
let totalItems = 0;
let visibleItems = 3;
let autoPlayTimer = null;
let isTransitioning = false; // ← تعریف در بالا
const sliderTrack = document.getElementById('premiumSlider');



