import React from 'react';
import { Link } from 'react-router-dom';
import { FileQuestion, PenTool } from 'lucide-react';
import './States.css';

const EmptyState = ({ isSearch = false, onClearFilters }) => {
  return (
    <div className="state-container empty-state">
      {isSearch ? (
        <>
          <div className="state-icon-well">
            <FileQuestion size={30} />
          </div>
          <h3 className="state-title">No matching stories</h3>
          <p className="state-text">
            No articles matched your active filters or search query. Try broadening your selection.
          </p>
          {onClearFilters && (
            <button type="button" onClick={onClearFilters} className="btn btn-outline">
              Reset Filters
            </button>
          )}
        </>
      ) : (
        <>
          <div className="state-icon-well">
            <PenTool size={30} />
          </div>
          <h3 className="state-title">Your journal is ready</h3>
          <p className="state-text">
            Publish your first essay or technical note to begin building the archive.
          </p>
          <Link to="/create" className="btn btn-primary create-first-btn">
            Write First Story
          </Link>
        </>
      )}
    </div>
  );
};

export default EmptyState;
