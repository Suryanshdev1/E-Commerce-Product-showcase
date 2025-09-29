// E-commerce Product Showcase
class ProductShowcase {
    constructor() {
        this.products = [];
        this.filteredProducts = [];
        this.currentFilter = 'all';
        this.currentSort = 'default';
        this.cart = [];
        this.visibleProducts = 8;
        this.init();
    }

    init() {
        this.loadProducts();
        this.setupEventListeners();
        this.initSwiper();
        this.updateCartCount();
    }

    loadProducts() {
        // Sample product data - in real app, this would come from an API
        this.products = [
            {
                id: 1,
                name: "Wireless Bluetooth Headphones",
                category: "electronics",
                price: 2999,
                originalPrice: 4999,
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
                description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
                rating: 4.5,
                reviewCount: 128,
                badge: "Popular",
                features: ["Noise Cancellation", "30h Battery", "Fast Charging"]
            },
            {
                id: 2,
                name: "Smart Fitness Watch",
                category: "electronics",
                price: 5999,
                originalPrice: 8999,
                image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500",
                description: "Advanced fitness tracker with heart rate monitoring and GPS.",
                rating: 4.3,
                reviewCount: 89,
                badge: "Sale",
                features: ["Heart Rate Monitor", "GPS", "Water Resistant"]
            },
            {
                id: 3,
                name: "Cotton T-Shirt",
                category: "clothing",
                price: 799,
                originalPrice: 1299,
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
                description: "Comfortable 100% cotton t-shirt available in multiple colors.",
                rating: 4.2,
                reviewCount: 256,
                badge: "Bestseller",
                features: ["100% Cotton", "Machine Wash", "Multiple Colors"]
            },
            {
                id: 4,
                name: "Ceramic Coffee Mug",
                category: "home",
                price: 499,
                originalPrice: 799,
                image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500",
                description: "Beautiful handmade ceramic mug perfect for your morning coffee.",
                rating: 4.7,
                reviewCount: 67,
                features: ["Handmade", "Dishwasher Safe", "350ml Capacity"]
            },
            {
                id: 5,
                name: "Leather Wallet",
                category: "accessories",
                price: 1299,
                originalPrice: 1999,
                image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=500",
                description: "Genuine leather wallet with multiple card slots and coin pocket.",
                rating: 4.4,
                reviewCount: 142,
                badge: "New",
                features: ["Genuine Leather", "Multiple Slots", "RFID Protection"]
            },
            {
                id: 6,
                name: "Laptop Backpack",
                category: "accessories",
                price: 1999,
                originalPrice: 2999,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
                description: "Durable laptop backpack with USB charging port and water-resistant material.",
                rating: 4.6,
                reviewCount: 203,
                features: ["Laptop Compartment", "USB Port", "Water Resistant"]
            },
            {
                id: 7,
                name: "Desk Lamp",
                category: "home",
                price: 899,
                originalPrice: 1499,
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
                description: "Modern LED desk lamp with adjustable brightness and color temperature.",
                rating: 4.1,
                reviewCount: 78,
                features: ["Adjustable Brightness", "LED", "Touch Control"]
            },
            {
                id: 8,
                name: "Running Shoes",
                category: "clothing",
                price: 3499,
                originalPrice: 4999,
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
                description: "Lightweight running shoes with superior cushioning and breathable mesh.",
                rating: 4.8,
                reviewCount: 312,
                badge: "Hot",
                features: ["Lightweight", "Breathable", "Superior Cushioning"]
            }
        ];

        this.filteredProducts = [...this.products];
        this.renderProducts();
        this.renderFeaturedProducts();
    }

    setupEventListeners() {
        // Filter buttons
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handleFilter(e.target.dataset.filter);
            });
        });

        // Sort select
        document.getElementById('sortSelect').addEventListener('change', (e) => {
            this.handleSort(e.target.value);
        });

        // Category cards
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.handleFilter(card.dataset.category);
                scrollToProducts();
            });
        });

        // Load more button
        document.getElementById('loadMoreBtn').addEventListener('click', () => {
            this.loadMoreProducts();
        });

        // Cart icon
        document.querySelector('.cart-icon').addEventListener('click', () => {
            this.toggleCart();
        });

        // Close cart
        document.querySelector('.close-cart').addEventListener('click', () => {
            this.toggleCart();
        });

        // Modal close
        document.querySelector('.close-modal').addEventListener('click', () => {
            this.closeModal();
        });

        // Close modal when clicking outside
        document.getElementById('productModal').addEventListener('click', (e) => {
            if (e.target.id === 'productModal') {
                this.closeModal();
            }
        });
    }

    initSwiper() {
        this.swiper = new Swiper('.featured-swiper', {
            slidesPerView: 1,
            spaceBetween: 20,
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                640: {
                    slidesPerView: 2,
                },
                1024: {
                    slidesPerView: 3,
                },
                1280: {
                    slidesPerView: 4,
                }
            }
        });
    }

    handleFilter(category) {
        this.currentFilter = category;
        
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.filter === category) {
                btn.classList.add('active');
            }
        });

        this.applyFilters();
    }

    handleSort(sortType) {
        this.currentSort = sortType;
        this.applyFilters();
    }

    applyFilters() {
        // Filter by category
        if (this.currentFilter === 'all') {
            this.filteredProducts = [...this.products];
        } else {
            this.filteredProducts = this.products.filter(
                product => product.category === this.currentFilter
            );
        }

        // Sort products
        switch (this.currentSort) {
            case 'price-low':
                this.filteredProducts.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                this.filteredProducts.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'rating':
                this.filteredProducts.sort((a, b) => b.rating - a.rating);
                break;
        }

        this.visibleProducts = 8;
        this.renderProducts();
    }

    renderProducts() {
        const grid = document.getElementById('productsGrid');
        const productsToShow = this.filteredProducts.slice(0, this.visibleProducts);
        
        grid.innerHTML = productsToShow.map(product => this.createProductCard(product)).join('');
        
        // Show/hide load more button
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        loadMoreBtn.style.display = this.visibleProducts < this.filteredProducts.length ? 'block' : 'none';
    }

    renderFeaturedProducts() {
        const featuredProducts = this.products.filter(p => p.badge).slice(0, 6);
        const swiperWrapper = document.querySelector('.featured-swiper .swiper-wrapper');
        
        swiperWrapper.innerHTML = featuredProducts.map(product => `
            <div class="swiper-slide">
                ${this.createProductCard(product)}
            </div>
        `).join('');
        
        this.swiper.update();
    }

    createProductCard(product) {
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
        
        return `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                    ${discount > 0 ? `<div class="product-badge" style="left: ${product.badge ? '4.5rem' : '1rem'}">${discount}% OFF</div>` : ''}
                </div>
                <div class="product-info">
                    <div class="product-category">${this.formatCategory(product.category)}</div>
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price">
                        <span class="current-price">₹${product.price.toLocaleString()}</span>
                        ${product.originalPrice > product.price ? 
                            `<span class="original-price">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                    </div>
                    <div class="product-rating">
                        <div class="stars">
                            ${this.generateStars(product.rating)}
                        </div>
                        <span class="rating-count">(${product.reviewCount})</span>
                    </div>
                    <div class="product-actions">
                        <button class="btn-secondary" onclick="productShowcase.addToCart(${product.id})">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <button class="btn-outline" onclick="productShowcase.viewProduct(${product.id})">
                            <i class="fas fa-eye"></i> View
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);
        
        let stars = '';
        
        // Full stars
        stars += '<i class="fas fa-star"></i>'.repeat(fullStars);
        
        // Half star
        if (halfStar) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        }
        
        // Empty stars
        stars += '<i class="far fa-star"></i>'.repeat(emptyStars);
        
        return stars;
    }

    formatCategory(category) {
        const categories = {
            electronics: 'Electronics',
            clothing: 'Clothing',
            home: 'Home & Living',
            accessories: 'Accessories'
        };
        return categories[category] || category;
    }

    viewProduct(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const modalBody = document.getElementById('modalBody');
        const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

        modalBody.innerHTML = `
            <div class="product-modal-content">
                <div class="modal-product-image">
                    <img src="${product.image}" alt="${product.name}">
                    ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                    ${discount > 0 ? `<div class="product-badge" style="left: ${product.badge ? '4.5rem' : '1rem'}">${discount}% OFF</div>` : ''}
                </div>
                <div class="modal-product-details">
                    <div class="product-category">${this.formatCategory(product.category)}</div>
                    <h2>${product.name}</h2>
                    <div class="product-rating large">
                        <div class="stars">
                            ${this.generateStars(product.rating)}
                        </div>
                        <span class="rating-count">${product.rating} • ${product.reviewCount} reviews</span>
                    </div>
                    <p class="product-description">${product.description}</p>
                    
                    ${product.features ? `
                        <div class="product-features">
                            <h4>Features:</h4>
                            <ul>
                                ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                            </ul>
                        </div>
                    ` : ''}
                    
                    <div class="product-price large">
                        <span class="current-price">₹${product.price.toLocaleString()}</span>
                        ${product.originalPrice > product.price ? 
                            `<span class="original-price">₹${product.originalPrice.toLocaleString()}</span>` : ''}
                    </div>
                    
                    <div class="modal-actions">
                        <button class="btn-primary" onclick="productShowcase.addToCart(${product.id}); productShowcase.closeModal();">
                            <i class="fas fa-shopping-cart"></i> Add to Cart
                        </button>
                        <button class="btn-outline">
                            <i class="fas fa-heart"></i> Add to Wishlist
                        </button>
                    </div>
                </div>
            </div>
        `;

        document.getElementById('productModal').style.display = 'block';
    }

    closeModal() {
        document.getElementById('productModal').style.display = 'none';
    }

    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.updateCartCount();
        this.showAddToCartAnimation(productId);
    }

    showAddToCartAnimation(productId) {
        const productCard = document.querySelector(`[data-id="${productId}"]`);
        const cartIcon = document.querySelector('.cart-icon');
        
        if (productCard && cartIcon) {
            const productRect = productCard.getBoundingClientRect();
            const cartRect = cartIcon.getBoundingClientRect();
            
            const animation = document.createElement('div');
            animation.className = 'add-to-cart-animation';
            animation.innerHTML = '<i class="fas fa-shopping-cart"></i>';
            animation.style.cssText = `
                position: fixed;
                left: ${productRect.left + productRect.width / 2}px;
                top: ${productRect.top + productRect.height / 2}px;
                z-index: 10000;
                font-size: 1.5rem;
                color: var(--secondary-color);
                pointer-events: none;
            `;
            
            document.body.appendChild(animation);
            
            // Animate to cart
            animation.animate([
                { 
                    transform: 'translate(0, 0) scale(1)',
                    opacity: 1
                },
                { 
                    transform: `translate(${cartRect.left - productRect.left}px, ${cartRect.top - productRect.top}px) scale(0.5)`,
                    opacity: 0
                }
            ], {
                duration: 800,
                easing: 'ease-out'
            }).onfinish = () => {
                animation.remove();
            };
        }
    }

    updateCartCount() {
        const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
        document.querySelector('.cart-count').textContent = totalItems;
    }

    toggleCart() {
        document.getElementById('quickCart').classList.toggle('active');
        this.renderCart();
    }

    renderCart() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        if (this.cart.length === 0) {
            cartItems.innerHTML = `
                <div class="empty-cart">
                    <i class="fas fa-shopping-cart"></i>
                    <p>Your cart is empty</p>
                </div>
            `;
            cartTotal.textContent = '0';
            return;
        }

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        cartItems.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <h4>${item.name}</h4>
                    <div class="cart-item-price">₹${item.price.toLocaleString()} × ${item.quantity}</div>
                </div>
                <div class="cart-item-actions">
                    <button onclick="productShowcase.updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="productShowcase.updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    <button class="remove-btn" onclick="productShowcase.removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');

        cartTotal.textContent = total.toLocaleString();
    }

    updateQuantity(productId, newQuantity) {
        if (newQuantity < 1) {
            this.removeFromCart(productId);
            return;
        }

        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = newQuantity;
            this.updateCartCount();
            this.renderCart();
        }
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCartCount();
        this.renderCart();
    }

    loadMoreProducts() {
        this.visibleProducts += 4;
        this.renderProducts();
    }
}

// Global functions
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// Initialize the showcase
const productShowcase = new ProductShowcase();

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .add-to-cart-animation {
        position: fixed;
        z-index: 10000;
        pointer-events: none;
    }
    
    .empty-cart {
        text-align: center;
        padding: 2rem;
        color: var(--text-color);
        opacity: 0.7;
    }
    
    .empty-cart i {
        font-size: 3rem;
        margin-bottom: 1rem;
        display: block;
    }
    
    .cart-item {
        display: flex;
        align-items: center;
        gap: 1rem;
        padding: 1rem;
        border-bottom: 1px solid var(--border-color);
    }
    
    .cart-item img {
        width: 60px;
        height: 60px;
        object-fit: cover;
        border-radius: 8px;
    }
    
    .cart-item-details {
        flex: 1;
    }
    
    .cart-item-details h4 {
        margin-bottom: 0.3rem;
        font-size: 0.9rem;
    }
    
    .cart-item-price {
        color: var(--primary-color);
        font-weight: 600;
    }
    
    .cart-item-actions {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .cart-item-actions button {
        background: var(--light-bg);
        border: none;
        width: 30px;
        height: 30px;
        border-radius: 6px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .remove-btn {
        color: #ef4444 !important;
        margin-left: 0.5rem;
    }
    
    .product-modal-content {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 3rem;
    }
    
    .modal-product-image {
        position: relative;
    }
    
    .modal-product-image img {
        width: 100%;
        border-radius: 15px;
    }
    
    .modal-product-details h2 {
        font-size: 2rem;
        margin-bottom: 1rem;
        color: var(--dark-color);
    }
    
    .product-rating.large {
        font-size: 1.1rem;
        margin-bottom: 1.5rem;
    }
    
    .product-price.large {
        font-size: 1.5rem;
        margin: 1.5rem 0;
    }
    
    .product-features {
        margin: 1.5rem 0;
    }
    
    .product-features ul {
        list-style: none;
        padding: 0;
    }
    
    .product-features li {
        padding: 0.3rem 0;
        position: relative;
        padding-left: 1.5rem;
    }
    
    .product-features li:before {
        content: '✓';
        position: absolute;
        left: 0;
        color: var(--secondary-color);
        font-weight: bold;
    }
    
    .modal-actions {
        display: flex;
        gap: 1rem;
        margin-top: 2rem;
    }
    
    @media (max-width: 768px) {
        .product-modal-content {
            grid-template-columns: 1fr;
            gap: 2rem;
        }
        
        .modal-actions {
            flex-direction: column;
        }
    }
`;
document.head.appendChild(style);