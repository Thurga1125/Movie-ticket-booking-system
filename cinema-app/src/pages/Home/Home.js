// src/pages/Home/Home.js
import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [nowPlayingMovies, setNowPlayingMovies] = useState([]);
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const nowPlayingRef = useRef(null);
  const upcomingRef = useRef(null);

  // Mock data with your specified movies and correct image paths
  const mockMovies = {
    nowPlaying: [
      {
        id: 1,
        title: 'Havoc',
        genre: 'Action • Drama',
        year: 2024,
        duration: '2h 15min',
        rating: 4.2,
        poster: '/images/havoc deatails.jpeg'
      },
      {
        id: 2,
        title: 'Freaky Tales',
        genre: 'Horror • Comedy',
        year: 2024,
        duration: '1h 55min',
        rating: 4.0,
        poster: '/images/Freaky details.jpeg'
      },
      {
        id: 3,
        title: 'Sinners',
        genre: 'Thriller • Crime',
        year: 2024,
        duration: '2h 05min',
        rating: 4.3,
        poster: '/images/Sinners details.jpeg'
      },
      {
        id: 4,
        title: 'Bridget Jones: Mad About the Boy',
        genre: 'Romance • Comedy',
        year: 2024,
        duration: '1h 45min',
        rating: 3.8,
        poster: '/images/bridget jones mad about the boy details.jpeg'
      }
    ],
    upcoming: [
      {
        id: 5,
        title: 'Avatar 3',
        genre: 'Sci-Fi • Adventure',
        year: 2025,
        duration: '3h 10min',
        rating: 4.9,
        poster: '/images/Avathar 3.jpeg'
      },
      {
        id: 6,
        title: 'கூலி (Coolie)',
        genre: 'Action • Drama',
        year: 2025,
        duration: '2h 30min',
        rating: 4.5,
        poster: '/images/cooli.jpeg'
      },
      {
        id: 7,
        title: 'Mission: Impossible',
        genre: 'Action • Thriller',
        year: 2025,
        duration: '2h 45min',
        rating: 4.7,
        poster: '/images/Mission imposible.jpeg'
      },
      {
        id: 8,
        title: 'Now You See Me 3',
        genre: 'Thriller • Mystery',
        year: 2025,
        duration: '2h 20min',
        rating: 4.4,
        poster: '/images/now you see me 3.jpeg'
      }
    ]
  };

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setNowPlayingMovies(mockMovies.nowPlaying);
      setUpcomingMovies(mockMovies.upcoming);
      setLoading(false);
    };

    loadMovies();
  }, []);

  // Navigation function
  const goToNowPlaying = () => {
    navigate('/movies');
  };

  // Scroll function for horizontal movie lists
  const scrollHorizontal = (ref, direction) => {
    const container = ref.current;
    const scrollAmount = 300;
    
    if (direction === 'left') {
      container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Social media click handler
  const handleSocialClick = (platform) => {
    console.log(`Opening ${platform}`);
  };

  if (loading) {
    return (
      <div className="home-loading">
        <div className="loading-spinner">
          <div className="loading"></div>
          <p>Loading amazing movies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      {/* Header Section */}
      <header className="header-section">
        <div className="container">
          <div className="header-content">
            <div className="logo">
              <h1>GK cinemax</h1>
            </div>
            <div className="auth-section">
              <Link to="/signin" className="auth-link">Sign In</Link>
              <Link to="/login" className="auth-link">Log In</Link>
              <div className="profile-avatar">
                <img 
                  src="/images/profile.webp" 
                  alt="Profile"
                  onError={(e) => {
                    e.target.src = '/images/placeholder-profile.jpg';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <section className="search-section">
        <div className="container">
          <div className="search-container">
            <div className="search-icon">🔍</div>
            <input 
              type="text" 
              placeholder="Search Here" 
              className="search-input"
            />
            <button className="search-btn">Search</button>
          </div>
        </div>
      </section>

      {/* Navigation Buttons Section */}
      <section className="navigation-section">
        <div className="container">
          <div className="nav-buttons">
            <Link to="/admin-login" className="nav-btn">
              Admin
            </Link>
            <Link to="/discounts" className="nav-btn">
              Discount
            </Link>
            <Link to="/schedule" className="nav-btn">
              Schedule
            </Link>
            <Link to="/movies" className="nav-btn now-playing-nav">
              Now Playing
            </Link>
          </div>
        </div>
      </section>

      {/* Movies Section */}
      <section className="movies-main-section">
        <div className="container">
          {/* Now Playing Section - ENHANCED */}
          <div className="movies-section now-playing-section">
            <div className="section-header">
              <h2 className="section-title">
                Now Playing
              </h2>
            </div>
            <div className="movies-scroll-container" ref={nowPlayingRef}>
              <div className="movies-scroll">
                {nowPlayingMovies.map(movie => (
                  <div key={movie.id} className="movie-scroll-item">
                    <div className="movie-poster-scroll">
                      <img 
                        src={movie.poster} 
                        alt={movie.title}
                        onError={(e) => {
                          e.target.src = '/images/placeholder-movie.jpg';
                        }}
                      />
                      <div className="movie-overlay">
                        <Link to={`/movie/${movie.id}`} className="overlay-btn">
                          View Details
                        </Link>
                      </div>
                    </div>
                    <div className="movie-info-scroll">
                      <h4 className="movie-title-scroll">{movie.title}</h4>
                      <p className="movie-genre-scroll">{movie.genre}</p>
                      <div className="movie-rating-scroll">
                        <div className="stars-small">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={`star ${i < Math.floor(movie.rating) ? 'filled' : 'empty'}`}>★</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Upcoming Movies Section */}
          <div className="movies-section upcoming-section">
            <div className="section-header">
              <h2 className="section-title">Up Coming</h2>
            </div>
            <div className="movies-scroll-container" ref={upcomingRef}>
              <div className="movies-scroll">
                {upcomingMovies.map(movie => (
                  <div key={movie.id} className="movie-scroll-item">
                    <div className="movie-poster-scroll">
                      <img 
                        src={movie.poster} 
                        alt={movie.title}
                        onError={(e) => {
                          e.target.src = '/images/placeholder-movie.jpg';
                        }}
                      />
                      <div className="movie-overlay">
                        <div className="overlay-btn coming-soon">
                          Coming Soon
                        </div>
                      </div>
                    </div>
                    <div className="movie-info-scroll">
                      <h4 className="movie-title-scroll">{movie.title}</h4>
                      <p className="movie-genre-scroll">{movie.genre}</p>
                      <div className="movie-rating-scroll">
                        <div className="stars-small">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={`star ${i < Math.floor(movie.rating) ? 'filled' : 'empty'}`}>★</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Map Section */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-content">
            <div className="contact-info">
              <h2 className="section-title">GK Cinemax</h2>
              <div className="contact-details">
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div className="contact-text">
                    <h4>Address</h4>
                    <p>123 Cinema Street, Entertainment District<br />Movie City, MC 12345</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <div className="contact-text">
                    <h4>Phone</h4>
                    <p>+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">📧</div>
                  <div className="contact-text">
                    <h4>Email</h4>
                    <p>info@gkcinemas.com</p>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-icon">🕒</div>
                  <div className="contact-text">
                    <h4>Hours</h4>
                    <p>Daily: 10:00 AM - 11:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="map-container">
              <div className="map-placeholder">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1!2d-73.986!3d40.748!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQ0JzUzLjAiTiA3M8KwNTknMDkuNiJX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                  width="100%"
                  height="300"
                  style={{ border: 0, borderRadius: '8px' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="GK Cinemas Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>GK Cinemas</h3>
            <p>Experience Cinema Like Never Before</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/schedule">Schedule</Link></li>
              <li><Link to="/now-playing">Now Playing</Link></li>
              <li><Link to="/about">About</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📧 info@gkcinemas.com</p>
            <p>📞 (555) 123-4567</p>
            <p>📍 123 Cinema Street, Movie City</p>
          </div>
          <div className="footer-section">
            <h4>Follow Us</h4>
            <div className="social-links">
              <button 
                onClick={() => handleSocialClick('Facebook')} 
                aria-label="Facebook"
                className="social-btn"
              >
                📘
              </button>
              <button 
                onClick={() => handleSocialClick('Twitter')} 
                aria-label="Twitter"
                className="social-btn"
              >
                🐦
              </button>
              <button 
                onClick={() => handleSocialClick('Instagram')} 
                aria-label="Instagram"
                className="social-btn"
              >
                📷
              </button>
              <button 
                onClick={() => handleSocialClick('YouTube')} 
                aria-label="YouTube"
                className="social-btn"
              >
                📺
              </button>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 GK Cinemas. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;