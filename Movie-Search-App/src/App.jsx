import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Favorites from './pages/Favorites';

function App() {
  return (
    <Router>
      <div className="ambient-canvas" aria-hidden="true">
        <div className="ambient-orb ambient-orb-1" />
        <div className="ambient-orb ambient-orb-2" />
        <div className="ambient-orb ambient-orb-3" />
        <div className="ambient-grain" />
      </div>

      <Navbar />

      <main className="container app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:imdbId" element={<MovieDetails />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route
            path="*"
            element={
              <div className="empty-state" style={{ marginTop: '5rem' }}>
                <h3>Page Not Found</h3>
                <p>Looks like this scene doesn&apos;t exist in the archive.</p>
                <Link to="/" className="btn-primary">
                  Back to Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
