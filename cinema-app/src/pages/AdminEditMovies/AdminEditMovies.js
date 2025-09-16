// src/pages/AdminEditMovies/AdminEditMovies.js
import React, { useState, useEffect } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { movieAPI } from '../../services/apiService';
import './AdminEditMovies.css';

const AdminEditMovies = () => {
  const { adminToken, admin } = useAdmin();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingMovie, setEditingMovie] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    image: '',
    banner: '',
    director: '',
    description: '',
    releaseDate: '',
    platform: '',
    genre: '',
    rating: '',
    stars: 0,
    duration: '',
    year: '',
    status: 'nowPlaying'
  });

  const [starring, setStarring] = useState([{ name: '', photo: '' }]);
  const [trailers, setTrailers] = useState([{ id: '', title: '', thumbnail: '' }]);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await movieAPI.getAllMovies();
      setMovies(response.data);
    } catch (error) {
      console.error('Failed to fetch movies:', error);
      setError('Failed to fetch movies from backend');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        setError('Please upload only JPG or PNG files.');
        return;
      }
      
      // Validate file size (limit to 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('File size should be less than 5MB.');
        return;
      }
      
      // Convert to base64 for preview and storage
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64String = event.target.result;
        setFormData(prev => ({
          ...prev,
          image: base64String
        }));
        setError(''); // Clear any previous errors
      };
      reader.onerror = () => {
        setError('Error reading file. Please try again.');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleActorImageUpload = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        setError('Please upload only JPG or PNG files for actor photos.');
        return;
      }
      
      // Validate file size (limit to 2MB for actor photos)
      if (file.size > 2 * 1024 * 1024) {
        setError('Actor photo size should be less than 2MB.');
        return;
      }
      
      // Convert to base64 for preview and storage
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64String = event.target.result;
        handleStarringChange(index, 'photo', base64String);
        setError(''); // Clear any previous errors
      };
      reader.onerror = () => {
        setError('Error reading actor photo. Please try again.');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleTrailerThumbnailUpload = (e, index) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        setError('Please upload only JPG or PNG files for trailer thumbnails.');
        return;
      }
      
      // Validate file size (limit to 2MB for thumbnails)
      if (file.size > 2 * 1024 * 1024) {
        setError('Trailer thumbnail size should be less than 2MB.');
        return;
      }
      
      // Convert to base64 for preview and storage
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64String = event.target.result;
        handleTrailerChange(index, 'thumbnail', base64String);
        setError(''); // Clear any previous errors
      };
      reader.onerror = () => {
        setError('Error reading trailer thumbnail. Please try again.');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleStarringChange = (index, field, value) => {
    const newStarring = [...starring];
    newStarring[index][field] = value;
    setStarring(newStarring);
  };

  const addStarring = () => {
    setStarring([...starring, { name: '', photo: '' }]);
  };

  const removeStarring = (index) => {
    const newStarring = starring.filter((_, i) => i !== index);
    setStarring(newStarring);
  };

  const handleTrailerChange = (index, field, value) => {
    const newTrailers = [...trailers];
    newTrailers[index][field] = value;
    setTrailers(newTrailers);
  };

  const addTrailer = () => {
    setTrailers([...trailers, { id: '', title: '', thumbnail: '' }]);
  };

  const removeTrailer = (index) => {
    const newTrailers = trailers.filter((_, i) => i !== index);
    setTrailers(newTrailers);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      image: '',
      banner: '',
      director: '',
      description: '',
      releaseDate: '',
      platform: '',
      genre: '',
      rating: '',
      stars: 0,
      duration: '',
      year: '',
      status: 'nowPlaying'
    });
    setStarring([{ name: '', photo: '' }]);
    setTrailers([{ id: '', title: '', thumbnail: '' }]);
    setEditingMovie(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const movieData = {
        ...formData,
        status: formData.status === 'nowPlaying' ? 'NOW_PLAYING' : 'UPCOMING',
        starring: starring.filter(s => s.name && s.photo),
        trailers: trailers.filter(t => t.id && t.title && t.thumbnail)
      };

      let response;
      if (editingMovie) {
        response = await movieAPI.updateMovie(editingMovie.id, movieData);
        setMovies(movies.map(m => m.id === editingMovie.id ? response.data : m));
      } else {
        response = await movieAPI.createMovie(movieData);
        setMovies([response.data, ...movies]);
      }
      
      resetForm();
      setShowForm(false);
    } catch (error) {
      console.error('Failed to save movie:', error);
      setError(error.message || 'Failed to save movie');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (movie) => {
    setEditingMovie(movie);
    setFormData({
      title: movie.title,
      image: movie.image,
      banner: movie.banner || movie.image,
      director: movie.director,
      description: movie.description,
      releaseDate: movie.releaseDate,
      platform: movie.platform,
      genre: movie.genre,
      rating: movie.rating,
      stars: movie.stars,
      duration: movie.duration,
      year: movie.year,
      status: movie.status === 'NOW_PLAYING' ? 'nowPlaying' : 'upcoming'
    });
    setStarring(movie.starring && movie.starring.length > 0 ? movie.starring : [{ name: '', photo: '' }]);
    setTrailers(movie.trailers && movie.trailers.length > 0 ? movie.trailers : [{ id: '', title: '', thumbnail: '' }]);
    setShowForm(true);
  };

  const handleDelete = async (movieId) => {
    if (!window.confirm('Are you sure you want to delete this movie?')) {
      return;
    }

    try {
      await movieAPI.deleteMovie(movieId);
      setMovies(movies.filter(m => m.id !== movieId));
    } catch (error) {
      console.error('Failed to delete movie:', error);
      setError(error.message || 'Failed to delete movie');
    }
  };

  if (loading && movies.length === 0) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="admin-edit-movies">
      <div className="admin-header">
        <h1>Manage Movies</h1>
        <button 
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          Add New Movie
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {showForm && (
        <div className="movie-form-container">
          <h2>{editingMovie ? 'Edit Movie' : 'Add New Movie'}</h2>
          <form onSubmit={handleSubmit} className="movie-form">
            <div className="form-row">
              <div className="form-group">
                <label>Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Genre *</label>
                <input
                  type="text"
                  name="genre"
                  value={formData.genre}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Director *</label>
                <input
                  type="text"
                  name="director"
                  value={formData.director}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Rating *</label>
                <input
                  type="text"
                  name="rating"
                  value={formData.rating}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Release Date *</label>
                <input
                  type="text"
                  name="releaseDate"
                  value={formData.releaseDate}
                  onChange={handleInputChange}
                  placeholder="DD.MM.YYYY"
                  required
                />
              </div>
              <div className="form-group">
                <label>Year *</label>
                <input
                  type="text"
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Duration *</label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  placeholder="120 min"
                  required
                />
              </div>
              <div className="form-group">
                <label>Stars (0-5) *</label>
                <input
                  type="number"
                  name="stars"
                  value={formData.stars}
                  onChange={handleInputChange}
                  min="0"
                  max="5"
                  step="0.1"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Platform *</label>
                <input
                  type="text"
                  name="platform"
                  value={formData.platform}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Status *</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  required
                >
                  <option value="nowPlaying">Now Playing</option>
                  <option value="upcoming">Upcoming</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>Movie Image *</label>
              <input
                type="file"
                name="image"
                accept=".jpg,.jpeg,.png"
                onChange={handleImageUpload}
                required={!editingMovie}
              />
              {(formData.image || editingMovie?.image) && (
                <div className="image-preview">
                  <img 
                    src={formData.image || editingMovie?.image} 
                    alt="Movie preview" 
                    style={{maxWidth: '200px', maxHeight: '200px', marginTop: '10px', borderRadius: '8px'}}
                  />
                </div>
              )}
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="4"
                required
              />
            </div>

            <div className="form-section">
              <h3>Starring</h3>
              {starring.map((star, index) => (
                <div key={index} className="starring-item">
                  <div className="actor-input-group">
                    <div className="form-group">
                      <label>Actor Name</label>
                      <input
                        type="text"
                        placeholder="Actor name"
                        value={star.name}
                        onChange={(e) => handleStarringChange(index, 'name', e.target.value)}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Photo Upload</label>
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        onChange={(e) => handleActorImageUpload(e, index)}
                        className="file-input"
                      />
                      <small>Upload JPG or PNG (max 2MB)</small>
                    </div>
                    
                  </div>
                  
                  {star.photo && (
                    <div className="image-preview">
                      <img 
                        src={star.photo} 
                        alt={`${star.name} preview`} 
                        style={{maxWidth: '100px', maxHeight: '100px', marginTop: '10px', borderRadius: '8px', objectFit: 'cover'}}
                      />
                    </div>
                  )}
                  
                  {starring.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm remove-btn"
                      onClick={() => removeStarring(index)}
                    >
                      Remove Actor
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={addStarring}
              >
                Add Actor
              </button>
            </div>

            <div className="form-section">
              <h3>Trailers</h3>
              {trailers.map((trailer, index) => (
                <div key={index} className="trailer-item">
                  <div className="trailer-input-group">
                    <div className="form-group">
                      <label>Trailer Title</label>
                      <input
                        type="text"
                        placeholder="Trailer title"
                        value={trailer.title}
                        onChange={(e) => handleTrailerChange(index, 'title', e.target.value)}
                      />
                    </div>
                    
                    <div className="form-group">
                      <label>Thumbnail Upload</label>
                      <input
                        type="file"
                        accept=".jpg,.jpeg,.png"
                        onChange={(e) => handleTrailerThumbnailUpload(e, index)}
                        className="file-input"
                      />
                      <small>Upload JPG or PNG (max 2MB)</small>
                    </div>
                  </div>
                  
                  {trailer.thumbnail && (
                    <div className="image-preview">
                      <img 
                        src={trailer.thumbnail} 
                        alt={`${trailer.title} thumbnail`} 
                        style={{maxWidth: '100px', maxHeight: '60px', marginTop: '10px', borderRadius: '8px', objectFit: 'cover'}}
                      />
                    </div>
                  )}
                  
                  {trailers.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-danger btn-sm remove-btn"
                      onClick={() => removeTrailer(index)}
                    >
                      Remove Trailer
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={addTrailer}
              >
                Add Trailer
              </button>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Saving...' : (editingMovie ? 'Update Movie' : 'Add Movie')}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="movies-list">
        <h2>Current Movies ({movies.length})</h2>
        <div className="movies-grid">
          {movies.map(movie => (
            <div key={movie.id} className="movie-card">
              <div className="movie-image">
                <img src={movie.image} alt={movie.title} />
                <div className="movie-status">
                  {movie.status === 'NOW_PLAYING' ? 'Now Playing' : 'Upcoming'}
                </div>
              </div>
              <div className="movie-info">
                <h3>{movie.title}</h3>
                <p><strong>Genre:</strong> {movie.genre}</p>
                <p><strong>Director:</strong> {movie.director}</p>
                <p><strong>Rating:</strong> {movie.rating}</p>
                <p><strong>Stars:</strong> {movie.stars}/5</p>
                <p><strong>Duration:</strong> {movie.duration}</p>
                <p><strong>Year:</strong> {movie.year}</p>
              </div>
              <div className="movie-actions">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleEdit(movie)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(movie.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminEditMovies;