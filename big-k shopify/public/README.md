# ShopHub - Professional E-Commerce Website

A fully functional, production-ready e-commerce website built with vanilla HTML5, CSS3, and JavaScript. Features a modern, responsive design similar to Amazon with complete shopping functionality.

## Features

### Pages
- **Home Page** - Hero section with featured products grid
- **Product Listing Page** - Full catalog with advanced filtering
- **Product Details Page** - Detailed product information
- **Shopping Cart Page** - Cart management with quantity controls
- **Checkout Page** - Complete checkout flow with form validation
- **Login/Register Page** - User authentication forms

### Functionality
- **Responsive Design** - Mobile-first, works on all devices
- **Product Filtering** - Filter by category, price range, and rating
- **Real-time Search** - Search products across all attributes
- **Shopping Cart** - Add, remove, update quantities with localStorage persistence
- **Form Validation** - JavaScript validation on checkout and auth forms
- **Notifications** - Toast notifications for user feedback
- **Dynamic Rendering** - All products rendered dynamically from data

### Technical Features
- Semantic HTML5
- Modern CSS3 with Flexbox and Grid
- Vanilla JavaScript (ES6+)
- LocalStorage for cart persistence
- Clean, modular code structure
- Mobile-responsive design
- Professional UI/UX design

## File Structure

```
public/
├── index.html          # Home page
├── products.html       # Product listing page
├── product.html        # Product details page
├── cart.html          # Shopping cart
├── checkout.html      # Checkout page
├── auth.html          # Login/Register page
├── css/
│   └── style.css      # All styles
└── js/
    ├── data.js        # Product data
    ├── cart.js        # Cart management
    └── script.js      # Main application logic
```

## Usage

Simply open `index.html` in a web browser to start using the website. All pages are linked and fully functional.

### Navigation
- Use the search bar to find products
- Browse by category using the categories dropdown
- Filter products on the products page
- Add items to cart from any product card or detail page
- View and manage cart items in the cart page
- Complete checkout with the checkout form

## Product Data

The website includes 20 sample products across 7 categories:
- Electronics
- Fashion
- Furniture
- Sports
- Food & Beverages
- Home & Kitchen
- Books

All product data is in `js/data.js` and can be easily customized.

## Cart Features

- Persistent cart using localStorage
- Add/remove items
- Update quantities
- Automatic price calculations
- Tax calculation (10%)
- Free shipping on orders over $100

## Browser Support

Works on all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## Customization

### Colors
All colors are defined as CSS variables in `style.css`:
- `--primary-color` - Main brand color (orange)
- `--secondary-color` - Secondary color (blue)
- `--accent-color` - Accent color

### Products
Edit `js/data.js` to add, remove, or modify products.

### Styling
All styles are in `css/style.css` with clear organization and comments.

## Performance

- Lazy loading images
- Optimized CSS
- Minimal JavaScript
- Fast page loads
- Smooth animations

## Design Features

- Professional color palette
- Clean typography
- Consistent spacing (8px system)
- Smooth transitions
- Hover effects
- Modern card-based layouts
- Clear visual hierarchy

---

Built with attention to detail and best practices for a production-quality e-commerce experience.
