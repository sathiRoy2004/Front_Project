import { Link } from 'react-router-dom';
import { Film } from 'lucide-react';
import { getCatalogStats } from '../api';

const COLLECTION_LINKS = [
  { label: 'Hindi & Indian Cinema', category: 'Bollywood' },
  { label: 'Hollywood Studio Picks', category: 'Hollywood' },
  { label: 'Speculative & Sci-Fi', category: 'Sci-Fi' },
  { label: 'Acclaimed Dramas', category: 'Drama' },
];

export default function Footer() {
  const stats = getCatalogStats();

  const handleCollectionClick = (category) => {
    window.dispatchEvent(new CustomEvent('applyArchiveFilter', { detail: { category } }));
    const resultsEl = document.getElementById('results-section');
    if (resultsEl) {
      window.scrollTo({ top: resultsEl.offsetTop - 96, behavior: 'smooth' });
    }
  };

  return (
    <footer className="glass-footer-wrap">
      <div className="glass-footer glass-panel">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="brand">
              <span className="brand-mark">
                <Film size={18} strokeWidth={2.2} />
              </span>
              <span>CineGlass</span>
            </Link>
            <p className="footer-colophon">
              An independent cinema ledger and personal watchlist archive—cataloguing{' '}
              {stats.totalTitles} world cinema titles across {stats.languageCount} languages in
              smoked optical glass.
            </p>
          </div>

          <div className="footer-links-col">
            <div className="footer-col-title">Collections</div>
            <div className="footer-link-list">
              {COLLECTION_LINKS.map((item) => (
                <Link
                  key={item.category}
                  to={`/?category=${encodeURIComponent(item.category)}`}
                  className="footer-link"
                  onClick={() => handleCollectionClick(item.category)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-links-col">
            <div className="footer-col-title">Archive Tools</div>
            <div className="footer-link-list">
              <Link to="/" className="footer-link">
                Discover Catalogue
              </Link>
              <Link to="/favorites" className="footer-link">
                Personal Watchlist
              </Link>
              <span className="mono-label" style={{ marginTop: '0.35rem' }}>
                Tip · Press / anywhere to search
              </span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>CineGlass Archive · Curated Film &amp; Series Index</span>
          <span className="mono-label">
            {stats.movieCount} Films · {stats.seriesCount} Series
          </span>
        </div>
      </div>
    </footer>
  );
}
