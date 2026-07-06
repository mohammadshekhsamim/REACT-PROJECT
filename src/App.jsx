import React, { useState, useEffect } from 'react';
import { products } from './data/products';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Filters from './components/Filters';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  // Navigation & Cart States
  const [currentPage, setCurrentPage] = useState('shop');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('vogue_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [maxPrice, setMaxPrice] = useState(300);
  const [sortBy, setSortBy] = useState('default');

  // Toast System State
  const [toasts, setToasts] = useState([]);

  // Sync Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem('vogue_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Toast Handler
  const showToast = (message) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Add Item to Cart
  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);
      if (existingItem) {
        showToast(`Increased quantity of ${product.name}`);
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      showToast(`Added ${product.name} to cart`);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // Update Cart Quantity
  const handleUpdateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  // Remove Item from Cart
  const handleRemoveItem = (productId) => {
    setCartItems((prev) => prev.filter((item) => item.id !== productId));
  };

  // Clear Cart
  const handleClearCart = () => {
    setCartItems([]);
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setMaxPrice(300);
    setSortBy('default');
    showToast('Filters cleared');
  };

  // Filter & Sort Logic
  const filteredProducts = products
    .filter((product) => {
      // Category Filter
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      // Price Filter
      if (product.price > maxPrice) {
        return false;
      }
      // Search Filter
      if (
        searchQuery &&
        !product.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !product.description.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') {
        return a.price - b.price;
      }
      if (sortBy === 'price-desc') {
        return b.price - a.price;
      }
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      return 0; // default (featured / unsorted)
    });

  // Action to scroll to shop area from Hero CTA
  const scrollToShop = () => {
    setCurrentPage('shop');
    setTimeout(() => {
      const element = document.getElementById('shop-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="app-container">
      {/* Toast Notifications */}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div key={toast.id} className="toast">
            <span className="toast-success-icon">✓</span>
            <span>{toast.message}</span>
          </div>
        ))}
      </div>

      {/* Navbar */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        cartItemsCount={totalCartCount}
        onCartToggle={() => setIsCartOpen(true)}
      />

      {/* Pages Router */}
      <main className="main-content">
        {currentPage === 'shop' && (
          <>
            <Hero onExploreClick={scrollToShop} />
            <div id="shop-section" className="container">
              <Filters
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onReset={handleResetFilters}
              />
              <ProductGrid
                products={filteredProducts}
                onAddToCart={handleAddToCart}
                onClearFilters={handleResetFilters}
              />
            </div>
          </>
        )}

        {currentPage === 'about' && <About />}

        {currentPage === 'contact' && <Contact onShowToast={showToast} />}
      </main>

      {/* Shopping Cart Drawer overlay */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onShowToast={showToast}
      />

      {/* Footer */}
      <Footer setCurrentPage={setCurrentPage} onShowToast={showToast} />
    </div>
  );
}
