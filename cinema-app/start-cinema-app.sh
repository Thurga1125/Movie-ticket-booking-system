#!/bin/bash

echo "🎬 Cinema App - Authentication Test Startup Script"
echo "=================================================="

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m' 
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}📋 Prerequisites Check:${NC}"

# Check Java
if command -v java &> /dev/null; then
    JAVA_VERSION=$(java -version 2>&1 | head -n 1)
    echo -e "${GREEN}✅ Java found: ${JAVA_VERSION}${NC}"
else
    echo -e "${RED}❌ Java not found. Please install Java 17+${NC}"
    exit 1
fi

# Check Node.js  
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✅ Node.js found: ${NODE_VERSION}${NC}"
else
    echo -e "${RED}❌ Node.js not found. Please install Node.js 16+${NC}"
    exit 1
fi

# Check if ports are available
if lsof -Pi :8080 -sTCP:LISTEN -t >/dev/null ; then
    echo -e "${YELLOW}⚠️ Port 8080 is in use. Attempting to free it...${NC}"
    lsof -ti:8080 | xargs kill -9 2>/dev/null
fi

if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo -e "${YELLOW}⚠️ Port 3000 is in use. Attempting to free it...${NC}"
    lsof -ti:3000 | xargs kill -9 2>/dev/null
fi

echo ""
echo -e "${BLUE}🟢 Starting Spring Boot Backend...${NC}"
echo "Directory: /Users/thurgarajinathan/Desktop/Myprojects/cinema-app/cinema-app-backend"

# Navigate to the correct backend directory
cd /Users/thurgarajinathan/Desktop/Myprojects/cinema-app/cinema-app-backend

# Verify we're in the correct directory with pom.xml
if [ ! -f "pom.xml" ]; then
    echo -e "${RED}❌ Error: pom.xml not found in current directory!${NC}"
    echo "Current directory: $(pwd)"
    exit 1
fi

echo -e "${GREEN}✅ Found pom.xml in backend directory${NC}"

# Make maven wrapper executable
chmod +x mvnw

# Start backend in background
echo "Running: ./mvnw spring-boot:run"
./mvnw spring-boot:run > backend.log 2>&1 &
BACKEND_PID=$!

echo -e "${GREEN}✅ Backend started with PID: $BACKEND_PID${NC}"
echo "⏳ Waiting 30 seconds for backend to fully start..."

# Wait for backend to start
sleep 30

# Test if backend is responding
echo "🧪 Testing backend API..."
if curl -s http://localhost:8080/api/movies > /dev/null; then
    echo -e "${GREEN}✅ Backend API is responding!${NC}"
else
    echo -e "${RED}❌ Backend API is not responding. Check backend.log${NC}"
    echo "Backend log:"
    tail backend.log
    exit 1
fi

echo ""
echo -e "${BLUE}⚛️ Starting React Frontend...${NC}"
echo "Directory: /Users/thurgarajinathan/Desktop/Myprojects/cinema-app"

cd /Users/thurgarajinathan/Desktop/Myprojects/cinema-app

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing npm dependencies..."
    npm install
fi

# Start frontend in background  
echo "Running: npm start"
npm start > frontend.log 2>&1 &
FRONTEND_PID=$!

echo -e "${GREEN}✅ Frontend started with PID: $FRONTEND_PID${NC}"
echo "⏳ Waiting 15 seconds for frontend to start..."

# Wait for frontend
sleep 15

echo ""
echo -e "${GREEN}🎉 Cinema App Started Successfully!${NC}"
echo "=================================================="
echo ""
echo -e "${YELLOW}📱 Access URLs:${NC}"
echo "🌐 Frontend Application:    http://localhost:3000"
echo "🔧 Backend API:             http://localhost:8080/api/movies"  
echo "🗄️ Database Console:        http://localhost:8080/h2-console"
echo ""
echo -e "${YELLOW}🔐 Test Authentication:${NC}"
echo ""
echo -e "${BLUE}👤 User Registration:${NC}"
echo "   URL: http://localhost:3000/signin"
echo "   Try: Register a new account"
echo ""
echo -e "${BLUE}👤 User Login:${NC}" 
echo "   URL: http://localhost:3000/login"
echo "   Try: john@example.com / password"
echo ""
echo -e "${BLUE}🔑 Admin Login:${NC}"
echo "   URL: http://localhost:3000/admin-login"
echo "   Username: Admin1"
echo "   Password: 123"
echo "   NIC: 123456789V"
echo ""
echo -e "${YELLOW}🗄️ Database Access:${NC}"
echo "   URL: http://localhost:8080/h2-console"  
echo "   JDBC URL: jdbc:h2:mem:cinemadb"
echo "   Username: sa"
echo "   Password: password"
echo ""
echo -e "${GREEN}✨ Everything is ready for testing!${NC}"
echo ""
echo -e "${YELLOW}💡 To stop the servers:${NC}"
echo "   Backend: kill $BACKEND_PID"
echo "   Frontend: kill $FRONTEND_PID"
echo "   Or use: pkill -f spring-boot:run && pkill -f react-scripts"
echo ""
echo "📄 Check logs if needed:"
echo "   Backend: tail -f backend.log"
echo "   Frontend: tail -f frontend.log"
echo ""
echo -e "${GREEN}Happy testing! 🎬${NC}"
