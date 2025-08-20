// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Home from './pages/Home/Home';
import SignIn from './pages/SignIn/SignIn';
import UserLogin from './pages/UserLogin/UserLogin';
import MovieDetails from './pages/MovieDetails/MovieDetails';
import Booking from './pages/Booking/Booking';
import Payment from './pages/Payment/Payment';
import Ticket from './pages/Ticket/Ticket';
import AdminLogin from './pages/AdminLogin/AdminLogin';
import Schedule from './pages/Schedule/Schedule';
import Discount from './pages/Discount/Discount';
import './styles/globals.css';

function App() {
  return (
    <div className="app">
      <Router>
        <Routes>
          {/* Home route without header */}
          <Route path="/" element={<Home />} />
          
          {/* Routes with header */}
          <Route path="/schedule" element={
            <Layout>
              <Schedule />
            </Layout>
          } />
          
          {/* Movie listings page (Now Playing) */}
          <Route path="/movies" element={
            <Layout>
              <MovieDetails />
            </Layout>
          } />
          {/* Backward compatibility for old links */}
          <Route path="/now-playing" element={
            <Layout>
              <MovieDetails />
            </Layout>
          } />

          {/* Optional route if we ever deep-link to a specific movie */}
          <Route path="/movie/:id" element={
            <Layout>
              <MovieDetails />
            </Layout>
          } />
          
          <Route path="/booking/:id?" element={
            <Layout>
              <Booking />
            </Layout>
          } />
          
          <Route path="/payment" element={
            <Layout>
              <Payment />
            </Layout>
          } />

          {/* Discounts - full screen */}
          <Route path="/discounts" element={<Discount />} />
          
          <Route path="/ticket" element={
            <Layout>
              <Ticket />
            </Layout>
          } />
          
          {/* Routes without header (full screen) */}
          <Route path="/signin" element={
            <Layout showHeader={false} className="centered">
              <SignIn />
            </Layout>
          } />
          
          <Route path="/login" element={
            <Layout showHeader={false} className="centered">
              <UserLogin />
            </Layout>
          } />
          
          <Route path="/admin-login" element={
            <Layout showHeader={false} className="centered">
              <AdminLogin />
            </Layout>
          } />
          
          {/* 404 Page */}
          <Route path="*" element={
            <Layout>
              <div className="container text-center" style={{ padding: '4rem 0' }}>
                <h1 style={{ fontSize: '3rem', color: 'var(--color-primary)', marginBottom: '1rem' }}>
                  404
                </h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>
                  Page not found
                </p>
                <a href="/" className="btn btn-primary">
                  Go Home
                </a>
              </div>
            </Layout>
          } />
        </Routes>
      </Router>
    </div>
  );
}

export default App;