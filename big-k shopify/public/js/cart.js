const Cart = {
  items: [],

  init() {
    this.loadFromStorage();
    this.updateCartCount();
  },

  loadFromStorage() {
    const savedCart = localStorage.getItem('shoppingCart');
    if (savedCart) {
      this.items = JSON.parse(savedCart);
    }
  },

  saveToStorage() {
    localStorage.setItem('shoppingCart', JSON.stringify(this.items));
    this.updateCartCount();
  },

  addItem(product, quantity = 1) {
    const existingItem = this.items.find(item => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      this.items.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        quantity: quantity
      });
    }

    this.saveToStorage();
    this.showNotification('success', 'Added to Cart', `${product.name} has been added to your cart.`);
  },

  removeItem(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.saveToStorage();
    this.showNotification('success', 'Removed', 'Item has been removed from your cart.');
  },

  updateQuantity(productId, quantity) {
    const item = this.items.find(item => item.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeItem(productId);
      } else {
        item.quantity = quantity;
        this.saveToStorage();
      }
    }
  },

  getItems() {
    return this.items;
  },

  getItemCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  },

  getSubtotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  getTax() {
    return this.getSubtotal() * 0.1;
  },

  getShipping() {
    return this.getSubtotal() > 100 ? 0 : 9.99;
  },

  getTotal() {
    return this.getSubtotal() + this.getTax() + this.getShipping();
  },

  clear() {
    this.items = [];
    this.saveToStorage();
  },

  updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const count = this.getItemCount();
    cartCountElements.forEach(element => {
      element.textContent = count;
      element.style.display = count > 0 ? 'flex' : 'none';
    });
  },

  showNotification(type, title, message) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
      existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
      <div class="notification-icon">${type === 'success' ? '✓' : '✕'}</div>
      <div class="notification-content">
        <h4>${title}</h4>
        <p>${message}</p>
      </div>
      <button class="notification-close" onclick="this.parentElement.remove()">✕</button>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      if (notification.parentElement) {
        notification.remove();
      }
    }, 3000);
  }
};

Cart.init();
