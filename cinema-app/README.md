# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

Cinema App is a full-stack movie booking application with:
- **Backend**: Spring Boot 3.2.0 + MongoDB + JWT Authentication
- **Frontend**: React 18 + React Router + Axios
- **Architecture**: RESTful API with JWT-based authentication and role-based authorization

## Development Commands

### Backend (Spring Boot)
```bash
cd cinema-app-backend

# Start the backend server
./mvnw spring-boot:run

# Run on different port if 8080 is occupied
./mvnw spring-boot:run -Dspring-boot.run.arguments=--server.port=8081

# Build the application
./mvnw clean package

# Run tests
./mvnw test

# Run specific test class
./mvnw test -Dtest=MovieControllerTest

# Clean and rebuild
./mvnw clean compile
```

### Frontend (React)
```bash
cd cinema-frontend

# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Run tests with coverage
npm test -- --coverage
```

### Full Application Startup
```bash
# Use the provided startup script (handles port conflicts and prerequisites)
./start-cinema-app.sh

# Or start both manually:
# Terminal 1: cd cinema-app-backend && ./mvnw spring-boot:run
# Terminal 2: cd cinema-frontend && npm start
```

### Database Management
```bash
# Check if MongoDB is running
brew services list | grep mongodb

# Start MongoDB (via Homebrew)
brew services start mongodb/brew/mongodb-community

# Stop MongoDB
brew services stop mongodb/brew/mongodb-community

# Connect to MongoDB shell
mongosh cinemadb
```

## Architecture Overview

### Backend Structure (`cinema-app-backend/src/main/java/com/cinema/`)

**Core Layers:**
- `entity/` - MongoDB document models (User, Movie, Booking, Schedule, Payment, Discount, Admin)
- `repository/` - Spring Data MongoDB repositories
- `controller/` - REST API endpoints with role-based access control
- `security/` - JWT authentication & authorization filters
- `dto/` - Data Transfer Objects for API requests/responses
- `config/` - Configuration classes including SecurityConfig and data initialization

**Key Security Features:**
- JWT token-based authentication with 24-hour expiration
- Role-based access control (USER vs ADMIN)
- CORS configured for React frontend on port 3000
- Password encryption using BCrypt

### Frontend Structure (`cinema-frontend/src/`)

**Architecture Pattern:** Context + Components + Pages
- `context/` - AuthContext and AdminContext for global state management
- `components/` - Reusable UI components with protected route wrappers
- `pages/` - Feature-specific pages (user flows and admin management)
- `services/apiService.js` - Centralized API layer with automatic JWT token handling
- `utils/` - Authentication utilities and admin management helpers

**API Integration:**
- Axios-based API service with automatic token injection
- Proxy configuration to backend on `http://localhost:8080`
- Comprehensive error handling and response management

### Authentication Flow

**User Authentication:**
1. Login: `POST /api/auth/login` → Returns JWT token
2. Registration: `POST /api/auth/register`
3. Token stored in localStorage and auto-included in subsequent requests

**Admin Authentication:**
1. Admin login: `POST /api/auth/admin/login` (requires username, password, NIC)
2. Separate admin token and context management
3. Protected admin routes with `ProtectedAdminRoute` component

### Database Schema (MongoDB Collections)

- `users` - User accounts with email/password authentication
- `admins` - Admin accounts with username/password/NIC authentication
- `movies` - Movie catalog with ratings, cast, trailers
- `schedules` - Movie showtimes with theater and pricing information
- `bookings` - User ticket bookings with seat selection
- `payments` - Payment transaction records
- `discounts` - Promotional codes and offers

## Common Development Tasks

### Adding New API Endpoints

1. Create entity in `entity/` package
2. Create repository interface extending `MongoRepository`
3. Add controller with appropriate security annotations:
   ```java
   @RestController
   @RequestMapping("/api/entityname")
   @CrossOrigin(origins = "http://localhost:3000")
   public class EntityController {
       @PreAuthorize("hasRole('ADMIN')")  // For admin-only endpoints
       // or @PreAuthorize("hasRole('USER')") for user endpoints
   }
   ```
4. Add API methods to `src/services/apiService.js`

### Database Configuration

**Development (Default):**
- MongoDB running on `localhost:27017`
- Database: `cinemadb`
- Connection configured in `application.properties`

**Production:**
- Update `spring.data.mongodb.uri` for MongoDB Atlas or remote instance
- Ensure secure JWT secret key in production environment

### Port Conflict Resolution
```bash
# Find process using port 8080
lsof -i :8080

# Kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Kill both frontend and backend processes
pkill -f spring-boot:run && pkill -f react-scripts
```

### Testing

**Backend Testing:**
- Spring Boot Test with `@SpringBootTest`
- MongoDB test containers or embedded MongoDB for integration tests
- Security testing with `@WithMockUser`

**Frontend Testing:**
- React Testing Library setup
- Component tests with context providers
- API service mocking for unit tests

## Important Configuration Files

- `cinema-app-backend/src/main/resources/application.properties` - Backend configuration
- `cinema-frontend/package.json` - Frontend dependencies and proxy setup
- `cinema-app-backend/pom.xml` - Maven dependencies and build configuration
- `start-cinema-app.sh` - Full application startup script with error handling

## Default Test Accounts

**User Account:**
- Email: `john@example.com`
- Password: `password`

**Admin Account:**
- Username: `Admin1`
- Password: `123`
- NIC: `123456789V`

## API Endpoints Summary

**Public:** `/api/movies`, `/api/schedules`
**User Protected:** `/api/bookings`, `/api/payments`
**Admin Protected:** `/api/movies/*` (CRUD), `/api/schedules/*` (management), `/api/discounts/*`

## Environment URLs

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080/api`
- MongoDB: `mongodb://localhost:27017/cinemadb`