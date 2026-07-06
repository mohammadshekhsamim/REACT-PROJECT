import React, { useState } from 'react';
import { Star, ShoppingCart, Check } from 'lucide-react';

export default function ProductCard({ product, onAddToCart }) {
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<Star key={i} size={14} className="star-filled" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<Star key={i} size={14} className="star-half" />);
      } else {
        stars.push(<Star key={i} size={14} className="star-empty" />);
      }
    }
    return stars;
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        <span className="product-category-tag">{product.category}</span>
        {product.originalPrice && (
          <span className="product-sale-tag">Sale</span>
        )}
      </div>

      <div className="product-details">
        <div className="product-rating">
          <div className="stars-wrapper">{renderStars(product.rating)}</div>
          <span className="reviews-count">({product.reviewsCount})</span>
        </div>

        <h3 className="product-title">{product.name}</h3>
        
        <p className="product-desc-short">
          {product.description.length > 70 
            ? `${product.description.substring(0, 70)}...` 
            : product.description}
        </p>

        <div className="product-card-footer">
          <div className="product-price-box">
            {product.originalPrice && (
              <span className="original-price">${product.originalPrice.toFixed(2)}</span>
            )}
            <span className="current-price">${product.price.toFixed(2)}</span>
          </div>

          <button 
            className={`add-to-cart-btn ${isAdded ? 'added' : ''}`}
            onClick={handleAdd}
            disabled={isAdded}
            aria-label="Add to cart"
          >
            {isAdded ? (
              <>
                <Check size={16} /> Added
              </>
            ) : (
              <>
                <ShoppingCart size={16} /> Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
