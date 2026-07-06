import React from 'react';
import { Search, SlidersHorizontal, RotateCcw } from 'lucide-react';

export default function Filters({
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
  maxPrice,
  setMaxPrice,
  sortBy,
  setSortBy,
  onReset
}) {
  const categories = ['All', 'Men', 'Women', 'Kids'];

  return (
    <div className="filters-wrapper">
      {/* Search and Sort Header */}
      <div className="filters-header">
        <div className="search-box">
          <Search className="search-icon" size={18} />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="sort-box">
          <label htmlFor="sort-select">Sort by</label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>
      </div>

      {/* Main Filter Toolbar */}
      <div className="filters-toolbar">
        {/* Category Selector */}
        <div className="filter-group">
          <span className="filter-title">Category</span>
          <div className="category-buttons">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Price Slider */}
        <div className="filter-group price-filter-group">
          <div className="price-header">
            <span className="filter-title">Max Price</span>
            <span className="price-value">${maxPrice}</span>
          </div>
          <input
            type="range"
            min="0"
            max="300"
            step="10"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="price-slider"
          />
          <div className="price-range-labels">
            <span>$0</span>
            <span>$300</span>
          </div>
        </div>

        {/* Reset Filters button */}
        <button className="reset-filters-btn" onClick={onReset}>
          <RotateCcw size={14} /> Reset Filters
        </button>
      </div>
    </div>
  );
}
