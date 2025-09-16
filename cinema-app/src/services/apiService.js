// src/services/apiService.js
// API service layer for communicating with Spring Boot backend

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

/**
 * Generic API request handler with authentication and error handling
 */
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Add authentication token if available
  const token = localStorage.getItem('token') || localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, config);
    
    // Handle non-JSON responses (like file uploads)
    const contentType = response.headers.get('content-type');
    let data;
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      data = await response.text();
    }

    if (!response.ok) {
      // If backend sends structured error response, preserve it
      if (data && typeof data === 'object' && data.message) {
        const error = new Error(data.message);
        error.response = { data, status: response.status };
        throw error;
      }
      throw new Error(data || `HTTP error! status: ${response.status}`);
    }

    return { data, status: response.status };
  } catch (error) {
    console.error('API Request Error:', error);
    throw error;
  }
};

/**
 * Movie API endpoints
 */
export const movieAPI = {
  // Get all movies
  getAllMovies: () => apiRequest('/movies'),
  
  // Get movie by ID
  getMovieById: (id) => apiRequest(`/movies/${id}`),
  
  // Get now playing movies
  getNowPlayingMovies: () => apiRequest('/movies/now-playing'),
  
  // Get upcoming movies
  getUpcomingMovies: () => apiRequest('/movies/upcoming'),
  
  // Create new movie
  createMovie: (movieData) => apiRequest('/movies', {
    method: 'POST',
    body: JSON.stringify(movieData),
  }),
  
  // Update movie
  updateMovie: (id, movieData) => apiRequest(`/movies/${id}`, {
    method: 'PUT',
    body: JSON.stringify(movieData),
  }),
  
  // Delete movie
  deleteMovie: (id) => apiRequest(`/movies/${id}`, {
    method: 'DELETE',
  }),
  
  // Upload movie image
  uploadImage: (formData) => apiRequest('/movies/upload-image', {
    method: 'POST',
    headers: {}, // Let browser set Content-Type for FormData
    body: formData,
  }),
};

/**
 * Authentication API endpoints
 */
export const authAPI = {
  // User login
  login: (email, password) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  }),
  
  // User registration
  register: (userData) => apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),
  
  // Verify token and get user info
  verifyToken: () => apiRequest('/auth/me'),
  
  // Admin login
  adminLogin: (username, password, nicNumber) => apiRequest('/auth/admin/login', {
    method: 'POST',
    body: JSON.stringify({ username, password, nicNumber }),
  }),
  
  // Admin token verification
  verifyAdminToken: () => apiRequest('/auth/admin/me'),
};

/**
 * Booking API endpoints
 */
export const bookingAPI = {
  // Create booking
  createBooking: (bookingData) => apiRequest('/bookings', {
    method: 'POST',
    body: JSON.stringify(bookingData),
  }),
  
  // Get user bookings
  getUserBookings: () => apiRequest('/bookings/user'),
  
  // Get booking by ID
  getBookingById: (id) => apiRequest(`/bookings/${id}`),
};

/**
 * Schedule API endpoints
 */
export const scheduleAPI = {
  // Get all schedules
  getAllSchedules: () => apiRequest('/schedules'),
  
  // Get schedules by movie ID
  getSchedulesByMovie: (movieId) => apiRequest(`/schedules/movie/${movieId}`),
  
  // Create schedule (admin only)
  createSchedule: (scheduleData) => apiRequest('/schedules', {
    method: 'POST',
    body: JSON.stringify(scheduleData),
  }),
  
  // Update schedule (admin only)
  updateSchedule: (id, scheduleData) => apiRequest(`/schedules/${id}`, {
    method: 'PUT',
    body: JSON.stringify(scheduleData),
  }),
  
  // Delete schedule (admin only)
  deleteSchedule: (id) => apiRequest(`/schedules/${id}`, {
    method: 'DELETE',
  }),
};

/**
 * Discount API endpoints
 */
export const discountAPI = {
  // Get all discounts
  getAllDiscounts: () => apiRequest('/discounts'),
  
  // Get active discounts
  getActiveDiscounts: () => apiRequest('/discounts/active'),
  
  // Verify discount password and get discount code
  verifyPassword: (discountId, password) => apiRequest('/discounts/verify-password', {
    method: 'POST',
    body: JSON.stringify({ discountId, password }),
  }),
  
  // Apply discount
  applyDiscount: (discountCode) => apiRequest('/discounts/apply', {
    method: 'POST',
    body: JSON.stringify({ code: discountCode }),
  }),
  
  // Create discount (admin only)
  createDiscount: (discountData) => apiRequest('/discounts', {
    method: 'POST',
    body: JSON.stringify(discountData),
  }),
  
  // Update discount (admin only)
  updateDiscount: (id, discountData) => apiRequest(`/discounts/${id}`, {
    method: 'PUT',
    body: JSON.stringify(discountData),
  }),
  
  // Delete discount (admin only)
  deleteDiscount: (id) => apiRequest(`/discounts/${id}`, {
    method: 'DELETE',
  }),
};

/**
 * Payment API endpoints
 */
export const paymentAPI = {
  // Process payment
  processPayment: (paymentData) => apiRequest('/payments/process', {
    method: 'POST',
    body: JSON.stringify(paymentData),
  }),
  
  // Get payment by ID
  getPaymentById: (id) => apiRequest(`/payments/${id}`),
  
  // Get user payment history
  getUserPayments: () => apiRequest('/payments/user'),
};

export default {
  movieAPI,
  authAPI,
  bookingAPI,
  scheduleAPI,
  discountAPI,
  paymentAPI,
};
