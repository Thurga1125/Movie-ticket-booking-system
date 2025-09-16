// src/App.js
// Main application component that sets up routing and authentication
// This is the root component that wraps the entire application

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Import authentication context providers
import { AuthProvider } from './context/AuthContext';
import { AdminProvider } from './context/AdminContext';

// Import layout components
import Layout from './components/Layout/Layout';

// Import page components
import Home from './pages/Home/Home';
import SignIn from './pages/SignIn/SignIn';
import UserLogin from './pages/UserLogin/UserLogin';
import Movies from './pages/Movies/Movies';
import MovieDetails from './pages/MovieDetails/MovieDetails';
import Booking from './pages/Booking/Booking';
import Payment from './pages/Payment/Payment';
import Ticket from './pages/Ticket/Ticket';
import Schedule from './pages/Schedule/Schedule';
import Discount from './pages/Discount/Discount';
import About from './pages/About/About';
import Contact from './pages/Contact/Contact';

// Import admin components
import AdminLogin from './pages/AdminLogin/AdminLogin';
import AdminDashboard from './pages/AdminDashboard/AdminDashboard';
import AdminEditMovies from './pages/AdminEditMovies/AdminEditMovies';
import AdminEditSchedule from './pages/AdminEditSchedule/AdminEditSchedule';
import AdminEditDiscount from './pages/AdminEditDiscount/AdminEditDiscount';

// Import route protection components
import ProtectedAdminRoute from './components/ProtectedAdminRoute/ProtectedAdminRoute';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';

// Import global styles
import './styles/globals.css';

// Admin Dashboard Home Component
const AdminDashboardHome = () => {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1 style={{ color: 'var(--color-primary)', marginBottom: '2rem' }}>Admin Dashboard</h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '2rem' }}>Welcome to the GK Cinemax Admin Panel</p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Link to="edit-movies" className="btn btn-primary">Manage Movies</Link>
        <Link to="edit-discount" className="btn btn-primary">Manage Discounts</Link>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="app">
      {/* Wrap entire app with authentication context providers */}
      <AuthProvider>
        <AdminProvider>
          {/* Set up React Router for navigation */}
          <Router>
          <Routes>
            {/* Public Routes - No authentication required */}
            
            {/* Home page - displayed without header for full-screen experience */}
            <Route path="/" element={<Home />} />
            
            {/* Schedule page - shows movie schedules */}
            <Route path="/schedule" element={
              <Layout>
                <Schedule />
              </Layout>
            } />
            
            {/* Movie listings page - displays all available movies */}
            <Route path="/movies" element={
              <Layout>
                <Movies />
              </Layout>
            } />
            
            {/* Backward compatibility route for old movie links */}
            <Route path="/now-playing" element={
              <Layout>
                <Movies />
              </Layout>
            } />
            
            {/* About page - company information */}
            <Route path="/about" element={
              <Layout>
                <About />
              </Layout>
            } />
            
            {/* Contact page - contact information and form */}
            <Route path="/contact" element={
              <Layout>
                <Contact />
              </Layout>
            } />

            {/* Individual movie page - shows details for specific movie */}
            <Route path="/movie/:id" element={
              <Layout>
                <MovieDetails />
              </Layout>
            } />
            
            {/* Protected Routes - Require user authentication */}
            
            {/* Booking page - users must be logged in to book seats */}
            <Route path="/booking/:id?" element={
              <ProtectedRoute>
                <Layout>
                  <Booking />
                </Layout>
              </ProtectedRoute>
            } />
            
            {/* Payment page - users must be logged in to make payments */}
            <Route path="/payment" element={
              <ProtectedRoute>
                <Layout>
                  <Payment />
                </Layout>
              </ProtectedRoute>
            } />

            {/* Discounts page - promotional offers (public access) */}
            <Route path="/discount" element={
              <Layout>
                <Discount />
              </Layout>
            } />
            
            {/* Ticket page - view purchased tickets */}
            <Route path="/ticket" element={
              <Layout>
                <Ticket />
              </Layout>
            } />
            
            {/* Authentication Routes - Full screen without header */}
            
            {/* User registration page */}
            <Route path="/signin" element={
              <Layout showHeader={false} className="centered">
                <SignIn />
              </Layout>
            } />
            
            {/* User login page */}
            <Route path="/login" element={
              <Layout showHeader={false} className="centered">
                <UserLogin />
              </Layout>
            } />
            
            {/* Admin login page */}
            <Route path="/admin-login" element={
              <Layout showHeader={false} className="centered">
                <AdminLogin />
              </Layout>
            }/>
            
            {/* Admin Routes - Protected with admin authentication */}
            <Route path="/admin" element={
              <ProtectedAdminRoute>
                <AdminDashboard />
              </ProtectedAdminRoute>
            }>
              {/* Admin Dashboard Home */}
              <Route index element={<AdminDashboardHome />} />
              {/* Admin sub-routes for managing different aspects */}
              <Route path="edit-movies" element={<AdminEditMovies />} />
              <Route path="edit-discount" element={<AdminEditDiscount />} />
            </Route>
            
            {/* 404 Error Page - Catch all unmatched routes */}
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
        </AdminProvider>
      </AuthProvider>
    </div>
  );
}

export default App;