# ReissWear - Cloth Rental Website

A high-fidelity prototype for a premium cloth rental business built with HTML, CSS, and JavaScript.

## Features

### 🏠 Home Page
- Hero section with gradient background and call-to-action
- Product grid displaying all available clothing items
- Filter tabs to view all products, women's collection, or men's collection
- Responsive product cards with images, names, prices, and "Add to Cart" buttons

### 👗 Women's Collection
- Dedicated page for women's clothing
- Displays products from `assets/females/` directory
- Same card structure and functionality as home page

### 🤵 Men's Collection
- Dedicated page for men's clothing
- Displays products from `assets/males/` directory
- Same card structure and functionality as home page

### 🛒 Shopping Cart
- View all items added to cart
- Display product images, names, and prices
- Calculate subtotal, service fee, and total price
- Remove items from cart
- Checkout functionality with payment options

### 🔐 Authentication
- Login and registration system
- User data stored in localStorage
- Login required to add items to cart
- Login required to proceed to checkout
- Logout functionality

### 💳 Checkout
- Modal popup with order summary
- Payment method selection:
  - PayPal
  - Airtel Money
  - Mpamba
- Simulated payment processing
- Cart cleared after successful payment

## Technical Features

- **Dynamic Product Loading**: Products are generated from JavaScript arrays
- **localStorage Integration**: 
  - User authentication state
  - Shopping cart data (per user)
  - User credentials
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional design with smooth animations
- **No Backend Required**: Fully functional front-end prototype

## Setup Instructions

1. **Create Asset Folders**:
   ```
   assets/
   ├── females/
   │   ├── dress1.jpg
   │   ├── dress2.jpg
   │   ├── dress3.jpg
   │   ├── dress4.jpg
   │   ├── dress5.jpg
   │   ├── dress6.jpg
   │   ├── dress7.jpg
   │   └── dress8.jpg
   └── males/
       ├── suit1.jpg
       ├── suit2.jpg
       ├── suit3.jpg
       ├── suit4.jpg
       ├── suit5.jpg
       ├── suit6.jpg
       ├── suit7.jpg
       └── suit8.jpg
   ```

2. **Add Product Images**:
   - Place women's clothing images in `assets/females/`
   - Place men's clothing images in `assets/males/`
   - Images will automatically be displayed in the product grid
   - If images are missing, placeholder SVGs will be shown

3. **Open the Website**:
   - Simply open `index.html` in a web browser
   - No server required - runs entirely in the browser

## File Structure

```
cloth-rental-website/
├── index.html          # Home page
├── women.html          # Women's collection page
├── men.html            # Men's collection page
├── cart.html           # Shopping cart page
├── styles.css          # All CSS styling
├── products.js         # Product data and loading logic
├── auth.js             # Authentication functionality
├── cart.js             # Shopping cart functionality
├── checkout.js         # Checkout and payment logic
├── main.js             # Main page specific scripts
├── README.md           # This file
└── assets/
    ├── females/        # Women's clothing images
    └── males/          # Men's clothing images
```

## Usage Guide

### For Visitors (Not Logged In)
- Browse all product pages
- View product details
- Cannot add items to cart (will be prompted to login)

### For Registered Users
1. Click "Login" in the navigation bar
2. Register a new account or login with existing credentials
3. Browse products and add items to cart
4. View cart and proceed to checkout
5. Select payment method and confirm payment
6. Cart is cleared after successful payment

### Test Accounts
Since this is a prototype, you can create any username/password combination. The data is stored in your browser's localStorage.

## Customization

### Adding More Products
Edit `products.js` and add items to the `femaleProducts` or `maleProducts` arrays:

```javascript
{ 
    id: 17, 
    name: 'Product Name', 
    price: 99.99, 
    image: 'assets/females/image.jpg', 
    category: 'women' 
}
```

### Changing Colors/Styling
Edit `styles.css` to customize:
- Color scheme
- Fonts
- Layout
- Animations

### Modifying Payment Options
Edit `cart.html` and `checkout.js` to add or remove payment methods.

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Any modern browser with JavaScript enabled

## Notes

- This is a **front-end prototype only**
- No actual payment processing occurs
- No backend server or database
- All data is stored in browser's localStorage
- Clearing browser data will reset all user accounts and carts

## Future Enhancements

For a production version, consider:
- Backend API integration
- Real payment gateway integration
- Database for user accounts and products
- Product search functionality
- User profile and order history
- Admin panel for managing products
- Email notifications
- Product reviews and ratings
- Wishlist functionality

## License

This is a prototype project for demonstration purposes.

---

**Enjoy exploring LuxeRent!** 🎉
