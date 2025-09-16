// src/pages/About/About.js
import React from 'react';
import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Header */}
      <header className="about-header">
        <div className="about-container">
          <h1 className="about-title">About GK Cinemas</h1>
          <p className="about-subtitle">
            Experience the magic of cinema in state-of-the-art theaters with premium comfort and cutting-edge technology.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="about-main">
        <div className="about-container">
          {/* Our Story Section */}
          <section className="about-section">
            <h2 className="section-title">Our Story</h2>
            <div className="about-content">
              <div className="about-text">
                <p>
                  Founded in 2010, GK Cinemas began with a simple vision: to create an extraordinary movie-going experience that combines luxury, technology, and passion for cinema. What started as a single screen in the heart of the city has now grown into a chain of premium theaters across the country.
                </p>
                <p>
                  Our journey has been defined by our commitment to innovation and customer satisfaction. We were the first in the region to introduce 4K projection, Dolby Atmos sound systems, and recliner seating as standard features in all our theaters.
                </p>
                <p>
                  Today, GK Cinemas stands as a testament to our dedication to the art of cinema and our promise to provide an unparalleled entertainment experience for movie lovers of all ages.
                </p>
              </div>
              <div className="about-image">
                <img 
                  src="/images/Theater.jpeg" 
                  alt="GK Cinemas Theater"
                  onError={(e) => {
                    e.target.src = '/images/placeholder-theater.jpg';
                  }}
                />
              </div>
            </div>
          </section>

          {/* Mission & Values Section */}
          <section className="about-section">
            <h2 className="section-title">Our Mission & Values</h2>
            <div className="about-text">
              <p>
                At GK Cinemas, our mission is to transform the ordinary into the extraordinary. We believe that watching a movie should be more than just seeing images on a screen—it should be an immersive journey that engages all your senses and creates lasting memories.
              </p>
            </div>
            <div className="mission-values">
              <div className="value-card">
                <div className="value-icon">🎬</div>
                <h3 className="value-title">Excellence</h3>
                <p className="value-description">
                  We strive for excellence in every aspect of our service, from picture and sound quality to customer care and comfort.
                </p>
              </div>
              <div className="value-card">
                <div className="value-icon">🌟</div>
                <h3 className="value-title">Innovation</h3>
                <p className="value-description">
                  We continuously embrace new technologies and ideas to enhance the cinema experience for our guests.
                </p>
              </div>
              <div className="value-card">
                <div className="value-icon">❤️</div>
                <h3 className="value-title">Passion</h3>
                <p className="value-description">
                  Our love for cinema drives everything we do, inspiring us to create magical moments for every moviegoer.
                </p>
              </div>
            </div>
          </section>

          {/* Our Team Section */}
          <section className="about-section team-section">
            <h2 className="section-title">Meet Our Team</h2>
            <div className="about-text">
              <p>
                The heart of GK Cinemas is our dedicated team of cinema enthusiasts who work tirelessly to bring you the best movie experience possible.
              </p>
            </div>
            <div className="team-grid">
              <div className="team-member">
                <div className="member-image">
                  <img 
                    src="/images/profile.webp" 
                    alt="John Doe"
                    onError={(e) => {
                      e.target.src = '/images/placeholder-profile.jpg';
                    }}
                  />
                </div>
                <div className="member-info">
                  <h3 className="member-name">John Doe</h3>
                  <p className="member-role">Founder & CEO</p>
                  <p className="member-bio">
                    With over 20 years in the entertainment industry, John's vision and leadership have been instrumental in GK Cinemas' success.
                  </p>
                </div>
              </div>
              <div className="team-member">
                <div className="member-image">
                  <img 
                    src="/images/profile.webp" 
                    alt="Jane Smith"
                    onError={(e) => {
                      e.target.src = '/images/placeholder-profile.jpg';
                    }}
                  />
                </div>
                <div className="member-info">
                  <h3 className="member-name">Jane Smith</h3>
                  <p className="member-role">Operations Director</p>
                  <p className="member-bio">
                    Jane ensures that every aspect of our cinemas runs smoothly, from projection quality to customer service.
                  </p>
                </div>
              </div>
              <div className="team-member">
                <div className="member-image">
                  <img 
                    src="/images/profile.webp" 
                    alt="Michael Johnson"
                    onError={(e) => {
                      e.target.src = '/images/placeholder-profile.jpg';
                    }}
                  />
                </div>
                <div className="member-info">
                  <h3 className="member-name">Michael Johnson</h3>
                  <p className="member-role">Technical Director</p>
                  <p className="member-bio">
                    Michael leads our technical team, ensuring that we stay at the cutting edge of cinema technology.
                  </p>
                </div>
              </div>
              <div className="team-member">
                <div className="member-image">
                  <img 
                    src="/images/profile.webp" 
                    alt="Sarah Williams"
                    onError={(e) => {
                      e.target.src = '/images/placeholder-profile.jpg';
                    }}
                  />
                </div>
                <div className="member-info">
                  <h3 className="member-name">Sarah Williams</h3>
                  <p className="member-role">Customer Experience Manager</p>
                  <p className="member-bio">
                    Sarah is dedicated to making every visit to GK Cinemas a memorable and enjoyable experience.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="stats-section">
            <div className="stats-grid">
              <div className="stat-item">
                <div className="stat-number">15+</div>
                <div className="stat-label">Locations</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">50+</div>
                <div className="stat-label">Screens</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">1M+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">10K+</div>
                <div className="stat-label">Movies Screened</div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default About;