// function openModal(id) {
//   document.getElementById(id).style.display = 'flex';
//   if (id === 'cartModal') renderCart();
// }

// function closeModal(id) {
//   document.getElementById(id).style.display = 'none';
// }

// function showTab(tabId) {
//   const forms = document.querySelectorAll('.auth-form');
//   forms.forEach(form => form.classList.add('hidden'));
//   document.getElementById(tabId).classList.remove('hidden');
// }

// function scrollToTop() {
//   window.scrollTo({ top: 0, behavior: 'smooth' });
// }

// window.onclick = function(event) {
//   document.querySelectorAll('.modal').forEach(modal => {
//     if (event.target === modal) modal.style.display = 'none';
//   });
// };

// // نمونه سبد خرید
// let cart = [
//   {
//     id: 1,
//     name: 'تابلو مدرن آبی',
//     price: 2500000,
//     qty: 1,
//     image: 'https://images.unsplash.com/photo-1595428774223-ef52524120bb?auto=format&fit=crop&w=800&q=80'
//   },
//   {
//     id: 2,
//     name: 'فرش کلاسیک اصیل',
//     price: 8900000,
//     qty: 1,
//     image: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=800&q=80'
//   }
// ];

// function renderCart() {
//   const cartItems = document.getElementById('cartItems');
//   const cartEmpty = document.getElementById('cartEmpty');
//   const cartTotal = document.getElementById('cartTotal');

//   if (!cartItems || !cartEmpty || !cartTotal) return;

//   cartItems.innerHTML = '';

//   if (cart.length === 0) {
//     cartEmpty.style.display = 'block';
//     cartTotal.textContent = '0';
//     return;
//   }

//   cartEmpty.style.display = 'none';

//   let total = 0;
//   cart.forEach(item => {
//     total += item.price * item.qty;

//     const div = document.createElement('div');
//     div.className = 'cart-item';
//     div.innerHTML = `
//       <img src="${item.image}" alt="${item.name}">
//       <div class="cart-info">
//         <h4>${item.name}</h4>
//         <p>${item.price.toLocaleString()} تومان</p>
//         <div class="qty-box">
//           <button onclick="changeQty(${item.id}, -1)">-</button>
//           <span>${item.qty}</span>
//           <button onclick="changeQty(${item.id}, 1)">+</button>
//         </div>
//       </div>
//       <button class="remove-btn" onclick="removeFromCart(${item.id})">حذف</button>
//     `;
//     cartItems.appendChild(div);
//   });

//   cartTotal.textContent = total.toLocaleString();
// }

// function changeQty(id, delta) {
//   const item = cart.find(i => i.id === id);
//   if (!item) return;
//   item.qty += delta;
//   if (item.qty <= 0) {
//     cart = cart.filter(i => i.id !== id);
//   }
//   renderCart();
// }

// function removeFromCart(id) {
//   cart = cart.filter(i => i.id !== id);
//   renderCart();

// }


// // 

// const timerElement = document.getElementById("timer");
// const endTime = new Date().getTime() + 24 * 60 * 60 * 1000; // 24 ساعت

// setInterval(() => {
//   const now = new Date().getTime();
//   const distance = endTime - now;
  
//   const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
//   const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
//   const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  
//   timerElement.innerHTML = `${hours} ساعت، ${minutes} دقیقه، ${seconds} ثانیه`;
// }, 1000);


// // انیمیشن جرقه ها

// // باز/بسته کردن submenu با کلیک در موبایل
// document.addEventListener('click', (e) => {
//   const isMobile = window.matchMedia('(max-width: 991.98px)').matches;
//   if(!isMobile) return;

//   const dropdown = e.target.closest('.dropdown');
//   if(!dropdown) return;

//   const submenu = dropdown.querySelector('.submenu');
//   if(!submenu) return;

//   // فقط روی لینک اصلی dropdown کلیک شود
//   if(e.target.tagName.toLowerCase() === 'a' && submenu.contains(e.target) === false){
//     e.preventDefault();
//     dropdown.classList.toggle('open');
//   }
// });

// function openSideMenu() {
//   const panel = document.getElementById('sidePanel');
//   const overlay = document.getElementById('sideOverlay');
//   if (!panel || !overlay) {
//     console.error('sidePanel یا sideOverlay پیدا نشد');
//     return;
//   }
//   panel.classList.add('side-panel-open');
//   overlay.classList.add('side-overlay-open');
//   document.body.style.overflow = 'hidden';
// }

// function closeSideMenu() {
//   const panel = document.getElementById('sidePanel');
//   const overlay = document.getElementById('sideOverlay');
//   if (!panel || !overlay) return;

//   panel.classList.remove('side-panel-open');
//   overlay.classList.remove('side-overlay-open');
//   document.body.style.overflow = '';
// }



// (function () {
//   const todayDealsElement = document.getElementById('today-deals');
//   if (!todayDealsElement) {
//     console.warn("Element with ID 'today-deals' not found.");
//     return;
//   }

//   const sparkLayer = todayDealsElement.querySelector('.dealsFx__spark-layer1');
//   const timeEl = todayDealsElement.querySelector('.dealsFx__time');

//   // اگر لایه جرقه وجود نداشته باشد، تابع را متوقف می‌کنیم
//   if (!sparkLayer) {
//     console.warn("Spark layer element not found inside #today-deals.");
//     return;
//   }

//   // --- تنظیمات جرقه ---
//   const sparkAnimationDuration = 1500; // مدت زمان انیمیشن جرقه (ms)
//   const sparkCreateInterval = 1800; // فاصله زمانی بین ایجاد دسته‌های جرقه (ms)
//   let sparkTimeoutId = null; // نگه داشتن ID تایم‌اوت برای پاکسازی
//   let sparkIntervalId = null; // نگه داشتن ID اینتروال برای پاکسازی

//   // تابع برای ایجاد یک جرقه تکی
//   function spawnSpark(x, y) {
//     const spark = document.createElement('div');
//     spark.className = 'dealsFx__spark';

//     // تنظیم اندازه جرقه (می‌تواند تصادفی باشد)
//     const size = Math.random() * 8 + 4; // سایز بین 4px تا 12px
//     spark.style.width = `${size}px`;
//     spark.style.height = `${size}px`;

//     // تنظیم موقعیت جرقه (نسبت به parent یعنی sparkLayer)
//     // x و y ورودی باید موقعیت نسبی به sparkLayer باشند
//     spark.style.left = `${x}px`;
//     spark.style.top = `${y}px`;

//     // تنظیم زمان انیمیشن برای این جرقه خاص
//     spark.style.animationDuration = `${sparkAnimationDuration}ms`;

//     sparkLayer.appendChild(spark);

//     // حذف جرقه پس از اتمام انیمیشن
//     spark.addEventListener('animationend', () => {
//       if (spark.parentNode === sparkLayer) {
//         sparkLayer.removeChild(spark);
//       }
//     }, { once: true });
//   }

//   // تابع اصلی برای ایجاد گروهی جرقه ها
//   function animateSparks() {
//     const sparkLayerRect = sparkLayer.getBoundingClientRect();
//     // اگر لایه قابل مشاهده نیست یا ابعاد ندارد، کاری انجام نده
//     if (sparkLayerRect.width === 0 || sparkLayerRect.height === 0) return;

//     const numberOfSparks = Math.floor(Math.random() * 5) + 3; // ایجاد 3 تا 7 جرقه در هر بار

//     for (let i = 0; i < numberOfSparks; i++) {
//       // موقعیت تصادفی در داخل لایه جرقه
//       const randomX = Math.random() * sparkLayerRect.width;
//       const randomY = Math.random() * sparkLayerRect.height;
//       spawnSpark(randomX, randomY);
//     }
//   }

//   // --- مدیریت زمان ---
//   let timerIntervalId = null;
//   if (timeEl) {
//     const startTime = Date.now();
//     // فرض می‌کنیم زمان برای امروز است، مثلا 24 ساعت
//     const totalDurationMs = 24 * 60 * 60 * 1000;

//     function updateTimer() {
//       const elapsedMs = Date.now() - startTime;
//       const remainingMs = Math.max(0, totalDurationMs - elapsedMs);
//       const totalSeconds = Math.floor(remainingMs / 1000);

//       const hours = Math.floor(totalSeconds / 3600);
//       const minutes = Math.floor((totalSeconds % 3600) / 60);
//       const seconds = totalSeconds % 60;

//       timeEl.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

//       if (remainingMs === 0) {
//         clearInterval(timerIntervalId);
//         clearInterval(sparkIntervalId); // توقف جرقه ها با اتمام زمان
//         if (timeEl) timeEl.textContent = "00:00:00";
//         // اینجا می‌توانید کاری برای اتمام زمان انجام دهید (مثلاً نمایش پیام)
//       }
//     }
//     // اجرای اولیه و شروع اینتروال
//     updateTimer();
//     timerIntervalId = setInterval(updateTimer, 1000);
//   } else {
//      console.warn("Timer element with class '.dealsFx__time' not found.");
//   }

//   // --- شروع انیمیشن جرقه ها ---
//   // اجرای اولیه برای دیدن جرقه ها از ابتدا
//   animateSparks();
//   // تنظیم اینتروال برای ایجاد مداوم جرقه ها
//   sparkIntervalId = setInterval(animateSparks, sparkCreateInterval);

//   // --- مدیریت پاکسازی ---
//   // اگر المان اصلی حذف شد، اینتروال ها را پاک می‌کنیم
//   // این بخش برای محیط‌هایی که DOM به صورت داینامیک تغییر می‌کند مفید است
//   const observer = new MutationObserver((mutationsList, observer) => {
//     for (const mutation of mutationsList) {
//       if (mutation.removedNodes) {
//         mutation.removedNodes.forEach(node => {
//           if (node === todayDealsElement) {
//             clearInterval(timerIntervalId);
//             clearInterval(sparkIntervalId);
//             observer.disconnect(); // قطع ناظر
//             console.log("Timer and spark intervals cleared due to element removal.");
//           }
//         });
//       }
//     }
//   });
//   observer.observe(document.body, { childList: true, subtree: true });

// })();



// document.addEventListener('DOMContentLoaded', () => {
//   // --- نمایش قیمت اسلایدر ---
//   const priceRange = document.getElementById('price-range');
//   const priceValue = document.getElementById('price-value');

//   // تنظیم مقدار اولیه بر اساس مقدار پیش‌فرض اسلایدر
//   function updatePriceDisplay() {
//     let value = parseInt(priceRange.value);
//     priceValue.textContent = value.toLocaleString('fa-IR') + ' تومان';
//   }

//   // رویداد برای تغییر اسلایدر
//   priceRange.addEventListener('input', updatePriceDisplay);

//   // نمایش مقدار اولیه هنگام بارگذاری صفحه
//   updatePriceDisplay();

//   // --- انیمیشن‌های ورود المان‌ها ---
//   const header = document.querySelector('.page-header');
//   const filters = document.querySelector('.filters');
//   const footerContent = document.querySelector('.page-footer-content');

//   // انیمیشن هدر
//   header.style.opacity = '1';
//   header.style.animation = `fadeIn 1s ease forwards`;

//   // انیمیشن فیلترها با کمی تاخیر
//   setTimeout(() => {
//     filters.style.opacity = '1';
//     filters.style.animation = `fadeIn 1.2s ease forwards`;
//   }, 300); // 300 میلی‌ثانیه تاخیر

//   // انیمیشن فوتر با کمی تاخیر بیشتر
//   setTimeout(() => {
//     footerContent.style.opacity = '1';
//     footerContent.style.animation = `fadeIn 1.5s ease forwards`;
//   }, 700); // 700 میلی‌ثانیه تاخیر


// });

// // انیمیشن ورود بخش درباره ما هنگام اسکرول
// const aboutSection = document.querySelector(".page-description");

// const observer = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       aboutSection.classList.add("active");
//     }
//   });
// }, {
//   threshold: 0.3
// });

// observer.observe(aboutSection);


// // انیمیشن فیلتر هنگام ورود به صفحه
// // انیمیشن ورود فیلتر (تغییر یافته)
// const filterBox = document.querySelector(".filters");

// const filterObserver = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       filterBox.classList.add("active");
//     }
//   });
// }, {
//   threshold: 0.1 // زودتر فعال شود
// });

// filterObserver.observe(filterBox);


// // ----------- بخش مدیریت زیرشاخه‌ها (Expandable Filters) -----------
// document.querySelectorAll('.filter-group .label-wrapper').forEach(labelWrapper => {
//   const filterGroup = labelWrapper.closest('.filter-group');
//   const subFilters = filterGroup.querySelector('.sub-filters');
//   const toggleIcon = labelWrapper.querySelector('.toggle-icon'); // پیدا کردن آیکون

//   if (subFilters) {
//     labelWrapper.addEventListener('click', () => {
//       subFilters.classList.toggle('open');
//       labelWrapper.classList.toggle('open'); // اضافه کردن کلاس به wrapper برای کنترل آیکون
//       if (toggleIcon) {
//         toggleIcon.style.transform = subFilters.classList.contains('open') ? 'rotate(90deg)' : 'rotate(0deg)';
//       }
//     });

//     // اگر از ابتدا باز باشد (مثلا اگر صفحه reload شد و حالت قبلی حفظ شده)
//     if (subFilters.classList.contains('open') && toggleIcon) {
//         toggleIcon.style.transform = 'rotate(90deg)';
//     }
//   }
// });


// // ----------- بخش مدیریت محدوده قیمت -----------
// const priceInput = document.getElementById('custom-price');
// const priceMinusBtn = document.getElementById('price-minus');
// const pricePlusBtn = document.getElementById('price-plus');

// // مقدار اولیه را از input دریافت کن
// let currentPrice = parseInt(priceInput.value);

// // تنظیم مقدار اولیه در صورت نیاز
// if (isNaN(currentPrice)) {
//     currentPrice = 0;
//     priceInput.value = '0';
// }

// // تابع برای آپدیت مقدار و نمایش
// function updatePriceDisplay() {
//     priceInput.value = currentPrice;
// }

// // اضافه کردن event listener برای دکمه منفی
// if (priceMinusBtn) {
//     priceMinusBtn.addEventListener('click', () => {
//         if (currentPrice > 0) { // جلوگیری از منفی شدن
//             currentPrice -= 10000; // کم کردن 10 هزار تومان
//             updatePriceDisplay();
//         }
//     });
// }

// // اضافه کردن event listener برای دکمه مثبت
// if (pricePlusBtn) {
//     pricePlusBtn.addEventListener('click', () => {
//         currentPrice += 10000; // اضافه کردن 10 هزار تومان
//         updatePriceDisplay();
//     });
// }

// // اضافه کردن event listener برای input عدد
// if (priceInput) {
//     priceInput.addEventListener('input', () => {
//         let newValue = parseInt(priceInput.value);
//         if (isNaN(newValue) || newValue < 0) {
//             newValue = 0;
//         }
//         currentPrice = newValue;
//         // نمایش مقدار آپدیت شده با فرمت مناسب (مثلا اضافه کردن سه صفر آخر)
//         // priceInput.value = currentPrice; // این خط باعث میشه فقط عدد خام نمایش داده بشه
//     });
// }




// // محصولات تک صفحه ای 

// document.addEventListener('DOMContentLoaded', () => {

//     // ---- Thumbnail Gallery ----
//     const mainImage = document.querySelector('.product-main-image');
//     const thumbnails = document.querySelectorAll('.thumbnail-img');

//     thumbnails.forEach(thumbnail => {
//         thumbnail.addEventListener('click', function() {
//             // Remove active class from all thumbnails
//             thumbnails.forEach(thumb => thumb.classList.remove('active'));
//             // Add active class to the clicked thumbnail
//             this.classList.add('active');

//             // Change the main image source
//             mainImage.src = this.src.replace('/80x80/', '/500x450/'); // Adjust dimensions if needed
//             mainImage.alt = this.alt.replace('تصویر کوچک', 'تصویر');
//         });
//     });

//     // ---- Quantity Selector ----
//     const quantityInput = document.querySelector('.quantity-input');
//     const plusBtn = document.querySelector('.plus-btn');
//     const minusBtn = document.querySelector('.minus-btn');

//     if (plusBtn && minusBtn && quantityInput) {
//         plusBtn.addEventListener('click', () => {
//             let currentValue = parseInt(quantityInput.value);
//             quantityInput.value = currentValue + 1;
//         });

//         minusBtn.addEventListener('click', () => {
//             let currentValue = parseInt(quantityInput.value);
//             if (currentValue > 1) {
//                 quantityInput.value = currentValue - 1;
//             }
//         });
//     }

//     // ---- Add to Cart Button Animation (Example) ----
//     const addToCartBtn = document.querySelector('.add-to-cart-btn');
//     if (addToCartBtn) {
//         addToCartBtn.addEventListener('click', (event) => {
//             event.preventDefault(); // Prevent default form submission if it were in a form

//             // Add a temporary "added" effect or message
//             const originalText = addToCartBtn.innerHTML;
//             addToCartBtn.innerHTML = '<i class="fas fa-check me-2"></i> اضافه شد!';
//             addToCartBtn.classList.add('btn-success'); // Change button color
//             addToCartBtn.disabled = true; // Disable button temporarily

//             setTimeout(() => {
//                 addToCartBtn.innerHTML = originalText;
//                 addToCartBtn.classList.remove('btn-success');
//                 addToCartBtn.disabled = false;
//             }, 1500); // Reset after 1.5 seconds

//             // Here you would typically add the product to the cart via AJAX or form submission
//             console.log("Product added to cart!");
//         });
//     }

//     // ---- Initialize Bootstrap Tooltips/Popovers (if any) ----
//     // Example: const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]')
//     // const tooltipList = [...tooltipTriggerList].map(tooltipTriggerEl => new bootstrap.Tooltip(tooltipTriggerEl))

// });

//   function toggleDropdown(id){
//     const current = document.getElementById(id);
//     if(!current) return;

//     // بستن بقیه dropdownها
//     document.querySelectorAll('.custom-dropdown').forEach(dd => {
//       if(dd.id !== id) dd.classList.remove('open');
//     });

//     current.classList.toggle('open');
//   }

//   function selectDropdown(dropdownId, labelId, value, label){
//     const dropdown = document.getElementById(dropdownId);
//     const selected = document.getElementById(labelId);

//     if(selected) selected.textContent = label;
//     if(dropdown) dropdown.classList.remove('open');

//     // اینجا می‌تونی فیلتر/مرتب‌سازی واقعی را صدا بزنی
//     // if(dropdownId === 'categoryDropdown') filterProducts(value);
//     // if(dropdownId === 'sortDropdown') sortProducts(value);

//     console.log(dropdownId, value);
//   }

//   document.addEventListener('click', function(e){
//     const dropdown = e.target.closest('.custom-dropdown');
//     if(!dropdown){
//       document.querySelectorAll('.custom-dropdown').forEach(dd => dd.classList.remove('open'));
//     }
//   });

//   // اسلایدر اول محصولات 
//   document.addEventListener("DOMContentLoaded", function () {
//   const carousel = document.querySelector("#productCarousel");

//   if (carousel) {
//     const bsCarousel = new bootstrap.Carousel(carousel, {
//       interval: 3500,
//       ride: "carousel",
//       pause: "hover",
//       wrap: true
//     });
//   }
// });




// function openModal(modalId) {
//   const modal = document.getElementById(modalId);
//   modal.style.display = "flex";
//   setTimeout(() => modal.classList.add("show"), 10);
// }

// function closeModal(modalId) {
//   const modal = document.getElementById(modalId);
//   modal.classList.remove("show");
//   setTimeout(() => modal.style.display = "none", 300);
// }


// // _________________




// // ============================================
// // SHOPPING CART - نسخه اصلاح شده
// // ============================================

// // ===== ۱. به‌روزرسانی تعداد =====
// function updateQuantity(button, change) {
//     const item = button.closest('.cart-item');
//     const input = item.querySelector('.qty-input');
//     let value = parseInt(input.value) + change;
    
//     if (value < 1) value = 1;
//     if (value > 10) value = 10;
    
//     input.value = value;
    
//     // به‌روزرسانی قیمت و تخفیف
//     updateCartTotals();
// }

// // ===== ۲. حذف محصول =====
// function removeItem(button) {
//     const item = button.closest('.cart-item');
    
//     // انیمیشن حذف
//     item.classList.add('removing');
    
//     setTimeout(() => {
//         item.remove();
//         updateCartTotals();
//         updateCartCount();
        
//         // بررسی خالی بودن سبد
//         const items = document.querySelectorAll('.cart-item');
//         if (items.length === 0) {
//             showEmptyCart();
//         }
//     }, 400);
// }

// // ===== ۳. نمایش سبد خالی =====
// function showEmptyCart() {
//     const wrapper = document.querySelector('.cart-items-wrapper');
//     const footer = document.querySelector('.cart-modal-footer');
    
//     if (wrapper && footer) {
//         wrapper.innerHTML = `
//             <div class="cart-empty">
//                 <div class="cart-empty-icon">
//                     <i class="fas fa-shopping-bag"></i>
//                 </div>
//                 <h5>سبد خرید شما خالی است!</h5>
//                 <p>محصولات مورد نظر خود را به سبد خرید اضافه کنید</p>
//                 <button class="btn-shop" onclick="closeCartAndShop()">
//                     <i class="fas fa-arrow-right me-2"></i> شروع خرید
//                 </button>
//             </div>
//         `;
//         footer.style.display = 'none';
//     }
// }

// // ===== ۴. بستن مودال و رفتن به محصولات =====
// // function closeCartAndShop() {
// //     // فقط مودال را ببند و به صفحه محصولات نرو!
// //     // این تابع فقط برای دکمه "شروع خرید" در سبد خالی است
// //     const modalElement = document.getElementById('cartModal');
// //     if (modalElement) {
// //         const modal = bootstrap.Modal.getInstance(modalElement);
// //         if (modal) {
// //             modal.hide();
// //         }
// //     }
// //     // بعد از بسته شدن مودال، به صفحه محصولات برو
// //     setTimeout(() => {
// //         // window.location.href = 'products.html';
// //     }, 300);
// // }

// // ===== ۵. به‌روزرسانی قیمت‌ها =====
// function updateCartTotals() {
//     const items = document.querySelectorAll('.cart-item');
//     let subtotal = 0;
//     let totalDiscount = 0;
//     let itemCount = 0;
    
//     items.forEach(item => {
//         const priceText = item.querySelector('.current-price').textContent;
//         const price = parseInt(priceText.replace(/,/g, ''));
//         const qty = parseInt(item.querySelector('.qty-input').value);
//         const discountText = item.querySelector('.discount-badge')?.textContent || '0%';
//         const discount = parseInt(discountText.replace(/[^0-9]/g, '')) || 0;
        
//         const itemTotal = price * qty;
//         subtotal += itemTotal;
        
//         // محاسبه تخفیف هر محصول
//         const oldPriceText = item.querySelector('.old-price')?.textContent;
//         if (oldPriceText) {
//             const oldPrice = parseInt(oldPriceText.replace(/,/g, ''));
//             const itemDiscount = (oldPrice - price) * qty;
//             totalDiscount += itemDiscount;
//         } else {
//             totalDiscount += (itemTotal * discount) / 100;
//         }
        
//         itemCount += qty;
//     });
    
//     // نمایش جمع کل
//     const subtotalEl = document.getElementById('cartSubtotal');
//     const discountEl = document.getElementById('cartDiscount');
//     const totalEl = document.getElementById('cartTotal');
//     const countEl = document.getElementById('cartTotalItems');
    
//     if (subtotalEl) {
//         subtotalEl.textContent = subtotal.toLocaleString();
//     }
    
//     if (discountEl) {
//         discountEl.textContent = `-${totalDiscount.toLocaleString()}`;
//     }
    
//     const delivery = subtotal > 15000000 ? 'رایگان' : '۲۵۰,۰۰۰';
//     const deliveryEl = document.getElementById('cartDelivery');
//     if (deliveryEl) {
//         deliveryEl.textContent = delivery;
//     }
    
//     const finalTotal = subtotal - totalDiscount + (delivery === 'رایگان' ? 0 : 250000);
//     if (totalEl) {
//         totalEl.textContent = finalTotal.toLocaleString();
//     }
    
//     if (countEl) {
//         countEl.textContent = itemCount;
//     }
    
//     // به‌روزرسانی تعداد در هدر
//     updateCartCount();
// }

// // ===== ۶. به‌روزرسانی تعداد آیتم‌ها در هدر =====
// function updateCartCount() {
//     const items = document.querySelectorAll('.cart-item');
//     const countBadge = document.querySelector('.cart-count-badge');
//     const headerBadge = document.querySelector('.header-btn .badge');
    
//     const count = items.length;
    
//     if (countBadge) {
//         countBadge.textContent = count;
//     }
    
//     if (headerBadge) {
//         headerBadge.textContent = count;
//     }
// }

// // ===== ۷. پرداخت نهایی =====
// function checkout() {
//     // فقط یک پیام نشان بده و مودال را نبند!
//     alert('✅ در حال انتقال به درگاه پرداخت...');
//     // برای رفتن به صفحه پرداخت، این خط را فعال کنید:
//     window.location.href = 'checkout.html';
// }

// // ===== ۸. راه‌اندازی اولیه =====
// document.addEventListener('DOMContentLoaded', function() {
//     updateCartTotals();
//     updateCartCount();
// });

// // ============================================
// // افکت موس روی دکمه پرداخت
// // ============================================
// document.addEventListener('DOMContentLoaded', function() {
//     const checkoutBtn = document.querySelector('.cart-checkout');
//     if (checkoutBtn) {
//         checkoutBtn.addEventListener('mousemove', function(e) {
//             const rect = this.getBoundingClientRect();
//             const x = ((e.clientX - rect.left) / rect.width) * 100;
//             const y = ((e.clientY - rect.top) / rect.height) * 100;
//             const ripple = this.querySelector('.checkout-ripple');
//             if (ripple) {
//                 ripple.style.setProperty('--mouse-x', x + '%');
//                 ripple.style.setProperty('--mouse-y', y + '%');
//             }
//         });
//     }
    
//     // ===== جلوگیری از بسته شدن ناخواسته مودال =====
//     const cartModal = document.getElementById('cartModal');
//     if (cartModal) {
//         cartModal.addEventListener('hidden.bs.modal', function() {
//             // اینجا هیچ کاری نکنید - فقط مودال بسته می‌شود
//             // بدون رفتن به صفحه دیگر
//         });
//     }
// });

// // ===== ۹. باز کردن مودال از دکمه هدر =====
// function openCartModal() {
//     const modal = new bootstrap.Modal(document.getElementById('cartModal'));
//     modal.show();
// }







// ============================================
// AUTH COMPACT - توابع کامل
// ============================================

// ===== ۱. تغییر تب با اسلایدر =====
function switchAuthTabCompact(tab) {
    const tabs = document.querySelectorAll('.auth-tab-compact');
    const forms = document.querySelectorAll('.auth-form-compact');
    
    tabs.forEach(t => t.classList.remove('active'));
    forms.forEach(f => f.classList.remove('active'));
    
    const targetTab = document.querySelector(`.auth-tab-compact[data-tab="${tab}"]`);
    if (targetTab) targetTab.classList.add('active');
    
    const targetFormId = tab === 'login' ? 'loginFormCompact' : 'registerFormCompact';
    const targetForm = document.getElementById(targetFormId);
    
    if (targetForm) {
        targetForm.style.animation = 'none';
        targetForm.offsetHeight;
        targetForm.style.animation = 'authFadeIn 0.35s ease';
        targetForm.classList.add('active');
    }
}

// ===== ۲. نمایش/مخفی کردن پسورد =====
function togglePassCompact(inputId, button) {
    const input = document.getElementById(inputId);
    if (!input) return;
    
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// ===== ۳. تولید کپچا =====
function generateCaptchaCompact() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
}

// ===== ۴. به‌روزرسانی کپچا =====
function refreshCaptchaCompact() {
    const el = document.getElementById('captchaCodeCompact');
    if (el) el.textContent = generateCaptchaCompact();
}

// ===== ۵. نمایش پیام =====
function showAuthMessageCompact(message, type) {
    const oldMsg = document.querySelector('.auth-message-compact');
    if (oldMsg) oldMsg.remove();
    
    const form = document.querySelector('.auth-form-compact.active');
    if (!form) return;
    
    const msg = document.createElement('div');
    msg.className = `auth-message-compact ${type}`;
    msg.textContent = message;
    form.insertBefore(msg, form.querySelector('form'));
    
    setTimeout(() => {
        msg.style.opacity = '0';
        setTimeout(() => msg.remove(), 300);
    }, 3000);
}

// ===== ۶. هندل ورود =====
function handleLoginCompact(event) {
    event.preventDefault();
    
    const captchaInput = document.getElementById('captchaInputCompact');
    const captchaCode = document.getElementById('captchaCodeCompact');
    
    if (!captchaInput || !captchaCode) return false;
    
    if (captchaInput.value.trim().toUpperCase() !== captchaCode.textContent) {
        showAuthMessageCompact('❌ کد امنیتی اشتباه است!', 'error');
        refreshCaptchaCompact();
        captchaInput.value = '';
        return false;
    }
    
    showAuthMessageCompact('✅ ورود با موفقیت انجام شد!', 'success');
    
    setTimeout(() => {
        const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
        if (modal) modal.hide();
    }, 1000);
    
    return false;
}

// ===== ۷. هندل ثبت نام =====
function handleRegisterCompact(event) {
    event.preventDefault();
    
    const pass = document.getElementById('registerPassCompact');
    const passConfirm = document.getElementById('registerPassConfirmCompact');
    const captchaInput = document.getElementById('captchaInputCompact');
    const captchaCode = document.getElementById('captchaCodeCompact');
    
    if (!pass || !passConfirm || !captchaInput || !captchaCode) return false;
    
    if (pass.value.length < 6) {
        showAuthMessageCompact('❌ رمز باید حداقل ۶ کاراکتر باشد!', 'error');
        return false;
    }
    
    if (pass.value !== passConfirm.value) {
        showAuthMessageCompact('❌ رمز و تکرار آن مطابقت ندارد!', 'error');
        return false;
    }
    
    if (captchaInput.value.trim().toUpperCase() !== captchaCode.textContent) {
        showAuthMessageCompact('❌ کد امنیتی اشتباه است!', 'error');
        refreshCaptchaCompact();
        captchaInput.value = '';
        return false;
    }
    
    showAuthMessageCompact('✅ ثبت نام با موفقیت انجام شد!', 'success');
    
    setTimeout(() => {
        const modal = bootstrap.Modal.getInstance(document.getElementById('authModal'));
        if (modal) modal.hide();
    }, 1000);
    
    return false;
}

// ===== ۸. راه‌اندازی اولیه =====
document.addEventListener('DOMContentLoaded', function() {
    refreshCaptchaCompact();
});

// ===== ۹. باز کردن مودال =====
function openAuthModal() {
    const modal = new bootstrap.Modal(document.getElementById('authModal'));
    modal.show();
}






// ============================================
// PRODUCTS PAGE - توابع کامل
// ============================================

// ============================================
// ۱. دیتای محصولات (برای فیلتر و جستجو)
// ============================================
const products = [
    { id: 1, name: 'فرش دستباف سنتی', category: 'carpet', price: 8500000, discount: 7, popular: true },
    { id: 2, name: 'فرش ابریشم لوکس', category: 'carpet', price: 12200000, discount: 13, popular: true },
    { id: 3, name: 'فرش نفیس سلطنتی', category: 'carpet', price: 17100000, discount: 12, popular: true },
    { id: 4, name: 'فرش مدرن سه‌بعدی', category: 'carpet', price: 6800000, discount: 9, popular: false },
    { id: 5, name: 'تابلو شنی', category: 'tableau', price: 780000, discount: 35, popular: false },
    { id: 6, name: 'تابلو سیمرغ', category: 'tableau', price: 720000, discount: 20, popular: true },
    { id: 7, name: 'تابلو طرح گل', category: 'tableau', price: 500000, discount: 50, popular: false },
    { id: 8, name: 'تابلو منظره طبیعی', category: 'tableau', price: 950000, discount: 21, popular: false }
];

// ============================================
// ۲. فیلتر محصولات
// ============================================
// function filterProducts() {
//     // const searchValue = document.getElementById('searchInput').value.toLowerCase().trim();
//     const categoryRadios = document.querySelectorAll('input[name="category"]');
//     const selectedCategory = document.querySelector('input[name="category"]:checked')?.value || 'all';
    
//     const minPrice = parseInt(document.getElementById('minPrice').value.replace(/,/g, '')) || 0;
//     const maxPrice = parseInt(document.getElementById('maxPrice').value.replace(/,/g, '')) || Infinity;
    
//     const brandChecks = document.querySelectorAll('.filter-section:has(h5 i.fa-building) .filter-option input[type="checkbox"]');
//     const selectedBrands = [];
//     brandChecks.forEach(cb => {
//         if (cb.checked) selectedBrands.push(cb.value);
//     });
    
//     const discountCheck = document.querySelector('.filter-section:has(h5 i.fa-percent) .filter-option input[type="checkbox"]');
//     const showDiscountOnly = discountCheck ? discountCheck.checked : false;
    
//     const items = document.querySelectorAll('.product-item');
//     let visibleCount = 0;
    
//     items.forEach((item, index) => {
//         const name = item.dataset.name || '';
//         const category = item.dataset.category || '';
//         const price = parseInt(item.dataset.price) || 0;
//         const productData = products[index];
        
//         let show = true;
        
//         // جستجو
//         if (searchValue && !name.includes(searchValue)) {
//             show = false;
//         }
        
//         // دسته‌بندی
//         if (show && selectedCategory !== 'all') {
//             if (!category.includes(selectedCategory)) {
//                 show = false;
//             }
//         }
        
//         // قیمت
//         if (show && (price < minPrice || price > maxPrice)) {
//             show = false;
//         }
        
//         // تخفیف
//         if (show && showDiscountOnly && (!productData || productData.discount < 1)) {
//             show = false;
//         }
        
//         if (show) {
//             item.classList.remove('hidden');
//             visibleCount++;
//         } else {
//             item.classList.add('hidden');
//         }
//     });
    
//     document.getElementById('productCount').textContent = visibleCount;
// }

// ============================================
// ۳. مرتب‌سازی محصولات
// ============================================
function sortProducts() {
    const sortValue = document.getElementById('sortSelect').value;
    const grid = document.getElementById('productsGrid');
    const items = Array.from(grid.querySelectorAll('.product-item:not(.hidden)'));
    
    items.sort((a, b) => {
        const priceA = parseInt(a.dataset.price) || 0;
        const priceB = parseInt(b.dataset.price) || 0;
        const nameA = a.dataset.name || '';
        const nameB = b.dataset.name || '';
        
        switch(sortValue) {
            case 'price-low':
                return priceA - priceB;
            case 'price-high':
                return priceB - priceA;
            case 'name':
                return nameA.localeCompare(nameB);
            case 'newest':
            case 'popular':
            default:
                return 0;
        }
    });
    
    items.forEach(item => grid.appendChild(item));
}

// ============================================
// ۴. به‌روزرسانی محدوده قیمت
// ============================================
function updatePriceRange() {
    const range = document.getElementById('priceRange');
    const maxDisplay = document.getElementById('maxPriceDisplay');
    const maxInput = document.getElementById('maxPrice');
    
    const value = parseInt(range.value);
    maxDisplay.textContent = value.toLocaleString();
    maxInput.value = value.toLocaleString();
    
    filterProducts();
}

// ============================================
// ۵. پاک کردن جستجو
// ============================================
function clearSearch() {
    document.getElementById('searchInput').value = '';
    document.querySelector('.search-clear').style.display = 'none';
    filterProducts();
}

// نمایش دکمه پاک کردن جستجو
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.querySelector('.search-clear');
    
    if (searchInput && clearBtn) {
        searchInput.addEventListener('input', function() {
            clearBtn.style.display = this.value.length > 0 ? 'block' : 'none';
        });
    }
});

// ============================================
// ۶. ریست فیلترها
// ============================================
function resetFilters() {
    document.getElementById('searchInput').value = '';
    document.querySelector('.search-clear').style.display = 'none';
    
    document.querySelector('input[name="category"][value="all"]').checked = true;
    
    document.getElementById('priceRange').value = 20000000;
    document.getElementById('maxPriceDisplay').textContent = '۲۰,۰۰۰,۰۰۰';
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    
    document.querySelectorAll('.filter-section:has(h5 i.fa-building) .filter-option input[type="checkbox"]').forEach(cb => {
        cb.checked = true;
    });
    
    document.querySelector('.filter-section:has(h5 i.fa-percent) .filter-option input[type="checkbox"]').checked = false;
    
    document.getElementById('sortSelect').value = 'default';
    
    filterProducts();
    sortProducts();
}

// ============================================
// ۷. تاگل سایدبار فیلتر (موبایل)
// ============================================
function toggleFilterSidebar() {
    const sidebar = document.querySelector('.filter-sidebar');
    const overlay = document.querySelector('.filter-overlay');
    
    if (!sidebar) return;
    
    sidebar.classList.toggle('open');
    
    if (!overlay) {
        const newOverlay = document.createElement('div');
        newOverlay.className = 'filter-overlay';
        newOverlay.onclick = toggleFilterSidebar;
        document.body.appendChild(newOverlay);
    }
    
    document.querySelector('.filter-overlay').classList.toggle('open');
    document.body.style.overflow = sidebar.classList.contains('open') ? 'hidden' : '';
}

// ============================================
// ۸. مشاهده سریع
// ============================================
function quickView(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    alert(`🔍 مشاهده سریع: ${product.name}\n💰 قیمت: ${product.price.toLocaleString()} تومان\n🏷️ تخفیف: ${product.discount}%`);
}

// ============================================
// ۹. افزودن به علاقه‌مندی
// ============================================
function addToWishlist(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    
    if (wishlist.includes(id)) {
        wishlist = wishlist.filter(item => item !== id);
        alert(`❤️ ${product.name} از علاقه‌مندی‌ها حذف شد`);
    } else {
        wishlist.push(id);
        alert(`❤️ ${product.name} به علاقه‌مندی‌ها اضافه شد`);
    }
    
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
    
    // به‌روزرسانی آیکون قلب
    document.querySelectorAll('.action-btn .fa-heart').forEach(icon => {
        const btn = icon.closest('.action-btn');
        // در اینجا می‌توانید وضعیت را بررسی کنید
    });
}

// ============================================
// ۱۰. افزودن به سبد خرید
// ============================================
function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existing = cart.find(item => item.id === id);
    
    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({ id: id, quantity: 1, price: product.price, name: product.name });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // انیمیشن بازخورد
    const btn = event?.target?.closest('.product-add-btn') || document.querySelector(`[onclick*="addToCart(${id})"]`);
    if (btn) {
        btn.innerHTML = '<i class="fas fa-check"></i> اضافه شد';
        btn.style.background = '#16a34a';
        btn.style.borderColor = '#16a34a';
        btn.style.color = '#fff';
        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-shopping-bag"></i> افزودن به سبد';
            btn.style.background = '';
            btn.style.borderColor = '';
            btn.style.color = '';
        }, 1500);
    }
    
    // به‌روزرسانی تعداد سبد خرید
    updateCartCount();
}

// ============================================
// ۱۱. به‌روزرسانی تعداد سبد خرید
// ============================================
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    
    const badges = document.querySelectorAll('.header-btn .badge, .cart-count-badge');
    badges.forEach(badge => {
        badge.textContent = totalItems;
    });
}

// ۱۲. راه‌اندازی اولیه
// document.addEventListener('DOMContentLoaded', function() {
//     // اعمال فیلتر اولیه
//     filterProducts();
//     sortProducts();
//     updateCartCount();
// });

// ============================================
// ۱۳. باز کردن مودال
// ============================================
function openModal(id) {
    const modal = new bootstrap.Modal(document.getElementById(id));
    modal.show();
}




function goToProducts() {
    window.location.href = 'products.html';
}





// ============================================
// SIDEBAR FUNCTIONS - اضافه شده به landing.js
// ============================================

window.toggleSideMenu = function() {
    var panel = document.getElementById('sidePanel');
    var overlay = document.getElementById('sideOverlay');
    
    if (!panel) return;
    
    panel.classList.toggle('side-panel-open');
    if (overlay) {
        overlay.classList.toggle('side-overlay-open');
    }
    document.body.style.overflow = panel.classList.contains('side-panel-open') ? 'hidden' : '';
};

window.closeSideMenu = function() {
    var panel = document.getElementById('sidePanel');
    var overlay = document.getElementById('sideOverlay');
    
    if (panel) {
        panel.classList.remove('side-panel-open');
    }
    if (overlay) {
        overlay.classList.remove('side-overlay-open');
    }
    document.body.style.overflow = '';
};