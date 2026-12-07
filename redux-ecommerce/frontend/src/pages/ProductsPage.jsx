import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  SlidersHorizontal,
  Search,
  RotateCcw,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../app/hooks.js';
import {
  fetchProducts,
  fetchCategories,
  selectFilteredAndSortedProducts,
  selectProductsStatus,
  selectProductsError,
  selectCategories,
  selectProductFilters,
  setSearchTerm,
  setSelectedCategory,
  setMaxPrice,
  setSortBy,
  resetFilters,
} from '../features/products/productsSlice.js';
import ProductGrid from '../components/products/ProductGrid.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';

export const ProductsPage = () => {
  const dispatch = useAppDispatch();
  const [searchParams] = useSearchParams();

  const products = useAppSelector(selectFilteredAndSortedProducts);
  const status = useAppSelector(selectProductsStatus);
  const error = useAppSelector(selectProductsError);
  const categories = useAppSelector(selectCategories);
  const filters = useAppSelector(selectProductFilters);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
      dispatch(fetchCategories());
    }
  }, [status, dispatch]);

  useEffect(() => {
    const catQuery = searchParams.get('category');
    const searchParam = searchParams.get('search');
    if (catQuery) {
      dispatch(setSelectedCategory(catQuery));
    }
    if (searchParam) {
      dispatch(setSearchTerm(searchParam));
    }
  }, [searchParams, dispatch]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const totalPages = Math.ceil(products.length / itemsPerPage) || 1;
  const paginatedProducts = products.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleReset = () => {
    dispatch(resetFilters());
    setCurrentPage(1);
  };

  return (
    <div className="container">
      <Breadcrumbs items={[{ label: 'Archive Catalog', path: '/products' }]} />

      {/* Editorial Catalog Masthead */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '2rem',
          paddingBottom: '1.25rem',
          borderBottom: '1px solid var(--border-light)',
        }}
      >
        <div>
          <span className="editorial-kicker">ARCHIVE INDEX</span>
          <h1 className="editorial-title" style={{ fontSize: '2.15rem', marginTop: '0.2rem' }}>
            Curated Pieces
          </h1>
          <p className="font-mono" style={{ color: 'var(--text-muted)', fontSize: '0.78rem', marginTop: '0.3rem' }}>
            SHOWING {products.length} {products.length === 1 ? 'PIECE' : 'PIECES'} · PAGE {currentPage} OF {totalPages}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
          className="btn btn-secondary mobile-filter-btn"
          style={{ display: 'none' }}
        >
          <SlidersHorizontal size={16} />
          <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filters & Sort'}</span>
        </button>
      </div>

      {/* Error state with retry */}
      {status === 'failed' && (
        <div
          style={{
            backgroundColor: 'var(--danger-bg)',
            color: 'var(--danger-text)',
            border: '1px solid var(--danger-border)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '2rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <AlertCircle size={24} />
            <div>
              <p style={{ fontWeight: 700 }}>Unable to retrieve catalogue</p>
              <p style={{ fontSize: '0.85rem' }}>{error || 'Connection interrupted while fetching products'}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => dispatch(fetchProducts())}
            className="btn btn-sm btn-primary"
          >
            Retry Request
          </button>
        </div>
      )}

      {/* Main Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '275px 1fr',
          gap: '2.25rem',
          alignItems: 'start',
        }}
        className="catalog-layout"
      >
        {/* Filters Sidebar */}
        <aside
          className={`filters-sidebar ${mobileFiltersOpen ? 'open' : ''}`}
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.5rem',
            boxShadow: 'var(--shadow-sm)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
            <h3 className="editorial-title" style={{ fontSize: '1.15rem' }}>
              Refine Archive
            </h3>
            <button
              type="button"
              onClick={handleReset}
              className="btn btn-secondary btn-sm"
              style={{ padding: '0.3rem 0.65rem', fontSize: '0.75rem' }}
              title="Reset all filters"
            >
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
          </div>

          <div>
            <label className="form-label" htmlFor="catalog-search-input">Search Keywords</label>
            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: '0.8rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                }}
              />
              <input
                id="catalog-search-input"
                type="text"
                placeholder="Title, material, model..."
                value={filters.searchTerm}
                onChange={(e) => dispatch(setSearchTerm(e.target.value))}
                className="form-input"
                style={{ paddingLeft: '2.3rem', fontSize: '0.86rem' }}
              />
            </div>
          </div>

          <div>
            <label className="form-label">Department</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <button
                type="button"
                onClick={() => dispatch(setSelectedCategory('all'))}
                style={{
                  textAlign: 'left',
                  padding: '0.5rem 0.75rem',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.86rem',
                  fontWeight: filters.selectedCategory === 'all' ? 700 : 500,
                  backgroundColor: filters.selectedCategory === 'all' ? 'var(--primary-600)' : 'transparent',
                  color: filters.selectedCategory === 'all' ? '#fffdf8' : 'var(--text-secondary)',
                  border: '1px solid',
                  borderColor: filters.selectedCategory === 'all' ? 'var(--primary-600)' : 'transparent',
                  transition: 'all 0.15s ease',
                }}
              >
                All Departments
              </button>
              {categories.map((cat) => {
                const isSelected = filters.selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => dispatch(setSelectedCategory(cat))}
                    style={{
                      textAlign: 'left',
                      padding: '0.5rem 0.75rem',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.86rem',
                      fontWeight: isSelected ? 700 : 500,
                      textTransform: 'capitalize',
                      backgroundColor: isSelected ? 'var(--primary-600)' : 'transparent',
                      color: isSelected ? '#fffdf8' : 'var(--text-secondary)',
                      border: '1px solid',
                      borderColor: isSelected ? 'var(--primary-600)' : 'transparent',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="form-label" htmlFor="catalog-sort-select">Sort Order</label>
            <select
              id="catalog-sort-select"
              value={filters.sortBy}
              onChange={(e) => dispatch(setSortBy(e.target.value))}
              className="form-select"
              style={{ fontSize: '0.86rem' }}
            >
              <option value="featured">Featured Order</option>
              <option value="price-asc">Valuation: Low to High</option>
              <option value="price-desc">Valuation: High to Low</option>
              <option value="rating-desc">Highest Patron Rating</option>
              <option value="name-asc">Alphabetical: A - Z</option>
              <option value="name-desc">Alphabetical: Z - A</option>
            </select>
          </div>

          <div>
            <label className="form-label" htmlFor="catalog-price-range">
              Max Price: <span className="font-mono">₹{filters.maxPrice.toLocaleString('en-IN')}</span>
            </label>
            <input
              id="catalog-price-range"
              type="range"
              min="0"
              max="100000"
              step="500"
              value={filters.maxPrice}
              onChange={(e) => dispatch(setMaxPrice(e.target.value))}
              style={{ width: '100%', accentColor: 'var(--primary-600)', cursor: 'pointer' }}
            />
            <div className="font-mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              <span>₹0</span>
              <span>₹50,000</span>
              <span>₹1,00,000</span>
            </div>
          </div>
        </aside>

        {/* Product Grid Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <ProductGrid
            products={paginatedProducts}
            loading={status === 'loading'}
            skeletonCount={8}
            onResetFilters={handleReset}
          />

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                marginTop: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="btn btn-secondary btn-sm"
                aria-label="Previous page"
              >
                <ChevronLeft size={16} />
                <span>Previous</span>
              </button>

              <div style={{ display: 'flex', gap: '0.35rem' }}>
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pageNum = idx + 1;
                  const isActive = currentPage === pageNum;

                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => setCurrentPage(pageNum)}
                      className={`btn btn-sm font-mono ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                      style={{
                        minWidth: '36px',
                        height: '36px',
                        padding: 0,
                      }}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="btn btn-secondary btn-sm"
                aria-label="Next page"
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .catalog-layout {
            grid-template-columns: 1fr !important;
          }
          .mobile-filter-btn {
            display: inline-flex !important;
          }
          .filters-sidebar {
            display: none !important;
          }
          .filters-sidebar.open {
            display: flex !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductsPage;
