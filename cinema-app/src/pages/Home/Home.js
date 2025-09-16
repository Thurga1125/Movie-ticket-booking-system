// src/pages/Home/Home.js
import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('now-playing');
  const [searchQuery, setSearchQuery] = useState('');

  // Featured movies data
  const featuredMovies = [
    {
      id: 1,
      title: 'HAVOC',
      genre: 'Action • Drama',
      year: 2024,
      rating: 4.5,
      poster: '/images/havoc deatails.jpeg',
      banner: '/images/Havoc.jpeg',
      featured: true,
      description: 'An intense action drama that will keep you on the edge of your seat.',
      category: 'now-playing'
    },
    {
      id: 2,
      title: 'FREAKY',
      genre: 'Horror • Comedy',
      year: 2024,
      rating: 4.2,
      poster: '/images/Freaky details.jpeg',
      banner: '/images/Freaky.jpeg',
      description: 'A thrilling horror comedy that blends scares with laughs.',
      category: 'now-playing'
    },
    {
      id: 3,
      title: 'SINNERS',
      genre: 'Thriller • Crime',
      year: 2024,
      rating: 4.8,
      poster: '/images/Sinners details.jpeg',
      banner: '/images/Sinners.jpg',
      description: 'A gripping crime thriller with unexpected twists.',
      category: 'now-playing'
    },
    {
      id: 4,
      title: 'BRIDGET JONES MAD ABOUT THE BOY',
      genre: 'Romance • Comedy',
      year: 2024,
      rating: 4.0,
      poster: '/images/bridget jones mad about the boy details.jpeg',
      banner: '/images/bridget jones mad about the boy.jpeg',
      description: 'The beloved romantic comedy continues with more laughs.',
      category: 'now-playing'
    },
    {
      id: 5,
      title: 'MISSION IMPOSSIBLE',
      genre: 'Action • Adventure',
      year: 2024,
      rating: 4.7,
      poster: '/images/Mission imposible.jpeg',
      banner: '/images/Mission imposible.jpeg',
      description: 'The ultimate spy thriller returns with more action.',
      category: 'coming-soon'
    },
    {
      id: 6,
      title: 'NOW YOU SEE ME 3',
      genre: 'Mystery • Thriller',
      year: 2024,
      rating: 4.3,
      poster: '/images/now you see me 3.jpeg',
      banner: '/images/now you see me 3.jpeg',
      description: 'The master magicians return for their greatest trick yet.',
      category: 'coming-soon'
    },
    {
      id: 7,
      title: 'KOOLI',
      genre: 'Action',
      year: 2024,
      rating: 4.1,
      poster: '/images/cooli.jpeg',
      banner: '/images/cooli.jpeg',
      description: 'High-octane action entertainer.',
      category: 'coming-soon'
    },
    {
      id: 8,
      title: 'AVATAR 3',
      genre: 'Sci-Fi • Adventure',
      year: 2025,
      rating: 4.6,
      poster: '/images/Avathar 3.jpeg',
      banner: '/images/Avathar 3.jpeg',
      description: 'Return to Pandora in an epic sequel.',
      category: 'coming-soon'
    }
  ];

  // Main featured movie (first movie)
  const featuredMovie = featuredMovies[0];

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 500));
      setMovies(featuredMovies);
      setLoading(false);
    };

    loadMovies();
  }, []);

  const filteredMovies = movies.filter(movie => movie.category === activeCategory);

  const nowPlaying = useMemo(() =>
    movies.filter(m => m.category === 'now-playing'),
  [movies]);

  const comingSoon = useMemo(() =>
    movies.filter(m => m.category === 'coming-soon'),
  [movies]);

  if (loading) {
    return (
      <div className="home-loading">
        <div className="loading-spinner">
          <div className="loading"></div>
          <p>Loading GK Cinemax...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Header */}
      <header className="cinema-header">
        <div className="header-container">
          <div className="logo">
            <h1>GK cinemax</h1>
          </div>
          <nav className="main-nav">
            <Link to="/" className="nav-link active">Home</Link>
            <Link to="/movies" className="nav-link">Movies</Link>
            <Link to="/schedule" className="nav-link">Schedule</Link>
            <Link to="/about" className="nav-link">About</Link>
          </nav>
          {/* top-actions moved into hero */}
          <div className="auth-section">
            <Link to="/signin" className="auth-btn">Sign In</Link>
            <Link to="/login" className="auth-btn login">Log In</Link>
          </div>
        </div>
      </header>

      {/* Large Hero Banner */}
      <section className="hero-banner">
        <div className="hero-image-container">
          <img 
            src={'/images/Theater.jpeg'}
            alt={featuredMovie.title}
            className="hero-image"
            onError={(e) => {
              e.target.src = '/images/Theater.jpeg';
            }}
          />
          <div className="hero-overlay"></div>
        </div>
        {/* Centered search + buttons inside hero */}
        <div className="hero-controls">
          <div className="search-wrap large">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="search-btn">Search</button>
          </div>
          <div className="pill-row">
            <button
              className="nav-pill"
              onClick={() => navigate('/admin-login')}
            >
              Admin
            </button>
            <button
              className="nav-pill"
              onClick={() => navigate('/discount')}
            >
              Discount
            </button>
            <button
              className="nav-pill"
              onClick={() => navigate('/schedule')}
            >
              Schedule
            </button>
            <button
              className="nav-pill"
              onClick={() => navigate('/movies')}
            >
              Now Playing
            </button>
          </div>
        </div>
      </section>

      {/* Now Playing Row */}
      <section className="row-section">
        <div className="container">
          <div className="row-header">
            <h2 className="row-title">Now playing</h2>
            <span className="row-pill">Now Playing</span>
          </div>
          <div className="card-row" role="list">
            {nowPlaying
              .filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((movie) => (
              <div key={movie.id} className="row-card" role="listitem">
                <img
                  src={movie.banner || movie.poster}
                  alt={movie.title}
                  className="row-card-img"
                  onError={(e) => { e.target.src = '/images/Theater.jpeg'; }}
                />
                <button className="row-play">▶</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Row */}
      <section className="row-section">
        <div className="container">
          <div className="row-header">
            <h2 className="row-title">Upcoming</h2>
          </div>
          <div className="card-row" role="list">
            {comingSoon
              .filter(m => m.title.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((movie) => (
              <div key={movie.id} className="row-card small" role="listitem">
                <img
                  src={movie.banner || movie.poster}
                  alt={movie.title}
                  className="row-card-img"
                  onError={(e) => { e.target.src = '/images/Theater.jpeg'; }}
                />
                <button className="row-play">▶</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Theater Rating */}
      <section className="rating-section">
        <div className="container">
          <h3 className="rating-title">Theater Rating</h3>
          <div className="rating-stars">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={`star ${i < 4 ? 'filled' : ''}`}>★</span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-info">
            <div className="footer-contact">
              <h4 className="contact-title">Contact</h4>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>Patabedda Road, Batticaloa, Kinniya, Eastern Province</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <span>SL: +94-0773502680, SL: +94-769171906</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>gkcinemaxbusiness.contact@gmail.com</span>
              </div>
            </div>
            <div className="footer-map">
              <iframe
                title="map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126741.431!2d80.0!3d7.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z!5e0!3m2!1sen!2slk!4v1700000000000"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 GK Cinemax. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
