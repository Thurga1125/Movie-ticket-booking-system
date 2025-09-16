// src/pages/Schedule/Schedule.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { shouldShowAdminEdit } from '../../utils/adminAuth';
import './Schedule.css';

const Schedule = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const isAdminMode = shouldShowAdminEdit(searchParams);
  
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const years = Array.from({ length: 10 }, (_, i) => currentYear - 5 + i);

  const handleMonthChange = (e) => {
    setCurrentMonth(parseInt(e.target.value));
  };

  const handleYearChange = (e) => {
    setCurrentYear(parseInt(e.target.value));
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  
  // Admin states
  const [showAdminForm, setShowAdminForm] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [schedules, setSchedules] = useState([
    {
      id: 1,
      movieTitle: 'Havoc',
      showDate: '2024-03-15',
      showTime: '10:30 AM',
      theater: 'Screen 1',
      availableSeats: 150,
      totalSeats: 200,
      ticketPrice: 250
    },
    {
      id: 2,
      movieTitle: 'Freaky Tales',
      showDate: '2024-03-15',
      showTime: '2:30 PM',
      theater: 'Screen 2',
      availableSeats: 180,
      totalSeats: 200,
      ticketPrice: 300
    },
    {
      id: 3,
      movieTitle: 'Sinners',
      showDate: '2024-03-16',
      showTime: '6:30 PM',
      theater: 'Screen 1',
      availableSeats: 120,
      totalSeats: 200,
      ticketPrice: 350
    }
  ]);
  
  const [adminFormData, setAdminFormData] = useState({
    movieTitle: '',
    showDate: '',
    showTime: '',
    theater: '',
    totalSeats: 200,
    ticketPrice: 250
  });
  
  const [message, setMessage] = useState('');

  // Generate calendar days for selected month and year
  const generateCalendarDays = () => {
    const firstDayOfMonth = new Date(selectedYear, selectedMonth, 1);
    const lastDayOfMonth = new Date(selectedYear, selectedMonth + 1, 0);
    const daysInMonth = lastDayOfMonth.getDate();
    const startDay = firstDayOfMonth.getDay() || 7; // Convert Sunday (0) to 7 for easier calculation
    const days = [];
    
    // Add previous month's last few days
    const lastDayOfPrevMonth = new Date(selectedYear, selectedMonth, 0).getDate();
    for (let i = startDay - 1; i > 0; i--) {
      days.push({ day: lastDayOfPrevMonth - i + 1, isCurrentMonth: false });
    }

    // Add current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, isCurrentMonth: true });
    }

    // Add next month's first few days to complete the grid
    const remainingSlots = 42 - days.length; // 6 rows × 7 days = 42
    for (let i = 1; i <= remainingSlots; i++) {
      days.push({ day: i, isCurrentMonth: false });
    }

    return days;
  };

  const calendarDays = generateCalendarDays();
  const timeSlots = ['10:30 AM', '2:30 PM', '6:30 PM', '10:30 PM'];
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  const handleDateClick = (day, isCurrentMonth) => {
    if (isCurrentMonth) {
      setSelectedDate(day);
    }
  };

  const handleTimeClick = (time) => {
    setSelectedTime(time);
  };

  const handleSearchMovies = () => {
    if (selectedDate && selectedTime) {
      // Navigate to movies with selected date and time
      navigate(`/now-playing?date=${selectedDate}&time=${selectedTime}`);
    } else {
      // Just navigate to movies page
      navigate('/now-playing');
    }
  };
  
  // Admin functions
  const handleAdminFormChange = (e) => {
    const { name, value } = e.target;
    setAdminFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleEditSchedule = (schedule) => {
    setEditingSchedule(schedule);
    setAdminFormData({
      movieTitle: schedule.movieTitle,
      showDate: schedule.showDate,
      showTime: schedule.showTime,
      theater: schedule.theater,
      totalSeats: schedule.totalSeats,
      ticketPrice: schedule.ticketPrice
    });
    setShowAdminForm(true);
  };
  
  const handleAdminSubmit = (e) => {
    e.preventDefault();
    if (editingSchedule) {
      // Update existing schedule
      setSchedules(prev => prev.map(s => 
        s.id === editingSchedule.id 
          ? { 
              ...s, 
              ...adminFormData,
              availableSeats: adminFormData.totalSeats // Reset available seats when updating total
            }
          : s
      ));
      setMessage('Schedule updated successfully!');
    } else {
      // Create new schedule
      const newSchedule = {
        id: schedules.length + 1,
        ...adminFormData,
        availableSeats: adminFormData.totalSeats
      };
      setSchedules(prev => [...prev, newSchedule]);
      setMessage('New schedule created successfully!');
    }
    
    // Reset form
    setShowAdminForm(false);
    setEditingSchedule(null);
    setAdminFormData({
      movieTitle: '',
      showDate: '',
      showTime: '',
      theater: '',
      totalSeats: 200,
      ticketPrice: 250
    });
  };
  
  const handleDeleteSchedule = (id) => {
    if (window.confirm('Are you sure you want to delete this schedule?')) {
      setSchedules(prev => prev.filter(s => s.id !== id));
      setMessage('Schedule deleted successfully!');
    }
  };

  return (
    <div className="schedule">
      {/* Header */}
      <header className="schedule-header">
        <div className="container">
          <div className="schedule-header-content">
            <h1 className="schedule-title">{isAdminMode ? 'Admin - Manage Schedules' : 'Schedule'}</h1>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              {isAdminMode && (
                <Link to="/admin-login" className="home-link" style={{ background: 'var(--color-primary)', padding: '0.5rem 1rem', borderRadius: '4px' }}>Admin Panel</Link>
              )}
              <Link to="/" className="home-link">Home</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Schedule Content */}
      <main className="schedule-main">
        <div className="container">
          {isAdminMode ? (
            // Admin Interface
            <div className="admin-schedule-content">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ color: 'white', margin: 0 }}>Schedule Management</h2>
                <button 
                  className="btn btn-primary" 
                  onClick={() => setShowAdminForm(true)}
                  style={{ padding: '0.75rem 1.5rem' }}
                >
                  Add New Schedule
                </button>
              </div>

              {/* Admin Form */}
              {showAdminForm && (
                <div style={{ 
                  background: 'rgba(0,0,0,0.8)', 
                  padding: '2rem', 
                  borderRadius: '12px', 
                  marginBottom: '2rem',
                  border: '1px solid rgba(255,255,255,0.2)'
                }}>
                  <h3 style={{ color: 'white', marginBottom: '1.5rem' }}>
                    {editingSchedule ? 'Edit Schedule' : 'Create New Schedule'}
                  </h3>
                  <form onSubmit={handleAdminSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
                    <div className="form-group">
                      <label style={{ color: 'white', marginBottom: '0.5rem', display: 'block' }}>Movie Title:</label>
                      <input
                        type="text"
                        name="movieTitle"
                        value={adminFormData.movieTitle}
                        onChange={handleAdminFormChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          borderRadius: '8px',
                          border: '1px solid rgba(255,255,255,0.3)',
                          background: 'rgba(255,255,255,0.1)',
                          color: 'white'
                        }}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label style={{ color: 'white', marginBottom: '0.5rem', display: 'block' }}>Show Date:</label>
                      <input
                        type="date"
                        name="showDate"
                        value={adminFormData.showDate}
                        onChange={handleAdminFormChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          borderRadius: '8px',
                          border: '1px solid rgba(255,255,255,0.3)',
                          background: 'rgba(255,255,255,0.1)',
                          color: 'white'
                        }}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label style={{ color: 'white', marginBottom: '0.5rem', display: 'block' }}>Show Time:</label>
                      <select
                        name="showTime"
                        value={adminFormData.showTime}
                        onChange={handleAdminFormChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          borderRadius: '8px',
                          border: '1px solid rgba(255,255,255,0.3)',
                          background: 'rgba(255,255,255,0.1)',
                          color: 'white'
                        }}
                        required
                      >
                        <option value="">Select Time</option>
                        <option value="10:30 AM">10:30 AM</option>
                        <option value="2:30 PM">2:30 PM</option>
                        <option value="6:30 PM">6:30 PM</option>
                        <option value="10:30 PM">10:30 PM</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label style={{ color: 'white', marginBottom: '0.5rem', display: 'block' }}>Theater:</label>
                      <select
                        name="theater"
                        value={adminFormData.theater}
                        onChange={handleAdminFormChange}
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          borderRadius: '8px',
                          border: '1px solid rgba(255,255,255,0.3)',
                          background: 'rgba(255,255,255,0.1)',
                          color: 'white'
                        }}
                        required
                      >
                        <option value="">Select Screen</option>
                        <option value="Screen 1">Screen 1</option>
                        <option value="Screen 2">Screen 2</option>
                        <option value="Screen 3">Screen 3</option>
                        <option value="IMAX">IMAX</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label style={{ color: 'white', marginBottom: '0.5rem', display: 'block' }}>Total Seats:</label>
                      <input
                        type="number"
                        name="totalSeats"
                        value={adminFormData.totalSeats}
                        onChange={handleAdminFormChange}
                        min="50"
                        max="500"
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          borderRadius: '8px',
                          border: '1px solid rgba(255,255,255,0.3)',
                          background: 'rgba(255,255,255,0.1)',
                          color: 'white'
                        }}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label style={{ color: 'white', marginBottom: '0.5rem', display: 'block' }}>Ticket Price (₹):</label>
                      <input
                        type="number"
                        name="ticketPrice"
                        value={adminFormData.ticketPrice}
                        onChange={handleAdminFormChange}
                        min="100"
                        max="1000"
                        style={{
                          width: '100%',
                          padding: '0.75rem',
                          borderRadius: '8px',
                          border: '1px solid rgba(255,255,255,0.3)',
                          background: 'rgba(255,255,255,0.1)',
                          color: 'white'
                        }}
                        required
                      />
                    </div>

                    <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                      <button type="submit" className="btn btn-primary">
                        {editingSchedule ? 'Update Schedule' : 'Create Schedule'}
                      </button>
                      <button 
                        type="button" 
                        onClick={() => {
                          setShowAdminForm(false);
                          setEditingSchedule(null);
                        }}
                        className="btn btn-secondary"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Schedules List */}
              <div style={{ display: 'grid', gap: '1rem' }}>
                <h3 style={{ color: 'white', marginBottom: '1rem' }}>Current Schedules</h3>
                {schedules.map(schedule => (
                  <div key={schedule.id} style={{
                    background: 'rgba(0,0,0,0.8)',
                    padding: '1.5rem',
                    borderRadius: '12px',
                    border: '2px solid var(--color-primary)',
                    display: 'grid',
                    gridTemplateColumns: '1fr auto',
                    gap: '1rem',
                    alignItems: 'center'
                  }}>
                    <div>
                      <h4 style={{ color: 'white', margin: '0 0 0.5rem 0', fontSize: '1.2rem' }}>
                        {schedule.movieTitle}
                      </h4>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.5rem', color: '#ccc' }}>
                        <p style={{ margin: 0 }}><strong>Date:</strong> {new Date(schedule.showDate).toLocaleDateString()}</p>
                        <p style={{ margin: 0 }}><strong>Time:</strong> {schedule.showTime}</p>
                        <p style={{ margin: 0 }}><strong>Screen:</strong> {schedule.theater}</p>
                        <p style={{ margin: 0 }}><strong>Price:</strong> ₹{schedule.ticketPrice}</p>
                        <p style={{ margin: 0 }}><strong>Seats:</strong> {schedule.availableSeats}/{schedule.totalSeats} available</p>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button
                        onClick={() => handleEditSchedule(schedule)}
                        className="btn btn-primary"
                        style={{ padding: '0.5rem 1rem' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteSchedule(schedule.id)}
                        className="btn"
                        style={{ 
                          padding: '0.5rem 1rem',
                          background: '#dc3545',
                          color: 'white'
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              
              {message && (
                <div style={{
                  background: 'rgba(40, 167, 69, 0.2)',
                  border: '1px solid rgba(40, 167, 69, 0.5)',
                  color: '#4ade80',
                  padding: '1rem',
                  borderRadius: '8px',
                  marginTop: '1rem',
                  textAlign: 'center'
                }}>
                  {message}
                </div>
              )}
            </div>
          ) : (
            // Regular User Interface
            <div className="schedule-content">
            
            {/* Calendar Section */}
            <div className="calendar-section">
              <div className="calendar-container">
                <div className="calendar-header">
                  <button onClick={() => setSelectedMonth(prev => prev === 0 ? 11 : prev - 1)} className="month-nav">&lt;</button>
                  <div className="month-year-selector">
                    <select 
                      value={selectedMonth} 
                      onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                      className="month-select"
                    >
                      {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((month, index) => (
                        <option key={month} value={index}>{month}</option>
                      ))}
                    </select>
                    <select 
                      value={selectedYear} 
                      onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                      className="year-select"
                    >
                      {Array.from({length: 10}, (_, i) => new Date().getFullYear() + i).map(year => (
                        <option key={year} value={year}>{year}</option>
                      ))}
                    </select>
                  </div>
                  <button onClick={() => setSelectedMonth(prev => prev === 11 ? 0 : prev + 1)} className="month-nav">&gt;</button>
                </div>
                
                <div className="calendar-grid">
                  {/* Week day headers */}
                  <div className="week-headers">
                    {weekDays.map(day => (
                      <div key={day} className="week-header">{day}</div>
                    ))}
                  </div>
                  
                  {/* Calendar days */}
                  <div className="calendar-days">
                    {calendarDays.map((dayObj, index) => (
                      <button
                        key={index}
                        className={`calendar-day ${
                          !dayObj.isCurrentMonth ? 'other-month' : ''
                        } ${
                          selectedDate === dayObj.day && dayObj.isCurrentMonth ? 'selected' : ''
                        }`}
                        onClick={() => handleDateClick(dayObj.day, dayObj.isCurrentMonth)}
                        disabled={!dayObj.isCurrentMonth}
                      >
                        {dayObj.day}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Time Slots Section */}
            <div className="time-slots-section">
              <div className="time-slots-container">
                <h3 className="time-slots-title">Show Times</h3>
                <div className="time-slots">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      className={`time-slot ${selectedTime === time ? 'selected' : ''}`}
                      onClick={() => handleTimeClick(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            </div>
          )}
        </div>
      </main>

      {!isAdminMode && (
        <section className="search-movies-section">
          <div className="container">
            <button 
              className="search-movies-btn"
              onClick={handleSearchMovies}
            >
              Click Here to search the available movies
            </button>
            
            {selectedDate && selectedTime && (
              <div className="selection-summary">
                <p>Selected: {new Date(selectedYear, selectedMonth, selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} at {selectedTime}</p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};

export default Schedule;