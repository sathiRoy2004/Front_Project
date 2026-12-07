export default function Loading({ count = 10 }) {
  const skeletons = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="movie-grid" aria-busy="true" aria-label="Loading movies">
      {skeletons.map((index) => (
        <div key={index} className="skeleton-card">
          <div className="skeleton-poster skeleton" />
          <div className="card-content">
            <div className="skeleton-text skeleton" />
            <div className="skeleton-text short skeleton" />
          </div>
        </div>
      ))}
    </div>
  );
}
