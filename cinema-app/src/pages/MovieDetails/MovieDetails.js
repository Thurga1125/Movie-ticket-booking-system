// src/pages/MovieDetails/MovieDetails.js
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import './MovieDetails.css';

const MovieDetails = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Common trailer thumbnails shown for every movie
  const commonTrailers = [
    { id: 'havoc', title: 'Havoc Trailer', thumbnail: '/images/havoc deatails.jpeg' },
    { id: 'freaky', title: 'Freaky Tales Trailer', thumbnail: '/images/Freaky details.jpeg' },
    { id: 'sinners', title: 'Sinners Trailer', thumbnail: '/images/Sinners details.jpeg' },
    { id: 'bridget', title: 'Bridget Jones Trailer', thumbnail: '/images/bridget jones mad about the boy details.jpeg' }
  ];

  const movies = [
    {
      id: 1,
      title: "Havoc",
      image: "/images/Havoc.jpeg",
      starring: [
        { name: 'Tom Hardy', photo: '/images/Tom Hardy.jpeg' },
        { name: 'Forest Whitaker', photo: '/images/Forest Whitaker.jpeg' },
        { name: 'Timothy Olyphant', photo: '/images/Timothy Olyphant.jpeg' },
        { name: 'Jessie Mei Li', photo: '/images/Jessie Mei Li.jpeg' },
        { name: 'Michelle Waterson-Gomez', photo: '/images/Michelle Waterson-Gomez.jpeg' },
        { name: 'Quelin Sepulveda', photo: '/images/Quelin Sepulveda.jpeg' }
      ],
      director: "Gareth Evans",
      description: "Directed by Gareth Evans and starring Tom Hardy, this high octane action film follows a tormented detective navigating a chaotic crime world. Released on April 25th. Only on Netflix.",
      releaseDate: "April 25",
      platform: "Netflix",
      genre: "Action/Crime",
      rating: "R",
      stars: 4.5,
      trailers: commonTrailers,
      duration: "104 min",
      year: "2024"
    },
    {
      id: 2,
      title: "Freaky Tales",
      image: "/images/Freaky.jpeg",
      starring: [
        { name: 'Pedro Pascal', photo: '/images/Pedro Pascal.jpeg' },
        { name: 'Hailee Steinfeld', photo: '/images/Hailee Steinfeld.jpeg' },
        { name: 'Jack Champion', photo: '/images/Jack Champion.jpeg' },
        { name: 'Li Jun Li', photo: '/images/Li Jun Li.jpeg' },
        { name: 'Too Short', photo: '/images/Too Short.jpeg' }
      ],
      director: "Ryan Coogler",
      description: "In 1987, Oakland was hella freaky. A collection of interconnected stories set in the vibrant and chaotic world of 1980s Oakland, exploring the lives of various characters.",
      releaseDate: "March 15",
      platform: "Theaters",
      genre: "Drama/Comedy",
      rating: "R",
      stars: 4.0,
      trailers: commonTrailers,
      duration: "117 min",
      year: "2024"
    },
    {
      id: 3,
      title: "Sinners",
      image: "/images/Sinners.jpg",
      starring: [
        { name: 'Hailee Steinfeld', photo: '/images/Hailee Steinfeld.jpeg' },
        { name: 'Michael B. Jordan', photo: '/images/Michael B. Jordan.jpeg' },
        { name: 'Wunmi Mosaku', photo: '/images/Wunmi Mosaku.jpeg' },
        { name: 'Li Jun Li', photo: '/images/Li Jun Li.jpeg' },
        { name: 'Miles Caton', photo: '/images/Miles Caton.jpeg' },
        { name: 'Jayme Lawson', photo: '/images/Jayme Lawson.jpeg' }
      ],
      director: "Ryan Coogler",
      description: "Dance with the devil. Michael B. Jordan stars in this supernatural thriller about twin brothers who return to their hometown and encounter mysterious forces.",
      releaseDate: "April 18",
      platform: "IMAX",
      genre: "Supernatural/Thriller",
      rating: "R",
      stars: 4.3,
      trailers: commonTrailers,
      duration: "126 min",
      year: "2024"
    },
    {
      id: 4,
      title: "Bridget Jones: Mad About the Boy",
      image: "/images/bridget jones mad about the boy.jpeg",
      banner: "/images/bridget jones mad about the boy details.jpeg",
      starring: [
        { name: 'Renée Zellweger', photo: '/images/Renée Zellweger.jpeg' },
        { name: 'Leo Woodall', photo: '/images/Leo Woodall.jpeg' },
        { name: 'Chiwetel Ejiofor', photo: '/images/Chiwetel Ejiofor.jpeg' },
        { name: 'Hugh Grant', photo: '/images/Hugh Grant.jpeg' },
        { name: 'Colin Firth', photo: '/images/Colin Firth.jpeg' },
        { name: 'Isla Fisher', photo: '/images/Isla Fisher.jpeg' }
      ],
      director: "Michael Morris",
      description: "Bridget Jones is back! Now navigating life as a widow and single mother, Bridget finds herself torn between the charming younger man and her complicated past.",
      releaseDate: "February 14",
      platform: "Universal Pictures",
      genre: "Romantic Comedy",
      rating: "R",
      stars: 3.8,
      trailers: commonTrailers,
      duration: "99 min",
      year: "2024"
    }
  ];

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleBackClick = () => {
    if (id) {
      navigate('/movies');
    } else {
      setSelectedMovie(null);
    }
  };

  // When opened with /movie/:id, preselect that movie
  useEffect(() => {
    if (id) {
      const numericId = parseInt(id, 10);
      const found = movies.find((m) => m.id === numericId) || null;
      setSelectedMovie(found);
    } else {
    setSelectedMovie(null);
    }
  }, [id]);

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

  if (selectedMovie) {
    return (
      <div className="movie-details">
        <div className="movie-details-content">
          <div className="detail-hero" style={{ backgroundImage: `url(${selectedMovie.banner || selectedMovie.image})` }}>
            <div className="detail-hero-overlay">
          <div className="container">
                <button onClick={handleBackClick} className="back-btn">
              <span className="back-icon">←</span>
              Back to Now Playing
            </button>
                <h1 className="hero-title">{selectedMovie.title}</h1>
                <div className="hero-meta">
                  {renderStars(selectedMovie.stars)}
                    <span className="rating-badge">{selectedMovie.rating}</span>
                    <span className="meta-item">{selectedMovie.duration}</span>
                    <span className="meta-item">{selectedMovie.genre}</span>
                </div>
                <p className="hero-description">{selectedMovie.description}</p>
                <div className="hero-actions">
                  <button className="book-now-btn" onClick={() => navigate(`/booking/${selectedMovie.id}`)}>Book Now</button>
                </div>
              </div>
                  </div>
                </div>
                
          <div className="container">
            <div className="movie-section">
              <h3 className="section-title">Cast:</h3>
              <div className="cast-grid">
                {selectedMovie.starring.map((member, index) => (
                  <div key={index} className="cast-card">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="cast-avatar"
                      onError={(e) => { e.target.src = '/images/profile.webp'; }}
                    />
                    <div className="cast-name">{member.name}</div>
                  </div>
                ))}
                  </div>
                </div>
                
            <div className="movie-section">
              <h3 className="section-title">Trailer:</h3>
              <div className="trailer-scroll">
                <div className="trailer-track">
                  {(selectedMovie.trailers || []).map((t) => (
                    <div key={t.id} className="trailer-card">
                      <img className="trailer-thumb" src={t.thumbnail} alt={t.title} />
                      <div className="play-badge">▶</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-details">
      {/* Header */}
      <header className="movie-details-header">
        <div className="container">
          <div className="header-content">
            <Link to="/" className="back-link">
              <span className="back-icon">←</span>
            </Link>
            <h1 className="page-title">Now Playing</h1>
          </div>
        </div>
      </header>
      
      {/* Movies Grid */}
      <main className="movies-grid-section">
        <div className="container">
          <div className="movies-grid">
            {movies.map((movie) => (
              <div 
                key={movie.id}
                className="movie-card"
                onClick={() => handleMovieClick(movie)}
              >
                <div className="movie-poster-container">
                  <img 
                    src={movie.image} 
                    alt={movie.title}
                    className="movie-poster-img"
                    onError={(e) => {
                      e.target.src = '/images/placeholder-movie.jpg';
                    }}
                  />
                  <div className="movie-overlay">
                    <div className="overlay-content">
                      <h3 className="overlay-title">{movie.title}</h3>
                      <p className="overlay-genre">{movie.genre}</p>
                      <p className="overlay-hint">Click for details</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="grid-footer">
            <p className="grid-hint">
              Click on any movie poster to view details and book tickets
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default MovieDetails;