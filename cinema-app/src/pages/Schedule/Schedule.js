// src/pages/Schedule/Schedule.js
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Schedule.css';

const Schedule = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  // Generate calendar days for April
  const generateCalendarDays = () => {
    const daysInMonth = 30;
    const startDay = 1; // April 1st starts on Monday (adjust as needed)
    const days = [];
    
    // Add previous month's last few days
    const prevMonthDays = [31];
    prevMonthDays.forEach(day => {
      days.push({ day, isCurrentMonth: false });
    });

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

  return (
    <div className="schedule">
      {/* Header */}
      <header className="schedule-header">
        <div className="container">
          <div className="schedule-header-content">
            <h1 className="schedule-title">Schedule</h1>
            <Link to="/" className="home-link">Home</Link>
          </div>
        </div>
      </header>

      {/* Main Schedule Content */}
      <main className="schedule-main">
        <div className="container">
          <div className="schedule-content">
            
            {/* Calendar Section */}
            <div className="calendar-section">
              <div className="calendar-container">
                <div className="calendar-header">
                  <h2 className="month-title">April</h2>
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
        </div>
      </main>

      {/* Search Section */}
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
              <p>Selected: April {selectedDate} at {selectedTime}</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Schedule;