// src/pages/Booking/Booking.js
import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import './Booking.css';

const Booking = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedShowtime, setSelectedShowtime] = useState(null);

  // Movie data
  const movies = [
    {
      id: 1,
      title: "Havoc",
      image: "/images/Havoc.jpeg",
      genre: "Action/Crime",
      rating: "R",
      stars: 4.5,
      duration: "104 min",
      year: "2024"
    },
    {
      id: 2,
      title: "Freaky Tales",
      image: "/images/Freaky.jpeg",
      genre: "Drama/Comedy",
      rating: "R",
      stars: 4.0,
      duration: "117 min",
      year: "2024"
    },
    {
      id: 3,
      title: "Sinners",
      image: "/images/Sinners.jpg",
      genre: "Thriller/Drama",
      rating: "R",
      stars: 4.2,
      duration: "110 min",
      year: "2024"
    },
    {
      id: 4,
      title: "Bridget Jones: Mad About the Boy",
      image: "/images/Bridget.jpeg",
      genre: "Comedy/Romance",
      rating: "R",
      stars: 4.0,
      duration: "120 min",
      year: "2024"
    }
  ];

  // Showtimes
  const showtimes = [
    "10:30 AM",
    "2:00 PM",
    "6:30 PM",
    "10:30 PM"
  ];

  // If specific movie ID is provided, show booking interface for that movie
  if (id) {
    const movieId = parseInt(id, 10);
    const selectedMovie = movies.find(movie => movie.id === movieId);

    if (!selectedMovie) {
      return (
        <div className="booking-error">
          <div className="container">
            <h2>Movie not found</h2>
            <p>Sorry, we couldn't find the movie you're looking for.</p>
            <Link to="/booking" className="btn-primary">View All Movies</Link>
          </div>
        </div>
      );
    }

    const handleShowtimeSelect = (time) => {
      setSelectedShowtime(time);
    };

    const handleSeatToggle = (seatId) => {
      if (selectedSeats.includes(seatId)) {
        setSelectedSeats(selectedSeats.filter(id => id !== seatId));
      } else {
        setSelectedSeats([...selectedSeats, seatId]);
      }
    };

    const handleConfirm = () => {
      if (selectedSeats.length > 0 && selectedShowtime) {
        // Get current date in DD.MM.YYYY format for non-scheduled direct booking
        const today = new Date();
        const day = String(today.getDate()).padStart(2, '0');
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const year = today.getFullYear();
        const currentDate = `${day}.${month}.${year}`;
        
        // Calculate total price based on number of seats at 500 Rs per seat
        const totalPrice = selectedSeats.length * 500;
        
        // Navigate to the payment page with booking details
        navigate('/payment', { 
          state: { 
            movie: selectedMovie,
            showtime: selectedShowtime,
            seats: selectedSeats,
            totalPrice: totalPrice,
            date: currentDate
          } 
        });
      } else {
        alert('Please select seats and showtime');
      }
    };

    // Generate seats grid
    const generateSeats = () => {
      const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
      const seatsPerRow = 10;
      const seatGrid = [];

      rows.forEach(row => {
        const rowSeats = [];
        for (let i = 1; i <= seatsPerRow; i++) {
          const seatId = `${row}${i}`;
          const isSelected = selectedSeats.includes(seatId);
          const isAvailable = Math.random() > 0.2; // Randomly mark some seats as unavailable

          rowSeats.push(
            <div 
              key={seatId} 
              className={`seat ${isSelected ? 'selected' : ''} ${!isAvailable ? 'unavailable' : ''}`}
              onClick={() => isAvailable && handleSeatToggle(seatId)}
            >
              {seatId}
            </div>
          );
        }
        seatGrid.push(
          <div key={row} className="seat-row">
            <div className="row-label">{row}</div>
            <div className="seats">{rowSeats}</div>
          </div>
        );
      });

      return seatGrid;
    };

    return (
      <div className="movie-booking-page">
        <div className="booking-header" style={{ backgroundImage: `url(${selectedMovie.image})` }}>
          <div className="booking-header-overlay">
            <div className="container">
              <Link to="/booking" className="back-btn">
                <span className="back-icon">←</span>
                Back to Movies
              </Link>
              <h1 className="booking-title">{selectedMovie.title}</h1>
              <div className="booking-meta">
                <span className="rating-badge">{selectedMovie.rating}</span>
                <span className="meta-item">{selectedMovie.duration}</span>
                <span className="meta-item">{selectedMovie.genre}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="booking-content">
          <div className="container">
            <div className="booking-section">
              <h2 className="section-title">Select Showtime</h2>
              <div className="showtimes">
                {showtimes.map(time => (
                  <button
                    key={time}
                    className={`showtime-btn ${selectedShowtime === time ? 'selected' : ''}`}
                    onClick={() => handleShowtimeSelect(time)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div className="booking-section">
              <h2 className="section-title">Select Seats</h2>
              <div className="screen-container">
                <div className="screen">Screen</div>
              </div>
              <div className="seat-legend">
                <div className="legend-item">
                  <div className="seat-example available"></div>
                  <span>Available</span>
                </div>
                <div className="legend-item">
                  <div className="seat-example selected"></div>
                  <span>Selected</span>
                </div>
                <div className="legend-item">
                  <div className="seat-example unavailable"></div>
                  <span>Unavailable</span>
                </div>
              </div>
              <div className="seats-container">
                {generateSeats()}
              </div>
            </div>

            <div className="booking-summary">
              <div className="summary-details">
                <div className="summary-item">
                  <span>Movie:</span>
                  <span>{selectedMovie.title}</span>
                </div>
                {selectedShowtime && (
                  <div className="summary-item">
                    <span>Showtime:</span>
                    <span>{selectedShowtime}</span>
                  </div>
                )}
                {selectedSeats.length > 0 && (
                  <div className="summary-item">
                    <span>Seats:</span>
                    <span>{selectedSeats.join(', ')}</span>
                  </div>
                )}
                <div className="summary-item total">
                  <span>Total:</span>
                  <span>₹{selectedSeats.length * 500}</span>
                </div>
              </div>
              <button 
                className="confirm-btn"
                onClick={handleConfirm}
                disabled={selectedSeats.length === 0 || !selectedShowtime}
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // If no specific movie ID, show the movie selection page
  return (
    <div className="booking-page">
      <div className="container">
        <h1 className="page-title">Book Movie Tickets</h1>
        <p className="page-subtitle">Select a movie to book tickets</p>
        
        <div className="movies-booking-grid">
          {movies.map(movie => (
            <div key={movie.id} className="movie-booking-card">
              <div className="movie-poster">
                <img 
                  src={movie.image} 
                  alt={movie.title} 
                  className="movie-poster-img"
                  onError={(e) => {
                    e.target.src = '/images/placeholder-movie.jpg';
                  }}
                />
              </div>
              <div className="movie-info">
                <h3 className="movie-title">{movie.title}</h3>
                <div className="movie-meta">
                  <span className="genre">{movie.genre}</span>
                  <span className="duration">{movie.duration}</span>
                </div>
                <div className="movie-rating">
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`star ${i < Math.floor(movie.stars) ? 'filled' : 'empty'}`}>★</span>
                    ))}
                  </div>
                </div>
                <Link to={`/booking/${movie.id}`} className="book-now-btn">
                  Book Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Booking;