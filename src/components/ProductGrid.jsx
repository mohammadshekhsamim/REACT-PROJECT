import React from 'react';
import ProductCard from './ProductCard';
import { ShoppingBag } from 'lucide-react';

export default function ProductGrid({ products, onAddToCart, onClearFilters }) {
  if (products.length === 0) {
    return (
      <div className="no-products-container">
        <div className="no-products-icon">
          <ShoppingBag size={48} />
        </div>
        <h2>No Products Found</h2>
        <p>We couldn't find any clothing matching your criteria. Try adjusting your filters or search terms.</p>
        <button className="btn-primary" onClick={onClearFilters}>
          Clear All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="product-grid-container">
      <div className="product-grid-count">
        Showing <span>{products.length}</span> {products.length === 1 ? 'product' : 'products'}
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </div>
  );
}
