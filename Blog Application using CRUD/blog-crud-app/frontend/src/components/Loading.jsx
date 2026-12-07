import React from 'react';
import { Loader2 } from 'lucide-react';
import './States.css';

const Loading = ({ text = 'Loading journal...' }) => {
  return (
    <div className="state-container loading-state">
      <div className="state-icon-well">
        <Loader2 className="spinner" size={30} />
      </div>
      <p className="state-text">{text}</p>
    </div>
  );
};

export default Loading;
