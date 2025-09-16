// src/pages/Movies/Movies.js
import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { shouldShowAdminEdit, isAdminAuthenticated } from '../../utils/adminAuth';
import { movieAPI } from '../../services/apiService';
import './Movies.css';

const Movies = () => {
  const navigate = useNavigate();
  
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Detailed movie data matching your images and requirements
  const detailedMovieData = [
    {
      id: 1,
      title: 'Havoc',
      genre: 'Action • Drama',
      year: 2024,
      duration: '2h 15min',
      rating: 4.2,
      stars: 4.2,
      poster: '/images/havoc deatails.jpeg',
      image: '/images/havoc deatails.jpeg',
      imageUrl: '/images/havoc deatails.jpeg',
      banner: '/images/Havoc.jpeg',
      bannerUrl: '/images/Havoc.jpeg',
      director: 'Gareth Evans',
      description: 'A bruising action thriller about a detective who infiltrates a drug ring and gets too close to the criminal underworld.',
      releaseDate: '2024-01-12',
      platform: 'Netflix',
      starring: [
        { name: 'Tom Hardy', photo: '/images/Tom Hardy.jpeg' },
        { name: 'Forest Whitaker', photo: '/images/Forest Whitaker.jpeg' },
        { name: 'Timothy Olyphant', photo: '/images/Timothy Olyphant.jpeg' }
      ],
      trailers: [
        { id: 1, title: 'Official Trailer', thumbnail: '/images/Havoc.jpeg' }
      ]
    },
    {
      id: 2,
      title: 'Freaky Tales',
      genre: 'Horror • Comedy',
      year: 2024,
      duration: '1h 55min',
      rating: 4.0,
      stars: 4.0,
      poster: '/images/Freaky details.jpeg',
      image: '/images/Freaky details.jpeg',
      imageUrl: '/images/Freaky details.jpeg',
      banner: '/images/Freaky.jpeg',
      bannerUrl: '/images/Freaky.jpeg',
      director: 'Ryan Fleck',
      description: 'A darkly comic anthology of four interconnected stories set in 1987 Oakland, blending hip-hop culture with supernatural elements.',
      releaseDate: '2024-01-19',
      platform: 'Hulu',
      starring: [
        { name: 'Pedro Pascal', photo: '/images/Pedro Pascal.jpeg' },
        { name: 'Normani', photo: '/images/Normani.jpeg' },
        { name: 'Angus Could', photo: '/images/Angus Could.jpeg' }
      ],
      trailers: [
        { id: 1, title: 'Official Trailer', thumbnail: '/images/Freaky.jpeg' }
      ]
    },
    {
      id: 3,
      title: 'Sinners',
      genre: 'Thriller • Crime',
      year: 2024,
      duration: '2h 05min',
      rating: 4.3,
      stars: 4.3,
      poster: '/images/Sinners details.jpeg',
      image: '/images/Sinners details.jpeg',
      imageUrl: '/images/Sinners details.jpeg',
      banner: '/images/Sinners.jpg',
      bannerUrl: '/images/Sinners.jpg',
      director: 'Ryan Coogler',
      description: 'Twin brothers return to their hometown and encounter supernatural forces that threaten to tear their family apart.',
      releaseDate: '2024-03-07',
      platform: 'Theaters',
      starring: [
        { name: 'Michael B. Jordan', photo: '/images/Michael B. Jordan.jpeg' },
        { name: 'Hailee Steinfeld', photo: '/images/Hailee Steinfeld.jpeg' },
        { name: 'Jack Champion', photo: '/images/Jack Champion.jpeg' }
      ],
      trailers: [
        { id: 1, title: 'Official Trailer', thumbnail: '/images/Sinners.jpg' }
      ]
    },
    {
      id: 4,
      title: 'Bridget Jones: Mad About the Boy',
      genre: 'Romance • Comedy',
      year: 2024,
      duration: '1h 45min',
      rating: 3.8,
      stars: 3.8,
      poster: '/images/bridget jones mad about the boy details.jpeg',
      image: '/images/bridget jones mad about the boy details.jpeg',
      imageUrl: '/images/bridget jones mad about the boy details.jpeg',
      banner: '/images/bridget jones mad about the boy.jpeg',
      bannerUrl: '/images/bridget jones mad about the boy.jpeg',
      director: 'Michael Morris',
      description: 'Bridget Jones navigates the dating world as a single mother, finding herself torn between younger men and old flames.',
      releaseDate: '2024-02-14',
      platform: 'Universal Pictures',
      starring: [
        { name: 'Renée Zellweger', photo: '/images/Renée Zellweger.jpeg' },
        { name: 'Hugh Grant', photo: '/images/Hugh Grant.jpeg' },
        { name: 'Colin Firth', photo: '/images/Colin Firth.jpeg' }
      ],
      trailers: [
        { id: 1, title: 'Official Trailer', thumbnail: '/images/bridget jones mad about the boy.jpeg' }
      ]
    },
    {
      id: 5,
      title: 'The Dark Knight',
      genre: 'Action • Crime • Drama',
      year: 2008,
      duration: '2h 32min',
      rating: 4.9,
      stars: 4.9,
      poster: '/images/dark-knight.jpg',
      image: '/images/dark-knight.jpg',
      imageUrl: '/images/dark-knight.jpg',
      banner: '/images/dark-knight-banner.jpg',
      bannerUrl: '/images/dark-knight-banner.jpg',
      director: 'Christopher Nolan',
      description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.',
      releaseDate: '2008-07-18',
      platform: 'Warner Bros',
      starring: [
        { name: 'Christian Bale', photo: '/images/christian-bale.jpg' },
        { name: 'Heath Ledger', photo: '/images/heath-ledger.jpg' },
        { name: 'Aaron Eckhart', photo: '/images/aaron-eckhart.jpg' }
      ],
      trailers: [
        { id: 1, title: 'Official Trailer', thumbnail: '/images/dark-knight.jpg' }
      ]
    },
    {
      id: 6,
      title: 'Inception',
      genre: 'Action • Sci-Fi • Thriller',
      year: 2010,
      duration: '2h 28min',
      rating: 4.8,
      stars: 4.8,
      poster: '/images/inception.jpg',
      image: '/images/inception.jpg',
      imageUrl: '/images/inception.jpg',
      banner: '/images/inception-banner.jpg',
      bannerUrl: '/images/inception-banner.jpg',
      director: 'Christopher Nolan',
      description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
      releaseDate: '2010-07-16',
      platform: 'Warner Bros',
      starring: [
        { name: 'Leonardo DiCaprio', photo: '/images/leonardo-dicaprio.jpg' },
        { name: 'Marion Cotillard', photo: '/images/marion-cotillard.jpg' },
        { name: 'Tom Hardy', photo: '/images/Tom Hardy.jpeg' }
      ],
      trailers: [
        { id: 1, title: 'Official Trailer', thumbnail: '/images/inception.jpg' }
      ]
    }
  ];

  // Fetch movies from Spring Boot backend (fallback to local data)
  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Try to fetch from backend first
      try {
        const response = await movieAPI.getAllMovies();
        const movieData = response.data?.data || response.data || [];
        
        if (movieData && movieData.length > 0) {
          setMovies(movieData);
          return;
        }
      } catch (backendError) {
        console.log('Backend not available, using local data:', backendError.message);
      }
      
      // Fallback to detailed local movie data
      setMovies(detailedMovieData);
      
    } catch (error) {
      console.error('Error loading movies:', error);
      setError('Failed to load movies. Using default movies.');
      setMovies(detailedMovieData); // Even on error, show local data
    } finally {
      setLoading(false);
    }
  };
  
  // Load movies when component mounts
  useEffect(() => {
    fetchMovies();
  }, []);

  const handleMovieClick = (movie) => {
    navigate(`/movie/${movie.id || movie._id}`);
  };

  const renderStars = (value) => {
    const full = Math.floor(value || 0);
    return (
      <div className="stars">
        {[0,1,2,3,4].map((i) => (
          <span key={i} className={`star ${i < full ? 'filled' : 'empty'}`}>★</span>
        ))}
      </div>
    );
  };

  return (
    <div className="movies-page">
      {/* Header */}
      <header className="movies-header">
        <div className="container">
          <div className="header-content">
            <Link to="/" className="back-link">
              <span className="back-icon">←</span>
            </Link>
            <h1 className="page-title">Now Playing</h1>
          </div>
        </div>
      </header>
      
      {/* Movies Horizontal Scroll Section */}
      <main className="movies-scroll-section">
        <div className="container">
          {loading && (
            <div className="loading-container">
              <div className="loading-spinner"></div>
              <p>Loading movies...</p>
            </div>
          )}
          
          {error && (
            <div className="error-container">
              <p className="error-message">{error}</p>
              <button className="btn btn-primary" onClick={fetchMovies}>
                Retry
              </button>
            </div>
          )}
          
          {!loading && !error && (
            <>
              <div className="movies-scroll-container">
                <div className="movies-scroll-track">
                  {movies.map((movie) => (
                    <div 
                      key={movie.id || movie._id}
                      className="movie-scroll-card"
                      onClick={() => handleMovieClick(movie)}
                    >
                      <div className="movie-scroll-poster">
                        <img 
                          src={movie.imageUrl || movie.image} 
                          alt={movie.title}
                          className="movie-scroll-img"
                          onError={(e) => {
                            e.target.src = '/images/placeholder-movie.jpg';
                          }}
                        />
                        <div className="movie-scroll-overlay">
                          <div className="overlay-content">
                            <h3 className="overlay-title">{movie.title}</h3>
                            <p className="overlay-genre">{movie.genre}</p>
                            <div className="overlay-rating">
                              {renderStars(movie.stars)}
                              <span className="rating-value">{movie.rating}</span>
                            </div>
                            <p className="overlay-hint">Click for details</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="scroll-hint">
                <p>← Scroll horizontally to see more movies →</p>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Movies;
