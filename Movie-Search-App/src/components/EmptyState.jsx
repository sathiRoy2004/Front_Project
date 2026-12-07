import { Link } from 'react-router-dom';
import { Film } from 'lucide-react';

export default function EmptyState({ title, message, actionText, actionLink, onActionClick }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon" aria-hidden="true">
        <Film size={22} />
      </div>
      <h3>{title}</h3>
      <p>{message}</p>

      {actionLink ? (
        <Link to={actionLink} className="btn-primary">
          {actionText}
        </Link>
      ) : actionText ? (
        <button type="button" className="btn-primary" onClick={onActionClick}>
          {actionText}
        </button>
      ) : null}
    </div>
  );
}
