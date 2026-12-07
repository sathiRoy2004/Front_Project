import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ShoppingBag,
  Zap,
  ShieldCheck,
  Truck,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Heart,
  Star,
  MapPin,
  MessageSquarePlus,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppDispatch, useAppSelector } from '../app/hooks.js';
import {
  fetchProductById,
  clearCurrentProduct,
  selectCurrentProduct,
  selectCurrentProductStatus,
  selectCurrentProductError,
  selectAllProducts,
  fetchProducts,
} from '../features/products/productsSlice.js';
import { addToCart } from '../features/cart/cartSlice.js';
import {
  toggleWishlist,
  addRecentlyViewed,
  selectWishlist,
  selectRecentlyViewed,
} from '../features/preferences/preferencesSlice.js';
import { selectCurrentUser } from '../features/auth/authSlice.js';
import { storageService } from '../services/storageService.js';
import PriceDisplay from '../components/common/PriceDisplay.jsx';
import RatingStars from '../components/common/RatingStars.jsx';
import QuantitySelector from '../components/common/QuantitySelector.jsx';
import Breadcrumbs from '../components/common/Breadcrumbs.jsx';
import ProductCard from '../components/products/ProductCard.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import { soundEffects } from '../utils/soundEffects.js';

export const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const product = useAppSelector(selectCurrentProduct);
  const status = useAppSelector(selectCurrentProductStatus);
  const error = useAppSelector(selectCurrentProductError);
  const allProducts = useAppSelector(selectAllProducts);
  const wishlist = useAppSelector(selectWishlist);
  const recentlyViewed = useAppSelector(selectRecentlyViewed);
  const currentUser = useAppSelector(selectCurrentUser);

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [pincode, setPincode] = useState('');
  const [deliveryEstimate, setDeliveryEstimate] = useState(null);

  // Reviews State
  const [reviews, setReviews] = useState([]);
  const [reviewForm, setReviewForm] = useState({ title: '', comment: '', rating: 5 });

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
      if (allProducts.length === 0) {
        dispatch(fetchProducts());
      }
      setReviews(storageService.getProductReviews(id));
    }
    return () => {
      dispatch(clearCurrentProduct());
    };
  }, [id, dispatch]);

  useEffect(() => {
    if (product) {
      dispatch(addRecentlyViewed(product));
      // Initialize default variant based on category
      if (product.category?.includes('clothing')) {
        setSelectedVariant('M (Standard Fit)');
      } else if (product.category === 'jewelery') {
        setSelectedVariant('Certified Hallmarked Finish');
      } else {
        setSelectedVariant('2-Year India Warranty');
      }
    }
  }, [product, dispatch]);

  const getVariantsForProduct = (cat = '') => {
    if (cat.includes('clothing')) {
      return ['S', 'M (Standard Fit)', 'L', 'XL'];
    }
    if (cat === 'jewelery') {
      return ['Standard Size', 'Gift Box Presentation', 'Certified Hallmarked Finish'];
    }
    return ['Standard Edition', '2-Year India Warranty'];
  };

  const isWishlisted = product ? wishlist.some((item) => item.id === product.id) : false;

  const handleAddToCart = () => {
    if (!product) return;
    dispatch(addToCart({ product, quantity, variant: selectedVariant }));
    setAdded(true);
    toast.success(`Added ${quantity} item(s) to your bag.`);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleBuyNow = () => {
    if (!product) return;
    dispatch(addToCart({ product, quantity, variant: selectedVariant }));
    navigate('/checkout');
  };

  const handleWishlist = () => {
    if (!product) return;
    soundEffects.playSelectClick();
    dispatch(toggleWishlist(product));
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist');
  };

  const handleCheckPincode = (e) => {
    e.preventDefault();
    const cleaned = pincode.replace(/\D/g, '');
    if (cleaned.length !== 6) {
      toast.error('Please enter a valid 6-digit Indian PIN code');
      return;
    }
    const metroPrefixes = ['11', '40', '56', '60', '50', '70', '41'];
    const isMetro = metroPrefixes.some((p) => cleaned.startsWith(p));
    setDeliveryEstimate({
      pincode: cleaned,
      days: isMetro ? '1–2 Business Days (Express Air)' : '3–4 Business Days (Insured Surface)',
    });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewForm.comment.trim()) {
      toast.error('Please write your review comment');
      return;
    }
    const updated = storageService.addProductReview(id, {
      author: currentUser?.name || 'Patron Guest',
      city: 'India',
      rating: reviewForm.rating,
      title: reviewForm.title || 'Verified Purchase',
      comment: reviewForm.comment,
    });
    setReviews(updated);
    setReviewForm({ title: '', comment: '', rating: 5 });
    toast.success('Review published to ledger.');
  };

  if (status === 'loading') {
    return (
      <div className="container" style={{ padding: '3rem 1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
          <div className="skeleton" style={{ height: '440px', borderRadius: 'var(--radius-xl)' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="skeleton" style={{ width: '30%', height: '24px' }} />
            <div className="skeleton" style={{ width: '85%', height: '36px' }} />
            <div className="skeleton" style={{ width: '40%', height: '28px' }} />
            <div className="skeleton" style={{ width: '100%', height: '120px' }} />
            <div className="skeleton" style={{ width: '60%', height: '48px', borderRadius: 'var(--radius-md)' }} />
          </div>
        </div>
      </div>
    );
  }

  if (status === 'failed' || (!product && status === 'succeeded')) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <div
          style={{
            maxWidth: '500px',
            margin: '0 auto',
            backgroundColor: 'var(--bg-surface)',
            padding: '2.5rem',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-light)',
          }}
        >
          <AlertCircle size={44} color="var(--danger-text)" style={{ margin: '0 auto 1rem' }} />
          <h2 className="editorial-title" style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>
            Piece Not Found
          </h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            {error || "The requested item doesn't exist or is currently unavailable."}
          </p>
          <Link to="/products" className="btn btn-primary">
            <ArrowLeft size={16} /> Return to Archive
          </Link>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const variants = getVariantsForProduct(product.category);
  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);
  const recentOthers = recentlyViewed.filter((item) => item.id !== product.id).slice(0, 4);

  return (
    <div className="container" style={{ paddingBottom: '3.5rem' }}>
      <Breadcrumbs
        items={[
          { label: 'Archive Catalog', path: '/products' },
          { label: product.category, path: `/products?category=${product.category}` },
          { label: product.title },
        ]}
      />

      {/* Main Product Showcase */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3.25rem',
          backgroundColor: 'var(--bg-surface)',
          padding: '2.5rem',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--border-medium)',
          boxShadow: 'var(--shadow-md)',
          marginBottom: '3.5rem',
        }}
        className="product-detail-card"
      >
        {/* Left: Gallery Matte */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            padding: '2.25rem',
            border: '1px solid var(--border-light)',
            minHeight: '420px',
            maxHeight: '540px',
            position: 'relative',
          }}
        >
          <SafeImage
            src={product.image}
            alt={product.title}
            category={product.category}
            style={{
              maxHeight: '400px',
              maxWidth: '100%',
              objectFit: 'contain',
            }}
          />
          <button
            type="button"
            onClick={handleWishlist}
            className="btn btn-secondary btn-sm"
            style={{
              position: 'absolute',
              top: '1rem',
              right: '1rem',
              color: isWishlisted ? 'var(--accent-copper)' : 'var(--text-secondary)',
              borderColor: isWishlisted ? 'var(--accent-copper)' : 'var(--border-medium)',
            }}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
          >
            <Heart size={15} fill={isWishlisted ? 'currentColor' : 'none'} />
            <span>{isWishlisted ? 'Saved' : 'Save'}</span>
          </button>
        </div>

        {/* Right: Editorial Details & Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <span className="badge badge-primary">{product.category}</span>
              <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                LOT № {String(product.id).padStart(3, '0')}
              </span>
            </div>
            <h1
              className="editorial-title"
              style={{
                fontSize: 'clamp(1.55rem, 3vw, 2.1rem)',
                lineHeight: 1.25,
                marginBottom: '0.8rem',
              }}
            >
              {product.title}
            </h1>
            <RatingStars rate={product.rating?.rate} count={product.rating?.count} size={17} />
          </div>

          <div
            style={{
              padding: '1rem 0',
              borderTop: '1px solid var(--border-light)',
              borderBottom: '1px solid var(--border-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <PriceDisplay price={product.price} size="xl" />
              <p className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                Inclusive of archival handling · 5% GST calculated at bag
              </p>
            </div>
            <span className="badge badge-success" style={{ gap: '0.3rem', padding: '0.3rem 0.7rem' }}>
              <CheckCircle2 size={14} /> In Stock · Ready to Dispatch
            </span>
          </div>

          <div>
            <h3 className="editorial-kicker" style={{ marginBottom: '0.4rem' }}>
              SPECIFICATIONS & NOTES
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.65 }}>
              {product.description}
            </p>
          </div>

          {/* Interactive Variant / Size Selector */}
          <div>
            <span style={{ display: 'block', fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
              Select Edition / Fit:
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {variants.map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => {
                    soundEffects.playSelectClick();
                    setSelectedVariant(v);
                  }}
                  className={`btn btn-sm ${selectedVariant === v ? 'btn-primary' : 'btn-secondary'}`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Action Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                Quantity:
              </span>
              <QuantitySelector quantity={quantity} onChange={setQuantity} min={1} max={20} />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', paddingTop: '0.25rem' }}>
              <button
                type="button"
                onClick={handleAddToCart}
                className="btn btn-primary btn-lg"
                style={{ flex: '1 1 200px' }}
              >
                <ShoppingBag size={17} />
                <span>{added ? 'Added to Bag' : 'Add to Cart'}</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="btn btn-accent btn-lg"
                style={{ flex: '1 1 160px' }}
              >
                <Zap size={17} />
                <span>Instant Checkout</span>
              </button>
            </div>
          </div>

          {/* Interactive Pincode Delivery Estimator */}
          <form
            onSubmit={handleCheckPincode}
            style={{
              padding: '0.9rem 1rem',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.55rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              <MapPin size={15} color="var(--accent-copper)" />
              <span>Check Dispatch Timeline by Indian PIN Code</span>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                placeholder="Enter 6-digit PIN (e.g. 400001)"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                maxLength={6}
                className="form-input font-mono"
                style={{ flex: 1, padding: '0.45rem 0.75rem', fontSize: '0.84rem' }}
              />
              <button type="submit" className="btn btn-secondary btn-sm">
                Check
              </button>
            </div>
            {deliveryEstimate && (
              <p className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--success-text)', fontWeight: 600 }}>
                Dispatch to {deliveryEstimate.pincode}: Estimated {deliveryEstimate.days}
              </p>
            )}
          </form>

          {/* Guarantees Box */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
              gap: '0.75rem',
              padding: '0.9rem 1rem',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <Truck size={15} color="var(--primary-600)" />
              <span>Free courier over ₹999</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <RotateCcw size={15} color="var(--primary-600)" />
              <span>30-day archive returns</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <ShieldCheck size={15} color="var(--primary-600)" />
              <span>Verified authentic piece</span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Verified Patron Reviews Section */}
      <section
        className="card"
        style={{
          padding: '2.25rem',
          borderRadius: 'var(--radius-xl)',
          marginBottom: '3.5rem',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start',
          }}
        >
          {/* Existing Reviews List */}
          <div>
            <span className="editorial-kicker">PATRON LEDGER</span>
            <h2 className="editorial-title" style={{ fontSize: '1.6rem', marginTop: '0.2rem', marginBottom: '1.25rem' }}>
              Verified Buyer Notes ({reviews.length})
            </h2>

            {reviews.length === 0 ? (
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                No patron reviews recorded yet for this piece. Share your experience on the right.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {reviews.map((rev) => (
                  <div
                    key={rev.id}
                    style={{
                      padding: '1.1rem',
                      backgroundColor: 'var(--bg-subtle)',
                      border: '1px solid var(--border-light)',
                      borderRadius: 'var(--radius-lg)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                      <div style={{ display: 'flex', gap: '2px', color: '#c4841d' }}>
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} size={13} fill="#c4841d" stroke="#c4841d" />
                        ))}
                      </div>
                      <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {new Date(rev.createdAt).toLocaleDateString('en-IN')}
                      </span>
                    </div>
                    <h4 style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--text-primary)' }}>{rev.title}</h4>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginTop: '0.25rem' }}>
                      {rev.comment}
                    </p>
                    <p className="font-mono" style={{ fontSize: '0.72rem', color: 'var(--primary-600)', marginTop: '0.5rem', fontWeight: 600 }}>
                      {rev.author} · {rev.city}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Write Review Form */}
          <form
            onSubmit={handleReviewSubmit}
            style={{
              padding: '1.5rem',
              backgroundColor: 'var(--bg-subtle)',
              border: '1px solid var(--border-medium)',
              borderRadius: 'var(--radius-lg)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.9rem',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MessageSquarePlus size={18} color="var(--accent-copper)" />
              <h3 className="editorial-title" style={{ fontSize: '1.2rem' }}>
                Add Your Review
              </h3>
            </div>

            <div>
              <label className="form-label" htmlFor="review-rating">Rating</label>
              <select
                id="review-rating"
                value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                className="form-select"
              >
                <option value={5}>5 Stars — Exceptional</option>
                <option value={4}>4 Stars — Recommended</option>
                <option value={3}>3 Stars — Satisfactory</option>
                <option value={2}>2 Stars — Fair</option>
                <option value={1}>1 Star — Needs Improvement</option>
              </select>
            </div>

            <div>
              <label className="form-label" htmlFor="review-title">Headline</label>
              <input
                id="review-title"
                type="text"
                placeholder="e.g. Remarkable build quality"
                value={reviewForm.title}
                onChange={(e) => setReviewForm({ ...reviewForm, title: e.target.value })}
                className="form-input"
              />
            </div>

            <div>
              <label className="form-label" htmlFor="review-comment">Your Notes *</label>
              <textarea
                id="review-comment"
                rows={3}
                placeholder="Share quality, fit, and dispatch experience..."
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                className="form-textarea"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Publish Review
            </button>
          </form>
        </div>
      </section>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section style={{ marginBottom: recentOthers.length > 0 ? '3.5rem' : 0 }}>
          <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
            <span className="editorial-kicker">CURATED COMPANIONS</span>
            <h2 className="editorial-title" style={{ fontSize: '1.6rem', marginTop: '0.2rem', textTransform: 'capitalize' }}>
              More in {product.category}
            </h2>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Strip */}
      {recentOthers.length > 0 && (
        <section>
          <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
            <span className="editorial-kicker">RECENTLY INSPECTED</span>
            <h2 className="editorial-title" style={{ fontSize: '1.5rem', marginTop: '0.2rem' }}>
              Recently Viewed Pieces
            </h2>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {recentOthers.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      <style>{`
        @media (max-width: 640px) {
          .product-detail-card {
            padding: 1.25rem !important;
            gap: 2rem !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ProductDetailPage;
