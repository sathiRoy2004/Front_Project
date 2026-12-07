import React, { forwardRef } from 'react';
import { Search, X } from 'lucide-react';
import './SearchBar.css';

const SearchBar = forwardRef(({ searchQuery, setSearchQuery }, ref) => {
  return (
    <div className="search-container">
      <div className="search-input-wrapper">
        <Search className="search-icon" size={18} />
        <input
          ref={ref}
          type="text"
          className="search-input form-control"
          placeholder="Filter by title, author, topic, or tag..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          aria-label="Filter articles"
        />
        {searchQuery && (
          <button
            type="button"
            className="search-clear-btn"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
          >
            <X size={15} />
          </button>
        )}
      </div>
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
