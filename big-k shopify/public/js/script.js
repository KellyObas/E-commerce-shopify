const App = {
  currentPage: '',
  filters: {
    category: 'All Categories',
    minPrice: 0,
    maxPrice: 2000,
    minRating: 0,
    searchQuery: ''
  },

  init() {
    this.currentPage = this.getCurrentPage();
    this.initializeSearch();
    this.loadPage();
  },

  getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('products.html')) return 'products';
    if (path.includes('product.html')) return 'product-detail';
    if (path.includes('cart.html')) return 'cart';
    if (path.includes('checkout.html')) return 'checkout';
    if (path.includes('auth.html')) return 'auth';
    return 'home';
  },

  loadPage() {
    switch (this.currentPage) {
      case 'home':
        this.renderFeaturedProducts();
        break;
      case 'products':
        this.initializeFilters();
        this.renderFilteredProducts();
        break;
      case 'product-detail':
        this.renderProductDetail();
        break;
      case 'cart':
        this.renderCart();
        break;
      case 'checkout':
        this.renderCheckout();
        this.initializeCheckoutForm();
        break;
      case 'auth':
        this.initializeAuthForms();
        break;
    }
  },

  initializeSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');

    if (searchInput && searchBtn) {
      const performSearch = () => {
        const query = searchInput.value.trim();
        if (query) {
          window.location.href = `products.html?search=${encodeURIComponent(query)}`;
        }
      };

      searchBtn.addEventListener('click', performSearch);
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          performSearch();
        }
      });
    }
  },

  initializeFilters() {
    const urlParams = new URLSearchParams(window.location.search);

    if (urlParams.has('category')) {
      this.filters.category = urlParams.get('category');
    }
    if (urlParams.has('search')) {
      this.filters.searchQuery = urlParams.get('search');
    }

    const categoryRadios = document.querySelectorAll('input[name="category"]');
    categoryRadios.forEach(radio => {
      if (radio.value === this.filters.category) {
        radio.checked = true;
      }
      radio.addEventListener('change', (e) => {
        this.filters.category = e.target.value;
        this.renderFilteredProducts();
      });
    });

    const priceRange = document.getElementById('priceRange');
    const priceDisplay = document.getElementById('priceDisplay');
    if (priceRange) {
      priceRange.addEventListener('input', (e) => {
        this.filters.maxPrice = parseInt(e.target.value);
        if (priceDisplay) {
          priceDisplay.textContent = `$${this.filters.maxPrice}`;
        }
        this.renderFilteredProducts();
      });
    }

    const ratingFilters = document.querySelectorAll('input[name="rating"]');
    ratingFilters.forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.filters.minRating = parseFloat(e.target.value);
        this.renderFilteredProducts();
      });
    });
  },

  getFilteredProducts() {
    return products.filter(product => {
      const matchesCategory = this.filters.category === 'All Categories' ||
                            product.category === this.filters.category;
      const matchesPrice = product.price >= this.filters.minPrice &&
                          product.price <= this.filters.maxPrice;
      const matchesRating = product.rating >= this.filters.minRating;
      const matchesSearch = !this.filters.searchQuery ||
                           product.name.toLowerCase().includes(this.filters.searchQuery.toLowerCase()) ||
                           product.description.toLowerCase().includes(this.filters.searchQuery.toLowerCase()) ||
                           product.category.toLowerCase().includes(this.filters.searchQuery.toLowerCase());

      return matchesCategory && matchesPrice && matchesRating && matchesSearch;
    });
  },

  renderFeaturedProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const featuredProducts = products.slice(0, 8);
    grid.innerHTML = featuredProducts.map(product => this.createProductCard(product)).join('');
    this.attachProductCardListeners();
  },

  renderFilteredProducts() {
    const grid = document.getElementById('productsGrid');
    const resultsCount = document.getElementById('resultsCount');

    if (!grid) return;

    const filteredProducts = this.getFilteredProducts();

    if (resultsCount) {
      resultsCount.textContent = `${filteredProducts.length} Products Found`;
    }

    if (filteredProducts.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px;">
          <h3 style="font-size: 1.5rem; margin-bottom: 10px; color: var(--text-dark);">No Products Found</h3>
          <p style="color: var(--text-light);">Try adjusting your filters or search query.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filteredProducts.map(product => this.createProductCard(product)).join('');
    this.attachProductCardListeners();
  },

  createProductCard(product) {
    const stars = this.generateStars(product.rating);
    return `
      <div class="product-card">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name}" loading="lazy">
          ${product.inStock ? '<div class="product-badge">In Stock</div>' : '<div class="product-badge" style="background: var(--danger-color);">Out of Stock</div>'}
        </div>
        <div class="product-info">
          <div class="product-category">${product.category}</div>
          <h3 class="product-name">${product.name}</h3>
          <div class="product-rating">
            <span class="stars">${stars}</span>
            <span class="reviews-count">(${product.reviews})</span>
          </div>
          <div class="product-price">$${product.price.toFixed(2)}</div>
          <div class="product-actions">
            <button class="add-to-cart-btn" data-product-id="${product.id}" ${!product.inStock ? 'disabled' : ''}>
              <span>🛒</span>
              Add to Cart
            </button>
            <a href="product.html?id=${product.id}" class="quick-view-btn" title="View Details">
              👁
            </a>
          </div>
        </div>
      </div>
    `;
  },

  generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';

    for (let i = 0; i < fullStars; i++) {
      stars += '★';
    }
    if (hasHalfStar) {
      stars += '☆';
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars += '☆';
    }

    return stars;
  },

  attachProductCardListeners() {
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
      button.addEventListener('click', (e) => {
        const productId = parseInt(e.currentTarget.dataset.productId);
        const product = products.find(p => p.id === productId);
        if (product) {
          Cart.addItem(product, 1);
        }
      });
    });
  },

  renderProductDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = products.find(p => p.id === productId);

    if (!product) {
      window.location.href = 'products.html';
      return;
    }

    document.getElementById('productName').textContent = product.name;
    document.getElementById('productCategory').textContent = product.category;
    document.getElementById('productRating').innerHTML = `
      <span class="stars">${this.generateStars(product.rating)}</span>
      <span>${product.rating}</span>
    `;
    document.getElementById('productReviews').textContent = `${product.reviews} reviews`;
    document.getElementById('productPrice').textContent = `$${product.price.toFixed(2)}`;
    document.getElementById('productImage').src = product.image;
    document.getElementById('productImage').alt = product.name;
    document.getElementById('productDescription').textContent = product.description;

    const featuresList = document.getElementById('productFeatures');
    featuresList.innerHTML = product.features.map(feature => `<li>${feature}</li>`).join('');

    const quantityInput = document.getElementById('quantity');
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const addToCartBtn = document.getElementById('addToCartBtn');

    decreaseBtn.addEventListener('click', () => {
      const currentValue = parseInt(quantityInput.value);
      if (currentValue > 1) {
        quantityInput.value = currentValue - 1;
      }
    });

    increaseBtn.addEventListener('click', () => {
      const currentValue = parseInt(quantityInput.value);
      quantityInput.value = currentValue + 1;
    });

    addToCartBtn.addEventListener('click', () => {
      const quantity = parseInt(quantityInput.value);
      Cart.addItem(product, quantity);
    });
  },

  renderCart() {
    const cartItems = Cart.getItems();
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCart = document.getElementById('emptyCart');
    const cartContent = document.getElementById('cartContent');

    if (cartItems.length === 0) {
      emptyCart.style.display = 'block';
      cartContent.style.display = 'none';
      return;
    }

    emptyCart.style.display = 'none';
    cartContent.style.display = 'grid';

    cartItemsContainer.innerHTML = cartItems.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="cart-item-info">
          <h3>${item.name}</h3>
          <p class="product-category">${item.category}</p>
          <div class="cart-item-price">$${item.price.toFixed(2)}</div>
          <div class="cart-item-controls">
            <div class="quantity-controls">
              <button onclick="App.updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
              <input type="number" value="${item.quantity}" min="1" readonly>
              <button onclick="App.updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-btn" onclick="App.removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
        <div>
          <strong style="font-size: 1.25rem; color: var(--primary-color);">
            $${(item.price * item.quantity).toFixed(2)}
          </strong>
        </div>
      </div>
    `).join('');

    this.updateCartSummary();
  },

  updateCartQuantity(productId, quantity) {
    Cart.updateQuantity(productId, quantity);
    this.renderCart();
  },

  removeFromCart(productId) {
    Cart.removeItem(productId);
    this.renderCart();
  },

  updateCartSummary() {
    const subtotal = Cart.getSubtotal();
    const tax = Cart.getTax();
    const shipping = Cart.getShipping();
    const total = Cart.getTotal();

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
  },

  renderCheckout() {
    const cartItems = Cart.getItems();
    const orderItems = document.getElementById('orderItems');

    if (cartItems.length === 0) {
      window.location.href = 'cart.html';
      return;
    }

    orderItems.innerHTML = cartItems.map(item => `
      <div class="order-item">
        <div class="order-item-image">
          <img src="${item.image}" alt="${item.name}">
        </div>
        <div class="order-item-details">
          <h4>${item.name}</h4>
          <p>Qty: ${item.quantity}</p>
        </div>
        <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
      </div>
    `).join('');

    const subtotal = Cart.getSubtotal();
    const tax = Cart.getTax();
    const shipping = Cart.getShipping();
    const total = Cart.getTotal();

    document.getElementById('checkoutSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkoutTax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('checkoutShipping').textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    document.getElementById('checkoutTotal').textContent = `$${total.toFixed(2)}`;
  },

  initializeCheckoutForm() {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (this.validateCheckoutForm()) {
        Cart.clear();
        Cart.showNotification('success', 'Order Placed!', 'Thank you for your purchase. Your order has been confirmed.');

        setTimeout(() => {
          window.location.href = 'index.html';
        }, 2000);
      }
    });
  },

  validateCheckoutForm() {
    let isValid = true;
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'zip', 'cardNumber', 'cardName', 'expiry', 'cvv'];

    requiredFields.forEach(fieldName => {
      const field = document.getElementById(fieldName);
      const errorElement = document.getElementById(`${fieldName}Error`);

      if (!field.value.trim()) {
        field.classList.add('error');
        if (errorElement) {
          errorElement.textContent = 'This field is required';
        }
        isValid = false;
      } else {
        field.classList.remove('error');
        if (errorElement) {
          errorElement.textContent = '';
        }

        if (fieldName === 'email' && !this.validateEmail(field.value)) {
          field.classList.add('error');
          if (errorElement) {
            errorElement.textContent = 'Please enter a valid email';
          }
          isValid = false;
        }

        if (fieldName === 'cardNumber' && field.value.replace(/\s/g, '').length !== 16) {
          field.classList.add('error');
          if (errorElement) {
            errorElement.textContent = 'Card number must be 16 digits';
          }
          isValid = false;
        }

        if (fieldName === 'cvv' && field.value.length !== 3) {
          field.classList.add('error');
          if (errorElement) {
            errorElement.textContent = 'CVV must be 3 digits';
          }
          isValid = false;
        }
      }
    });

    return isValid;
  },

  validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  initializeAuthForms() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
      loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        if (email && password) {
          localStorage.setItem('user', JSON.stringify({ email, loggedIn: true }));
          Cart.showNotification('success', 'Login Successful', 'Welcome back!');
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 1500);
        }
      });
    }

    if (registerForm) {
      registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        if (password !== confirmPassword) {
          Cart.showNotification('error', 'Error', 'Passwords do not match');
          return;
        }

        if (name && email && password) {
          localStorage.setItem('user', JSON.stringify({ name, email, loggedIn: true }));
          Cart.showNotification('success', 'Registration Successful', 'Welcome to our store!');
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 1500);
        }
      });
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
