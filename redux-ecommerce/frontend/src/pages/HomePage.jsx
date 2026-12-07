import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  TrendingUp,
  Send,
  Clock,
  Copy,
  Check,
  Star,
  ShoppingBag,
  BadgeCheck,
  Layers,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../app/hooks.js';
import {
  fetchProducts,
  selectFeaturedProducts,
  selectTrendingProducts,
  selectProductsStatus,
  setSelectedCategory,
} from '../features/products/productsSlice.js';
import { addToCart } from '../features/cart/cartSlice.js';
import { selectRecentlyViewed } from '../features/preferences/preferencesSlice.js';
import ProductGrid from '../components/products/ProductGrid.jsx';
import ProductCard from '../components/products/ProductCard.jsx';
import PriceDisplay from '../components/common/PriceDisplay.jsx';
import SafeImage from '../components/common/SafeImage.jsx';
import RatingStars from '../components/common/RatingStars.jsx';
import { soundEffects } from '../utils/soundEffects.js';
import toast from 'react-hot-toast';

const HERO_BACKDROP_SLIDES = [
  {
    id: 'slide-1',
    url: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1400&auto=format&fit=crop&q=80',
    caption: 'ARCHIVE 01 · KALA GHODA SHOWROOM, MUMBAI',
    alt: 'Sunlit retail gallery interior with curated wardrobe',
  },
  {
    id: 'slide-2',
    url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1400&auto=format&fit=crop&q=80',
    caption: 'ARCHIVE 02 · ARTISAN METALS STUDIO, JAIPUR',
    alt: 'Handcrafted fine jewellery pieces on stone tray',
  },
  {
    id: 'slide-3',
    url: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=1400&auto=format&fit=crop&q=80',
    caption: 'ARCHIVE 03 · STUDIO HARDWARE DESK, BENGALURU',
    alt: 'Minimalist workspace with display and hardware gear',
  },
  {
    id: 'slide-4',
    url: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&auto=format&fit=crop&q=80',
    caption: 'ARCHIVE 04 · TAILORED TEXTILES, NEW DELHI',
    alt: 'Natural wool and linen garments hanging on rail',
  },
];

export const HomePage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const status = useAppSelector(selectProductsStatus);
  const featuredProducts = useAppSelector(selectFeaturedProducts);
  const trendingProducts = useAppSelector(selectTrendingProducts);
  const recentlyViewed = useAppSelector(selectRecentlyViewed);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [copiedCode, setCopiedCode] = useState(false);
  const [heroSlideIdx, setHeroSlideIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 7, minutes: 42, seconds: 19 });

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Auto-advance blurred hero background photography every 5.5s
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setHeroSlideIdx((idx) => (idx + 1) % HERO_BACKDROP_SLIDES.length);
    }, 5500);
    return () => clearInterval(slideTimer);
  }, []);

  const spotlightProduct = featuredProducts[heroSlideIdx % Math.max(1, featuredProducts.length)] || featuredProducts[0] || {
    id: 1,
    title: 'Fjallraven - Foldsack No. 1 Backpack, Fits 15 Laptops',
    price: 9345.75,
    category: "men's clothing",
    image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
    rating: { rate: 3.9, count: 120 },
  };

  const handleCategoryClick = (cat) => {
    soundEffects.playSelectClick();
    dispatch(setSelectedCategory(cat));
    navigate('/products');
  };

  const handleCopyCode = () => {
    soundEffects.playSelectClick();
    navigator.clipboard.writeText('ATELIER15');
    setCopiedCode(true);
    toast.success('Code ATELIER15 copied to clipboard (15% privilege).');
    setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleQuickAddSpotlight = () => {
    soundEffects.playSelectClick();
    dispatch(addToCart({ product: spotlightProduct, quantity: 1 }));
    toast.success(`Added ${spotlightProduct.title.slice(0, 26)}... to bag`);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    soundEffects.playPaymentSuccessChime();
    toast.success('Collector Pass activated. Use code WELCOME500 for ₹500 off.', {
      duration: 4000,
    });
    setNewsletterEmail('');
  };

  const categories = [
    {
      index: 'DEPT. 01',
      name: 'Precision Electronics',
      slug: 'electronics',
      accentColor: '#e0a96d',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      description: 'Ultrawide IPS monitors, solid-state storage & peripherals',
      count: '06 PIECES',
    },
    {
      index: 'DEPT. 02',
      name: 'Fine Jewellery',
      slug: 'jewelery',
      accentColor: '#e5c17b',
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&auto=format&fit=crop&q=80',
      description: 'Handcrafted silver dragon chains & micropavé rings',
      count: '04 PIECES',
    },
    {
      index: 'DEPT. 03',
      name: 'Tailored Menswear',
      slug: "men's clothing",
      accentColor: '#87c5b2',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
      description: 'Waxed canvas packs, cotton jackets & slim essentials',
      count: '04 PIECES',
    },
    {
      index: 'DEPT. 04',
      name: 'Womenswear Edit',
      slug: "women's clothing",
      accentColor: '#e29578',
      image: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=800&auto=format&fit=crop&q=80',
      description: 'All-weather windbreakers, leather motos & knits',
      count: '06 PIECES',
    },
  ];

  const testimonials = [
    {
      name: 'Ananya Deshmukh',
      city: 'Bengaluru, Karnataka',
      orderRef: 'ORD-7410-BLR',
      rating: 5,
      comment: 'Ordered the Fjallraven Foldsack for daily studio commutes. Crisp packaging, exact INR billing, and instant GPay settlement.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    },
    {
      name: 'Rohan Mehta',
      city: 'Mumbai, Maharashtra',
      orderRef: 'ORD-3902-BOM',
      rating: 5,
      comment: 'The Acer 21.5-inch IPS display arrived ahead of schedule. Transparent GST breakdown and clean dark mode interface.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    },
    {
      name: 'Priya Iyer',
      city: 'Chennai, Tamil Nadu',
      orderRef: 'ORD-6184-MAA',
      rating: 5,
      comment: 'Purchased the Naga station chain bracelet. The RuPay card preview and verified checkout flow feel genuinely thoughtful.',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&auto=format&fit=crop&q=80',
    },
  ];

  const pillars = [
    {
      num: '01',
      title: 'Transparent INR Pricing',
      desc: 'All valuations normalized directly into Indian Rupees with clear 5% GST and shipping thresholds.',
    },
    {
      num: '02',
      title: 'Verified Provenance',
      desc: 'Every listing is sourced from our curated external catalogue with resilient offline redundancy.',
    },
    {
      num: '03',
      title: 'Instant UPI & Card Settlement',
      desc: 'Seamless compatibility with GPay, PhonePe, Paytm, RuPay, Visa, and Indian Net Banking.',
    },
    {
      num: '04',
      title: 'Complimentary Express Transit',
      desc: 'Orders over ₹999 ship free across 19,000+ Indian PIN codes with 30-day archive returns.',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4.5rem' }}>
      {/* 1. Seasonal Archive Dispatch Strip */}
      <div
        style={{
          backgroundColor: '#1b1815',
          color: '#f3ede2',
          padding: '0.6rem 0',
          borderBottom: '1px solid #2e2923',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.75rem',
            fontSize: '0.82rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <span
              className="font-mono"
              style={{
                backgroundColor: '#a85428',
                color: '#fffdf8',
                padding: '0.18rem 0.55rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.7rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
              }}
            >
              SEASONAL ARCHIVE
            </span>
            <span style={{ color: '#e5ddd0', fontWeight: 500 }}>
              15% member privilege across electronics, jewellery & apparel with UPI or RuPay.
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div
              className="font-mono"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.78rem',
                color: '#d4a853',
              }}
            >
              <Clock size={14} />
              <span>ENDS IN</span>
              <span style={{ backgroundColor: '#2a251f', padding: '2px 6px', borderRadius: '4px', border: '1px solid #3c352d' }}>
                {String(timeLeft.hours).padStart(2, '0')}h
              </span>
              :
              <span style={{ backgroundColor: '#2a251f', padding: '2px 6px', borderRadius: '4px', border: '1px solid #3c352d' }}>
                {String(timeLeft.minutes).padStart(2, '0')}m
              </span>
              :
              <span style={{ backgroundColor: '#2a251f', padding: '2px 6px', borderRadius: '4px', border: '1px solid #3c352d' }}>
                {String(timeLeft.seconds).padStart(2, '0')}s
              </span>
            </div>

            <button
              type="button"
              onClick={handleCopyCode}
              className="font-mono"
              style={{
                backgroundColor: copiedCode ? '#1e5b4d' : '#fffdf8',
                color: copiedCode ? '#fffdf8' : '#171412',
                padding: '0.26rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.74rem',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                border: '1px solid rgba(255,255,255,0.2)',
                transition: 'all 0.15s ease',
              }}
              title="Copy Privilege Code"
            >
              {copiedCode ? <Check size={12} /> : <Copy size={12} />}
              <span>{copiedCode ? 'COPIED' : 'ATELIER15'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Hero Section with Softly Blurred Editorial Photo Slideshow */}
      <section className="container">
        <div
          style={{
            position: 'relative',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border-medium)',
            boxShadow: 'var(--shadow-xl)',
            overflow: 'hidden',
            backgroundColor: '#141210',
          }}
        >
          {/* Blurred Rotating Editorial Photography Backdrop */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 0,
              overflow: 'hidden',
            }}
          >
            {HERO_BACKDROP_SLIDES.map((slide, idx) => (
              <img
                key={slide.id}
                src={slide.url}
                alt={slide.alt}
                referrerPolicy="no-referrer"
                style={{
                  position: 'absolute',
                  inset: '-16px',
                  width: 'calc(100% + 32px)',
                  height: 'calc(100% + 32px)',
                  objectFit: 'cover',
                  filter: 'blur(5px) saturate(0.95)',
                  transform: idx === heroSlideIdx ? 'scale(1.04)' : 'scale(1.09)',
                  opacity: idx === heroSlideIdx ? 0.52 : 0,
                  transition: 'opacity 1.15s ease-in-out, transform 6s ease-out',
                }}
              />
            ))}
            {/* Atmospheric Dark Editorial Scrim */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(105deg, rgba(16, 15, 13, 0.90) 0%, rgba(18, 42, 36, 0.78) 55%, rgba(23, 20, 18, 0.85) 100%)',
              }}
            />
          </div>

          {/* Foreground Masthead Bar */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.85rem 2rem',
              borderBottom: '1px solid rgba(255, 253, 248, 0.14)',
              backgroundColor: 'rgba(16, 15, 13, 0.45)',
              backdropFilter: 'blur(6px)',
              flexWrap: 'wrap',
              gap: '0.6rem',
            }}
          >
            <span className="font-mono" style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.12em', color: '#dfaf52', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <Layers size={13} /> {HERO_BACKDROP_SLIDES[heroSlideIdx].caption}
            </span>

            {/* Slide Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {HERO_BACKDROP_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setHeroSlideIdx(idx)}
                  aria-label={`Show backdrop slide ${idx + 1}`}
                  style={{
                    width: idx === heroSlideIdx ? '24px' : '8px',
                    height: '8px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: idx === heroSlideIdx ? '#dfaf52' : 'rgba(255, 253, 248, 0.35)',
                    transition: 'all 0.25s ease',
                  }}
                />
              ))}
              <button
                type="button"
                onClick={() => setHeroSlideIdx((i) => (i - 1 + HERO_BACKDROP_SLIDES.length) % HERO_BACKDROP_SLIDES.length)}
                style={{ color: '#e5ddd0', padding: '2px', display: 'inline-flex' }}
                aria-label="Previous backdrop slide"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                onClick={() => setHeroSlideIdx((i) => (i + 1) % HERO_BACKDROP_SLIDES.length)}
                style={{ color: '#e5ddd0', padding: '2px', display: 'inline-flex' }}
                aria-label="Next backdrop slide"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          {/* Asymmetric Grid Foreground */}
          <div
            className="hero-grid-layout"
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'grid',
              gridTemplateColumns: '1.25fr 0.95fr',
              alignItems: 'stretch',
            }}
          >
            {/* Left Copy Column */}
            <div
              style={{
                padding: '3rem 2.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '2rem',
                borderRight: '1px solid rgba(255, 253, 248, 0.14)',
              }}
              className="hero-left-col"
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.35rem' }}>
                <h1
                  className="editorial-title"
                  style={{
                    fontSize: 'clamp(2.45rem, 4.7vw, 3.7rem)',
                    lineHeight: 1.08,
                    color: '#fffdf8',
                  }}
                >
                  Objects of Craft,{' '}
                  <span style={{ color: '#dfaf52', fontStyle: 'italic', fontWeight: 600 }}>
                    Modern
                  </span>{' '}
                  Utility.
                </h1>

                <p
                  style={{
                    fontSize: '1.03rem',
                    lineHeight: 1.65,
                    color: '#ded7cb',
                    maxWidth: '540px',
                  }}
                >
                  A considered selection of fine jewellery, precision displays, and tailored everyday essentials. Transparent Indian Rupee pricing, instant UPI checkout, and insured doorstep dispatch across India.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', paddingTop: '0.35rem' }}>
                  <Link to="/products" className="btn btn-accent btn-lg">
                    <span>Explore Full Archive</span>
                    <ArrowRight size={17} />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleCategoryClick('electronics')}
                    className="btn btn-lg"
                    style={{
                      backgroundColor: 'rgba(255, 253, 248, 0.1)',
                      color: '#fffdf8',
                      border: '1px solid rgba(255, 253, 248, 0.28)',
                      backdropFilter: 'blur(6px)',
                    }}
                  >
                    <span>Browse Electronics</span>
                  </button>
                </div>
              </div>

              {/* Architectural 3-Cell Ledger Metrics */}
              <div
                className="hero-metrics-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  borderTop: '1px solid rgba(255, 253, 248, 0.16)',
                  paddingTop: '1.5rem',
                  gap: '1rem',
                }}
              >
                <div style={{ borderRight: '1px solid rgba(255, 253, 248, 0.16)', paddingRight: '0.75rem' }}>
                  <div className="font-mono" style={{ fontSize: '1.18rem', fontWeight: 700, color: '#fffdf8' }}>
                    4.9 / 5.0
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#c5bdb0', marginTop: '0.15rem' }}>
                    12,400+ Indian Patrons
                  </div>
                </div>

                <div style={{ borderRight: '1px solid rgba(255, 253, 248, 0.16)', paddingRight: '0.75rem' }}>
                  <div className="font-mono" style={{ fontSize: '1.18rem', fontWeight: 700, color: '#87d7c2' }}>
                    ₹999+ Free
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#c5bdb0', marginTop: '0.15rem' }}>
                    Express Pan-India Courier
                  </div>
                </div>

                <div>
                  <div className="font-mono" style={{ fontSize: '1.18rem', fontWeight: 700, color: '#dfaf52' }}>
                    UPI & Cards
                  </div>
                  <div style={{ fontSize: '0.78rem', color: '#c5bdb0', marginTop: '0.15rem' }}>
                    256-Bit Encrypted Checkout
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Live Rotating Featured Lot Card */}
            <div
              style={{
                padding: '2.25rem',
                backgroundColor: 'rgba(24, 22, 19, 0.55)',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.25rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="font-mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: '#e5ddd0', letterSpacing: '0.1em' }}>
                  LOT № {String(spotlightProduct.id).padStart(3, '0')} · EDITOR&apos;S SPOTLIGHT
                </span>
                <span className="badge badge-success">In Stock</span>
              </div>

              <Link
                to={`/products/${spotlightProduct.id}`}
                style={{
                  width: '100%',
                  height: '250px',
                  backgroundColor: '#ffffff',
                  border: '1px solid rgba(255, 253, 248, 0.25)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <SafeImage
                  src={spotlightProduct.image}
                  alt={spotlightProduct.title}
                  category={spotlightProduct.category}
                  style={{
                    maxHeight: '100%',
                    maxWidth: '100%',
                    objectFit: 'contain',
                  }}
                />
              </Link>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge" style={{ backgroundColor: 'rgba(255, 253, 248, 0.14)', color: '#fffdf8', border: '1px solid rgba(255, 253, 248, 0.2)' }}>
                    {spotlightProduct.category}
                  </span>
                  <RatingStars rate={spotlightProduct.rating?.rate} count={spotlightProduct.rating?.count} size={13} />
                </div>

                <h2 style={{ fontSize: '1.12rem', fontWeight: 700, color: '#fffdf8', lineHeight: 1.35 }}>
                  {spotlightProduct.title}
                </h2>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    paddingTop: '0.65rem',
                    borderTop: '1px solid rgba(255, 253, 248, 0.16)',
                  }}
                >
                  <div style={{ color: '#fffdf8' }}>
                    <PriceDisplay price={spotlightProduct.price} size="lg" />
                  </div>

                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                      type="button"
                      onClick={handleQuickAddSpotlight}
                      className="btn btn-sm"
                      style={{
                        backgroundColor: 'rgba(255, 253, 248, 0.14)',
                        color: '#fffdf8',
                        border: '1px solid rgba(255, 253, 248, 0.28)',
                      }}
                    >
                      <ShoppingBag size={14} />
                      <span>Add</span>
                    </button>
                    <Link to={`/products/${spotlightProduct.id}`} className="btn btn-primary btn-sm">
                      <span>Inspect</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Departments Bento Grid (01 / DEPARTMENTS) */}
      <section className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '1.75rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--border-light)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <span className="editorial-kicker">01 / DEPARTMENTS</span>
            <h2 className="editorial-title" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', marginTop: '0.25rem' }}>
              Curated Categories
            </h2>
          </div>
          <Link to="/products" className="btn btn-secondary btn-sm">
            <span>View All Departments</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat.slug}
              role="button"
              tabIndex={0}
              onClick={() => handleCategoryClick(cat.slug)}
              onKeyDown={(e) => e.key === 'Enter' && handleCategoryClick(cat.slug)}
              className="editorial-frame"
              style={{
                height: '290px',
                cursor: 'pointer',
              }}
            >
              <img
                src={cat.image}
                alt={cat.name}
                loading="lazy"
                referrerPolicy="no-referrer"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(16, 15, 13, 0.94) 0%, rgba(16, 15, 13, 0.52) 52%, rgba(16, 15, 13, 0.18) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '1.5rem',
                  color: '#fffdf8',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      color: '#f3ede2',
                      backgroundColor: 'rgba(16, 15, 13, 0.65)',
                      padding: '0.22rem 0.55rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid rgba(255, 253, 248, 0.18)',
                    }}
                  >
                    {cat.index}
                  </span>
                  <span className="font-mono" style={{ fontSize: '0.68rem', color: cat.accentColor, fontWeight: 700 }}>
                    {cat.count}
                  </span>
                </div>

                <div>
                  <h3 className="editorial-title" style={{ fontSize: '1.45rem', color: '#fffdf8', marginBottom: '0.35rem' }}>
                    {cat.name}
                  </h3>
                  <p style={{ fontSize: '0.84rem', color: '#d6cfc2', lineHeight: 1.45, marginBottom: '0.75rem' }}>
                    {cat.description}
                  </p>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: cat.accentColor,
                    }}
                  >
                    Browse Department <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Dual Feature Editorial Split */}
      <section className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
          }}
        >
          <div
            style={{
              backgroundColor: '#123c33',
              color: '#fffdf8',
              borderRadius: 'var(--radius-xl)',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '240px',
              border: '1px solid rgba(255, 253, 248, 0.12)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ maxWidth: '380px' }}>
              <span className="font-mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: '#87c5b2', letterSpacing: '0.12em' }}>
                AUDIO & DISPLAYS · SERIES 2026
              </span>
              <h3 className="editorial-title" style={{ fontSize: '1.75rem', color: '#fffdf8', marginTop: '0.45rem' }}>
                Ultra-Wide Monitors & Solid-State Drives
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#d5e6df', marginTop: '0.6rem', lineHeight: 1.55 }}>
                Studio-grade 144Hz curved panels and portable USB 3.0 storage with transparent GST invoicing.
              </p>
            </div>
            <div style={{ marginTop: '1.75rem' }}>
              <button
                type="button"
                onClick={() => handleCategoryClick('electronics')}
                className="btn btn-accent"
              >
                <span>Shop Electronics</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#4e2414',
              color: '#fffdf8',
              borderRadius: 'var(--radius-xl)',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              minHeight: '240px',
              border: '1px solid rgba(255, 253, 248, 0.12)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ maxWidth: '380px' }}>
              <span className="font-mono" style={{ fontSize: '0.72rem', fontWeight: 700, color: '#e5c17b', letterSpacing: '0.12em' }}>
                HERITAGE CRAFT · CERTIFIED
              </span>
              <h3 className="editorial-title" style={{ fontSize: '1.75rem', color: '#fffdf8', marginTop: '0.45rem' }}>
                Solid Gold & Silver Dragon Stations
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#f3decb', marginTop: '0.6rem', lineHeight: 1.55 }}>
                Intricate sterling metalwork and micropavé rings dispatched with complimentary insured transit.
              </p>
            </div>
            <div style={{ marginTop: '1.75rem' }}>
              <button
                type="button"
                onClick={() => handleCategoryClick('jewelery')}
                className="btn"
                style={{
                  backgroundColor: '#dfaf52',
                  color: '#171412',
                  fontWeight: 700,
                }}
              >
                <span>Explore Jewellery</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Highlights Grid */}
      <section className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '1.75rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--border-light)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <span className="editorial-kicker">02 / CURATED HIGHLIGHTS</span>
            <h2 className="editorial-title" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', marginTop: '0.25rem' }}>
              Featured Selections
            </h2>
          </div>
          <Link to="/products" className="btn btn-secondary btn-sm">
            <span>See Entire Archive</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <ProductGrid
          products={featuredProducts}
          loading={status === 'loading'}
          skeletonCount={4}
        />
      </section>

      {/* 6. Maximalist Standards Ledger */}
      <section className="container">
        <div
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-xl)',
            padding: '2.5rem',
          }}
        >
          <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1.25rem' }}>
            <span className="editorial-kicker">03 / THE ATELIER STANDARD</span>
            <h2 className="editorial-title" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', marginTop: '0.25rem' }}>
              Built for Discerning Commerce
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
              gap: '1.75rem',
            }}
          >
            {pillars.map((pillar) => (
              <div
                key={pillar.num}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.6rem',
                  padding: '1.25rem',
                  backgroundColor: 'var(--bg-subtle)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-light)',
                }}
              >
                <span className="font-mono" style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent-copper)' }}>
                  {pillar.num} —
                </span>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {pillar.title}
                </h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Patron Dispatches */}
      <section className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '1.75rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--border-light)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <span className="editorial-kicker">04 / PATRON DISPATCHES</span>
            <h2 className="editorial-title" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', marginTop: '0.25rem' }}>
              Verified Buyer Impressions
            </h2>
          </div>
          <span className="font-mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
            MUMBAI · BENGALURU · CHENNAI · NEW DELHI
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="card"
              style={{
                padding: '1.85rem',
                borderRadius: 'var(--radius-xl)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '2px', color: '#c4841d' }}>
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="#c4841d" stroke="#c4841d" />
                  ))}
                </div>
                <span className="font-mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  #{t.orderRef}
                </span>
              </div>

              <p style={{ fontSize: '0.94rem', color: 'var(--text-secondary)', lineHeight: 1.65, flex: 1 }}>
                &ldquo;{t.comment}&rdquo;
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                <img
                  src={t.avatar}
                  alt={t.name}
                  referrerPolicy="no-referrer"
                  style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', objectFit: 'cover', border: '1px solid var(--border-medium)' }}
                />
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)' }}>{t.name}</h4>
                    <BadgeCheck size={15} color="var(--primary-600)" />
                  </div>
                  <p style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{t.city}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Trending Best Sellers Grid */}
      <section className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '1.75rem',
            paddingBottom: '1rem',
            borderBottom: '1px solid var(--border-light)',
            flexWrap: 'wrap',
            gap: '1rem',
          }}
        >
          <div>
            <span className="editorial-kicker">
              <TrendingUp size={13} /> 05 / PATRON FAVOURITES
            </span>
            <h2 className="editorial-title" style={{ fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', marginTop: '0.25rem' }}>
              Most Requested Pieces
            </h2>
          </div>
          <Link to="/products" className="btn btn-secondary btn-sm">
            <span>Browse Full Archive</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <ProductGrid
          products={trendingProducts}
          loading={status === 'loading'}
          skeletonCount={8}
        />
      </section>

      {/* Recently Viewed Section if patron has inspected items */}
      {recentlyViewed.length > 0 && (
        <section className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '1.75rem',
              paddingBottom: '1rem',
              borderBottom: '1px solid var(--border-light)',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <span className="editorial-kicker">PERSONAL HISTORY</span>
              <h2 className="editorial-title" style={{ fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', marginTop: '0.25rem' }}>
                Recently Inspected Pieces
              </h2>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
              gap: '1.5rem',
            }}
          >
            {recentlyViewed.slice(0, 4).map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* 9. Collector Registry Newsletter */}
      <section className="container">
        <div
          style={{
            backgroundColor: '#171412',
            color: '#fffdf8',
            borderRadius: 'var(--radius-xl)',
            padding: '3.75rem 2rem',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.15rem',
            border: '1px solid #352f28',
            boxShadow: 'var(--shadow-lg)',
          }}
        >
          <span
            className="font-mono"
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              backgroundColor: 'rgba(223, 175, 82, 0.14)',
              color: '#dfaf52',
              padding: '0.32rem 0.9rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(223, 175, 82, 0.3)',
            }}
          >
            PRIVATE COLLECTOR REGISTRY
          </span>

          <h2 className="editorial-title" style={{ fontSize: 'clamp(1.85rem, 3.6vw, 2.65rem)', color: '#fffdf8', maxWidth: '640px' }}>
            Receive ₹500 Privilege Towards Your First Dispatch
          </h2>

          <p style={{ fontSize: '0.96rem', color: '#c5bdb0', maxWidth: '500px', lineHeight: 1.6 }}>
            Join our private dispatch list for seasonal archive releases, early electronics allocations, and instant UPI cashback codes.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.75rem',
              width: '100%',
              maxWidth: '480px',
              marginTop: '0.5rem',
            }}
          >
            <input
              type="email"
              placeholder="Enter your email address"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              required
              className="form-input"
              style={{
                flex: '1 1 240px',
                backgroundColor: '#24201b',
                color: '#fffdf8',
                padding: '0.82rem 1.1rem',
                border: '1px solid #443d34',
                borderRadius: 'var(--radius-md)',
              }}
            />
            <button
              type="submit"
              className="btn btn-accent"
              style={{
                padding: '0.82rem 1.65rem',
              }}
            >
              <span>Claim ₹500 Pass</span>
              <Send size={15} />
            </button>
          </form>
        </div>
      </section>

      <style>{`
        @media (max-width: 920px) {
          .hero-grid-layout {
            grid-template-columns: 1fr !important;
          }
          .hero-left-col {
            border-right: none !important;
            border-bottom: 1px solid rgba(255, 253, 248, 0.16);
            padding: 2rem 1.5rem !important;
          }
        }
        @media (max-width: 580px) {
          .hero-metrics-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-metrics-grid > div {
            border-right: none !important;
            border-bottom: 1px solid rgba(255, 253, 248, 0.16);
            padding-bottom: 0.75rem;
          }
          .hero-metrics-grid > div:last-child {
            border-bottom: none;
            padding-bottom: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default HomePage;
