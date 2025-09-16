// src/pages/MovieDetails/MovieDetails.js
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useLocation } from 'react-router-dom';
import { shouldShowAdminEdit, isAdminAuthenticated } from '../../utils/adminAuth';
import { movieAPI } from '../../services/apiService';
import './MovieDetails.css';

const MovieDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams(); // can be numeric (local data) or string (backend MongoDB ObjectId)
  const searchParams = new URLSearchParams(location.search);
  const isAdminMode = shouldShowAdminEdit(searchParams);
  
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showAdminForm, setShowAdminForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [message, setMessage] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [selectedFileName, setSelectedFileName] = useState('');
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
  
  const [adminFormData, setAdminFormData] = useState({
    title: '',
    genre: '',
    director: '',
    description: '',
    releaseDate: '',
    platform: '',
    rating: '',
    duration: '',
    year: '',
    stars: 0,
    imageUrl: ''
  });
  
  // Admin functions
  const handleAdminFormChange = (e) => {
    const { name, value } = e.target;
    setAdminFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Update image preview when image URL changes
    if (name === 'imageUrl') {
      setImagePreview(value);
    }
  };
  
  // Handle file upload for movie image
  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file size (5MB max)
      const maxSize = 5 * 1024 * 1024; // 5MB in bytes
      if (file.size > maxSize) {
        setMessage('Image file size must be less than 5MB');
        setTimeout(() => setMessage(''), 3000);
        return;
      }
      
      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        setMessage('Please select a valid image file (JPG, PNG, or WEBP)');
        setTimeout(() => setMessage(''), 3000);
        return;
      }
      
      try {
        // Upload file to Spring Boot backend
        const formData = new FormData();
        formData.append('image', file);
        
        const response = await movieAPI.uploadImage(formData);
        const imageUrl = response.data.imageUrl || response.data; // Handle different response formats
        
        // Update form data with the returned URL
        setAdminFormData(prev => ({
          ...prev,
          imageUrl: imageUrl
        }));
        setImagePreview(imageUrl);
        setSelectedFileName(file.name);
        setMessage('Image uploaded successfully!');
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        console.error('Error uploading image:', error);
        setMessage(`Error uploading image: ${error.message}`);
        setTimeout(() => setMessage(''), 5000);
        
        // Fallback to local preview for development
        const reader = new FileReader();
        reader.onload = (event) => {
          setImagePreview(event.target.result);
          setSelectedFileName(file.name);
        };
        reader.readAsDataURL(file);
      }
    }
  };
  
  const handleEditMovie = (movie) => {
    setEditingMovie(movie);
    setAdminFormData({
      title: movie.title,
      genre: movie.genre,
      director: movie.director,
      description: movie.description,
      releaseDate: movie.releaseDate,
      platform: movie.platform,
      rating: movie.rating,
      duration: movie.duration,
      year: movie.year,
      stars: movie.stars,
      imageUrl: movie.imageUrl || movie.image || ''
    });
    setImagePreview(movie.imageUrl || movie.image || '');
    setShowAdminForm(true);
  };
  
  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      
      if (editingMovie) {
        // Update existing movie
        await movieAPI.updateMovie(editingMovie.id, adminFormData);
        setMessage('Movie updated successfully!');
      } else {
        // Create new movie
        await movieAPI.createMovie(adminFormData);
        setMessage('New movie created successfully!');
      }
      
      // Refresh movie list
      await fetchMovies();
      
      // Reset form
      setShowAdminForm(false);
      setEditingMovie(null);
      setImagePreview('');
      setSelectedFileName('');
      setAdminFormData({
        title: '',
        genre: '',
        director: '',
        description: '',
        releaseDate: '',
        platform: '',
        rating: '',
        duration: '',
      year: '',
      stars: 0,
      imageUrl: ''
      });
      
      // Clear message after 3 seconds
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Error saving movie:', error);
      setMessage(`Error: ${error.message}`);
      setTimeout(() => setMessage(''), 5000);
    } finally {
      setLoading(false);
    }
  };
  
  const handleDeleteMovie = async (id) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        setLoading(true);
        await movieAPI.deleteMovie(id);
        
        // Refresh movie list
        await fetchMovies();
        
        setMessage('Movie deleted successfully!');
        
        // Clear selected movie if it was deleted
        if (selectedMovie && selectedMovie.id === id) {
          setSelectedMovie(null);
        }
        
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        console.error('Error deleting movie:', error);
        setMessage(`Error deleting movie: ${error.message}`);
        setTimeout(() => setMessage(''), 5000);
      } finally {
        setLoading(false);
      }
    }
  };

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
      const numericId = Number.isNaN(Number(id)) ? null : parseInt(id, 10);

      // Try to find by either numeric id or string _id/id
      let found = movies.find((m) => (numericId !== null && m.id === numericId) || m.id === id || m._id === id);

      // If not found in loaded movies, try from detailed data
      if (!found && numericId !== null) {
        found = detailedMovieData.find((m) => m.id === numericId);
      }

      setSelectedMovie(found || null);
    } else {
      setSelectedMovie(null);
    }
  }, [id, movies]);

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
          <div className="detail-hero" style={{ backgroundImage: `url(${selectedMovie.bannerUrl || selectedMovie.banner || selectedMovie.imageUrl || selectedMovie.image})` }}>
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
                  <button className="book-now-btn" onClick={() => navigate(`/booking/${selectedMovie.id || selectedMovie._id}`)}>Book Now</button>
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
            <h1 className="page-title">{isAdminAuthenticated() ? 'Admin - Manage Movies' : 'Now Playing'}</h1>
            {isAdminAuthenticated() && (
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Link to="/admin-login" className="btn btn-secondary" style={{ padding: '0.5rem 1rem' }}>Admin Panel</Link>
                <button 
                  className="btn btn-primary" 
                  onClick={() => setShowAdminForm(true)}
                  style={{ padding: '0.5rem 1rem' }}
                >
                  Add New Movie
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      
      {/* Movies Grid */}
      <main className="movies-grid-section">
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
              <div className="movies-grid">
                {movies.map((movie) => (
                <div 
                  key={movie.id || movie._id}
                  className="movie-card"
                  onClick={() => navigate(`/movie/${movie.id || movie._id}`)}
                >
                  <div className="movie-poster-container">
                    <img 
                      src={movie.imageUrl || movie.image} 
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
                        {isAdminAuthenticated() && (
                          <div className="admin-controls" onClick={(e) => e.stopPropagation()}>
                            <button 
                              className="admin-edit-btn"
                              onClick={() => handleEditMovie(movie)}
                            >
                              Edit
                            </button>
                            <button 
                              className="admin-delete-btn"
                              onClick={() => handleDeleteMovie(movie.id)}
                            >
                              Delete
                            </button>
                          </div>
                        )}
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
            </>
          )}
        </div>
      </main>
      
      {/* Admin Form Modal */}
      {isAdminAuthenticated() && showAdminForm && (
        <div className="admin-modal-overlay" onClick={() => {
          setShowAdminForm(false);
          setImagePreview('');
          setSelectedFileName('');
        }}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>{editingMovie ? 'Edit Movie' : 'Add New Movie'}</h3>
              <button 
                className="modal-close-btn"
                onClick={() => {
                  setShowAdminForm(false);
                  setImagePreview('');
                  setSelectedFileName('');
                }}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleAdminSubmit} className="admin-modal-form">
              <div className="form-grid">
                <div className="form-group">
                  <label>Title</label>
                  <input
                    type="text"
                    name="title"
                    value={adminFormData.title}
                    onChange={handleAdminFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Genre</label>
                  <input
                    type="text"
                    name="genre"
                    value={adminFormData.genre}
                    onChange={handleAdminFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Director</label>
                  <input
                    type="text"
                    name="director"
                    value={adminFormData.director}
                    onChange={handleAdminFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Release Date</label>
                  <input
                    type="text"
                    name="releaseDate"
                    value={adminFormData.releaseDate}
                    onChange={handleAdminFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Platform</label>
                  <input
                    type="text"
                    name="platform"
                    value={adminFormData.platform}
                    onChange={handleAdminFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Rating</label>
                  <select
                    name="rating"
                    value={adminFormData.rating}
                    onChange={handleAdminFormChange}
                    required
                  >
                    <option value="">Select Rating</option>
                    <option value="G">G</option>
                    <option value="PG">PG</option>
                    <option value="PG-13">PG-13</option>
                    <option value="R">R</option>
                    <option value="NC-17">NC-17</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    name="duration"
                    value={adminFormData.duration}
                    onChange={handleAdminFormChange}
                    placeholder="e.g., 120 min"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Year</label>
                  <input
                    type="text"
                    name="year"
                    value={adminFormData.year}
                    onChange={handleAdminFormChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Stars (Rating)</label>
                  <input
                    type="number"
                    name="stars"
                    value={adminFormData.stars}
                    onChange={handleAdminFormChange}
                    min="0"
                    max="5"
                    step="0.1"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Movie Image</label>
                  <div className="image-input-container">
                    <input
                      type="url"
                      name="imageUrl"
                      value={adminFormData.imageUrl}
                      onChange={handleAdminFormChange}
                      placeholder="Enter image URL (e.g., /images/movie-poster.jpg)"
                      className="image-url-input"
                    />
                    <div className="input-divider">OR</div>
                    <div className="file-input-wrapper">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="image-file-input"
                        id="movie-image-upload"
                      />
                      <label 
                        htmlFor="movie-image-upload" 
                        className={`file-input-label ${selectedFileName ? 'has-file' : ''}`}
                      >
                        {selectedFileName ? selectedFileName : 'Choose Image File'}
                      </label>
                      <small className="file-input-hint">Supports: JPG, PNG, WEBP (Max 5MB)</small>
                    </div>
                  </div>
                  {imagePreview && (
                    <div className="image-preview">
                      <img 
                        src={imagePreview} 
                        alt="Movie poster preview" 
                        className="preview-img"
                        onError={(e) => {
                          e.target.src = '/images/placeholder-movie.jpg';
                        }}
                      />
                      <button 
                        type="button" 
                        className="remove-image-btn"
                        onClick={() => {
                          setImagePreview('');
                          setSelectedFileName('');
                          setAdminFormData(prev => ({ ...prev, imageUrl: '' }));
                        }}
                      >
                        Remove Image
                      </button>
                    </div>
                  )}
                </div>
              </div>
              <div className="form-group full-width">
                <label>Description</label>
                <textarea
                  name="description"
                  value={adminFormData.description}
                  onChange={handleAdminFormChange}
                  rows="4"
                  required
                />
              </div>
              <div className="modal-actions">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowAdminForm(false);
                    setImagePreview('');
                    setSelectedFileName('');
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingMovie ? 'Update Movie' : 'Add Movie'}
                </button>
              </div>
            </form>
            {message && (
              <div className="admin-message">
                {message}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;