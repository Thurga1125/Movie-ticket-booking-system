import React, { useState, useEffect } from 'react';
import { scheduleAPI, movieAPI } from '../../services/apiService';
import './AdminEditSchedule.css';

const AdminEditSchedule = () => {
  const [schedules, setSchedules] = useState([]);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [formData, setFormData] = useState({
    movieId: '',
    date: '',
    hall: 'Hall 1',
    showtime: '',
    price: 500,
    totalSeats: 100,
    availableSeats: 100
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [schedulesResponse, moviesResponse] = await Promise.all([
        scheduleAPI.getAllSchedules(),
        movieAPI.getAllMovies()
      ]);
      
      setSchedules(schedulesResponse.data);
      setMovies(moviesResponse.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
      setError('Failed to fetch data from backend');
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

  const handleNumberInputChange = (e) => {
    const { name, value } = e.target;
    const numValue = value === '' ? 0 : Number(value);
    setFormData(prev => ({
      ...prev,
      [name]: numValue,
      // Auto-update available seats when total seats change
      ...(name === 'totalSeats' && !editingSchedule ? { availableSeats: numValue } : {})
    }));
  };

  const resetForm = () => {
    setFormData({
      movieId: '',
      date: '',
      hall: 'Hall 1',
      showtime: '',
      price: 500,
      totalSeats: 100,
      availableSeats: 100
    });
    setEditingSchedule(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Validate form data
      if (!formData.movieId || !formData.date || !formData.showtime) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }

      if (formData.availableSeats > formData.totalSeats) {
        setError('Available seats cannot exceed total seats');
        setLoading(false);
        return;
      }

      const scheduleData = {
        movieId: Number(formData.movieId),
        date: formData.date,
        hall: formData.hall,
        showtime: formData.showtime,
        price: Number(formData.price),
        totalSeats: Number(formData.totalSeats),
        availableSeats: Number(formData.availableSeats)
      };

      let response;
      if (editingSchedule) {
        response = await scheduleAPI.updateSchedule(editingSchedule.id, scheduleData);
        setSchedules(schedules.map(s => s.id === editingSchedule.id ? response.data : s));
      } else {
        response = await scheduleAPI.createSchedule(scheduleData);
        setSchedules([response.data, ...schedules]);
      }
      
      resetForm();
      setShowForm(false);
    } catch (error) {
      console.error('Failed to save schedule:', error);
      setError(error.message || 'Failed to save schedule');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (schedule) => {
    setEditingSchedule(schedule);
    setFormData({
      movieId: schedule.movieId.toString(),
      date: schedule.date,
      hall: schedule.hall,
      showtime: schedule.showtime,
      price: schedule.price,
      totalSeats: schedule.totalSeats,
      availableSeats: schedule.availableSeats
    });
    setShowForm(true);
  };

  const handleDelete = async (scheduleId) => {
    if (!window.confirm('Are you sure you want to delete this schedule?')) {
      return;
    }

    try {
      await scheduleAPI.deleteSchedule(scheduleId);
      setSchedules(schedules.filter(s => s.id !== scheduleId));
    } catch (error) {
      console.error('Failed to delete schedule:', error);
      setError(error.message || 'Failed to delete schedule');
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getMovieTitle = (movieId) => {
    const movie = movies.find(m => m.id === movieId);
    return movie ? movie.title : 'Unknown Movie';
  };

  const getMovieImage = (movieId) => {
    const movie = movies.find(m => m.id === movieId);
    return movie ? movie.image : 'https://via.placeholder.com/100x150/ccc/888?text=Movie';
  };

  if (loading && schedules.length === 0) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="admin-edit-schedule">
      <div className="admin-header">
        <h1>Manage Schedules</h1>
        <button 
          className="btn btn-primary"
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
        >
          Add New Schedule
        </button>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {showForm && (
        <div className="schedule-form-container">
          <h2>{editingSchedule ? 'Edit Schedule' : 'Add New Schedule'}</h2>
          <form onSubmit={handleSubmit} className="schedule-form">
            <div className="form-row">
              <div className="form-group">
                <label>Movie *</label>
                <select
                  name="movieId"
                  value={formData.movieId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select a movie</option>
                  {movies.map(movie => (
                    <option key={movie.id} value={movie.id}>
                      {movie.title} ({movie.status === 'NOW_PLAYING' ? 'Now Playing' : 'Upcoming'})
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Hall *</label>
                <select
                  name="hall"
                  value={formData.hall}
                  onChange={handleInputChange}
                  required
                >
                  <option value="Hall 1">Hall 1</option>
                  <option value="Hall 2">Hall 2</option>
                  <option value="Hall 3">Hall 3</option>
                  <option value="IMAX">IMAX</option>
                  <option value="VIP">VIP Hall</option>
                </select>
              </div>
              <div className="form-group">
                <label>Showtime *</label>
                <input
                  type="time"
                  name="showtime"
                  value={formData.showtime}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleNumberInputChange}
                  min="0"
                  step="50"
                  required
                />
              </div>
              <div className="form-group">
                <label>Total Seats *</label>
                <input
                  type="number"
                  name="totalSeats"
                  value={formData.totalSeats}
                  onChange={handleNumberInputChange}
                  min="1"
                  max="300"
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Available Seats *</label>
                <input
                  type="number"
                  name="availableSeats"
                  value={formData.availableSeats}
                  onChange={handleNumberInputChange}
                  min="0"
                  max={formData.totalSeats}
                  required
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? 'Saving...' : (editingSchedule ? 'Update Schedule' : 'Add Schedule')}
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

      <div className="schedules-list">
        <h2>Current Schedules ({schedules.length})</h2>
        <div className="schedules-grid">
          {schedules.map(schedule => (
            <div key={schedule.id} className="schedule-card">
              <div className="schedule-header">
                <div className="schedule-movie">
                  <img src={getMovieImage(schedule.movieId)} alt={getMovieTitle(schedule.movieId)} />
                  <div className="movie-details">
                    <h3>{getMovieTitle(schedule.movieId)}</h3>
                    <p className="hall">{schedule.hall}</p>
                  </div>
                </div>
              </div>
              
              <div className="schedule-info">
                <p><strong>Date:</strong> {formatDate(schedule.date)}</p>
                <p><strong>Showtime:</strong> {schedule.showtime}</p>
                <p><strong>Price:</strong> ₹{schedule.price}</p>
                <p><strong>Seats:</strong> {schedule.availableSeats}/{schedule.totalSeats} available</p>
                
                <div className="seat-availability">
                  <div className="availability-bar">
                    <div 
                      className="availability-fill" 
                      style={{ width: `${(schedule.availableSeats / schedule.totalSeats) * 100}%` }}
                    ></div>
                  </div>
                  <span className="availability-text">
                    {Math.round((schedule.availableSeats / schedule.totalSeats) * 100)}% available
                  </span>
                </div>
              </div>

              <div className="schedule-actions">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleEdit(schedule)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(schedule.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {schedules.length === 0 && !loading && (
          <div className="no-schedules">
            <p>No schedules found. Create your first schedule to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminEditSchedule;
