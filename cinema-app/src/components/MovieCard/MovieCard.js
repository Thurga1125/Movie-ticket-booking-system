// src/components/MovieCard/MovieCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import './MovieCard.css';

const MovieCard = ({ 
  movie, 
  showBookButton = true, 
  size = 'medium',
  className = '' 
}) => {
  const {
    id,
    title,
    genre,
    year,
    duration,
    rating,
    poster,
    description,
    imdbRating
  } = movie;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="star filled">★</span>);
    }

    if (hasHalfStar) {
      stars.push(<span key="half" className="star half">★</span>);
    }

    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="star empty">☆</span>);
    }

    return stars;
  };

  return (
    <div className={`movie-card ${size} ${className}`}>
      <div className="movie-poster">
        {poster ? (
          <img src={poster} alt={title} />
        ) : (
          <div className="poster-placeholder">
            {title.split(' ').map(word => word[0]).join('').toUpperCase()}
          </div>
        )}
        <div className="movie-overlay">
          <Link to={`/movie/${id}`} className="overlay-btn">
            View Details
          </Link>
        </div>
      </div>
      
      <div className="movie-info">
        <h3 className="movie-title">
          <Link to={`/movie/${id}`}>{title}</Link>
        </h3>
        
        <div className="movie-meta">
          <span className="genre">{genre}</span>
          <span className="year">{year}</span>
          <span className="duration">{duration}</span>
        </div>
        
        {description && size === 'large' && (
          <p className="movie-description">{description}</p>
        )}
        
        <div className="movie-rating">
          <div className="stars">
            {renderStars(rating)}
          </div>
          <span className="rating-text">
            {rating}/5 {imdbRating && `(IMDb: ${imdbRating})`}
          </span>
        </div>
        
        {showBookButton && (
          <div className="movie-actions">
            <Link to={`/booking/${id}`} className="btn btn-primary">
              Book Tickets
            </Link>
            <Link to={`/movie/${id}`} className="btn btn-secondary">
              More Info
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;