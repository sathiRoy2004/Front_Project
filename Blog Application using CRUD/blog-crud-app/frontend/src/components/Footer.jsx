import React from 'react';
import { Link } from 'react-router-dom';
import { Feather, Download, RotateCcw } from 'lucide-react';
import './Footer.css';

const Footer = ({ totalBlogs = 0, onExportArchive, onResetArchive }) => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand-col">
          <div className="footer-brand">
            <span className="footer-emblem" aria-hidden="true">
              <Feather size={16} />
            </span>
            <span className="footer-brand-name">Folio Dispatch</span>
          </div>
          <p className="footer-tagline">
            Independent essays on systems architecture, engineering leadership, and operational strategy.
          </p>
        </div>

        <div className="footer-meta-col">
          <div className="footer-links">
            <Link to="/" className="footer-link">Journal</Link>
            <Link to="/create" className="footer-link">New Story</Link>
            <button type="button" className="footer-action" onClick={onExportArchive}>
              <Download size={14} /> Export Archive
            </button>
            <button type="button" className="footer-action" onClick={onResetArchive}>
              <RotateCcw size={14} /> Restore Seed
            </button>
          </div>
          <p className="footer-colophon">
            {totalBlogs} indexed {totalBlogs === 1 ? 'story' : 'stories'} · Local-first CRUD archive · Press <kbd>Ctrl K</kbd> to jump
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
