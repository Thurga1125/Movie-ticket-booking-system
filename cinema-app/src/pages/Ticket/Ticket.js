import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './Ticket.css';

const Ticket = () => {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Get booking details from location state or use default values if not available
  const { movie, showtime, seats, totalPrice, date } = location.state || {
    // Default values in case state is not passed
    movie: {
      id: 1,
      title: "Havoc",
      image: "/images/Havoc.jpeg",
      genre: "Action/Crime",
      rating: "R",
    },
    showtime: "2:30 PM",
    seats: ["D3", "D4", "D5"],
    totalPrice: 500,
    date: new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).replace(/\//g, '.')
  };

  // Generate a random ticket number for display purposes
  const ticketNumber = `TKT-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
  
  // Format the movie title for the page title
  const pageTitle = movie ? `${movie.title} Ticket` : 'Movie Ticket';
  
  return (
    <div className="ticket-container">
      <div className="ticket-card">
        <div className="ticket-header">
          <Link to="/booking" className="back-btn">
            <span className="back-icon">←</span>
          </Link>
          <h1 className="ticket-title">Your Ticket</h1>
        </div>
        
        <div className="ticket-content">
          <div className="ticket-poster">
            <img 
              src={movie?.image} 
              alt={movie?.title} 
              className="movie-poster-img"
              onError={(e) => {
                e.target.src = '/images/placeholder-movie.jpg';
              }}
            />
          </div>
          
          <div className="ticket-details">
            <div className="ticket-movie-poster">
              <img 
                src={movie?.image} 
                alt={movie?.title} 
                className="small-poster"
                onError={(e) => {
                  e.target.src = '/images/placeholder-movie.jpg';
                }}
              />
            </div>
            
            <div className="ticket-info">
              <div className="info-item">
                <span className="info-label">Movie Name :</span>
                <span className="info-value">{movie?.title}</span>
              </div>
              
              <div className="info-item">
                <span className="info-label">Date :</span>
                <span className="info-value">{date}</span>
              </div>
              
              <div className="info-item">
                <span className="info-label">Time :</span>
                <span className="info-value">{showtime}</span>
              </div>
              
              <div className="info-item">
                <span className="info-label">No.of seats:</span>
                <span className="info-value">{seats?.length || 0}</span>
              </div>
              
              <div className="info-item">
                <span className="info-label">Seat number:</span>
                <span className="info-value">{seats?.join(',')}</span>
              </div>
              
              <div className="info-item">
                <span className="info-label">Ticket #:</span>
                <span className="info-value">{ticketNumber}</span>
              </div>
              
              <div className="info-item">
                <span className="info-label">Price:</span>
                <span className="info-value">₹{totalPrice}</span>
              </div>
              
              <div className="rating">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="star">★</span>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        <div className="ticket-actions">
          
          <div className="barcode">
            {/* Generate a simple barcode representation */}
            {Array.from({ length: 30 }, (_, i) => (
              <div 
                key={i} 
                className="barcode-line" 
                style={{ 
                  height: Math.floor(Math.random() * 20) + 30 + 'px',
                  width: '2px',
                  margin: '0 1px',
                  background: '#000'
                }}
              />
            ))}
          </div>
          
          <div className="navigation-buttons">
            <Link to="/" className="nav-button">Home</Link>
            <Link to="/movies" className="nav-button">Movie</Link>
            <Link to="/schedule" className="nav-button">Schedule</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ticket;