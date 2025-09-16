#!/bin/bash

echo "🔍 Cinema App - Setup Validation Test"
echo "====================================="

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Test 1: Check directories
echo -e "\n📁 Testing Directory Structure..."

if [ -d "/Users/thurgarajinathan/Desktop/Myprojects/cinema-app/cinema-app-backend" ]; then
    echo -e "${GREEN}✅ Backend directory exists${NC}"
else
    echo -e "${RED}❌ Backend directory missing${NC}"
    exit 1
fi

if [ -f "/Users/thurgarajinathan/Desktop/Myprojects/cinema-app/cinema-app-backend/pom.xml" ]; then
    echo -e "${GREEN}✅ Backend pom.xml exists${NC}"
else
    echo -e "${RED}❌ Backend pom.xml missing${NC}"
    exit 1
fi

if [ -d "/Users/thurgarajinathan/Desktop/Myprojects/cinema-app/src" ]; then
    echo -e "${GREEN}✅ Frontend directory exists${NC}"
else
    echo -e "${RED}❌ Frontend directory missing${NC}"
    exit 1
fi

# Test 2: Check Java files
echo -e "\n☕ Testing Java Source Files..."

MAIN_CLASS="/Users/thurgarajinathan/Desktop/Myprojects/cinema-app/cinema-app-backend/src/main/java/com/cinema/CinemaAppApplication.java"
if [ -f "$MAIN_CLASS" ]; then
    echo -e "${GREEN}✅ Main Application class exists${NC}"
else
    echo -e "${RED}❌ Main Application class missing${NC}"
    exit 1
fi

AUTH_CONTROLLER="/Users/thurgarajinathan/Desktop/Myprojects/cinema-app/cinema-app-backend/src/main/java/com/cinema/controller/AuthController.java"
if [ -f "$AUTH_CONTROLLER" ]; then
    echo -e "${GREEN}✅ Auth Controller exists${NC}"
else
    echo -e "${RED}❌ Auth Controller missing${NC}"
    exit 1
fi

# Test 3: Check for duplicate app packages
echo -e "\n🔍 Checking for Duplicate Packages..."

DUPLICATE_COUNT=$(find /Users/thurgarajinathan/Desktop/Myprojects/cinema-app/cinema-app-backend/src -path "*/com/cinema/app/*" -type f | wc -l)
if [ "$DUPLICATE_COUNT" -eq 0 ]; then
    echo -e "${GREEN}✅ No duplicate app packages found${NC}"
else
    echo -e "${RED}❌ Found $DUPLICATE_COUNT duplicate app package files${NC}"
    find /Users/thurgarajinathan/Desktop/Myprojects/cinema-app/cinema-app-backend/src -path "*/com/cinema/app/*" -type f
fi

# Test 4: Test Maven compilation
echo -e "\n🔨 Testing Maven Compilation..."

cd /Users/thurgarajinathan/Desktop/Myprojects/cinema-app/cinema-app-backend

if ./mvnw clean compile -DskipTests -q > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Maven compilation successful${NC}"
else
    echo -e "${RED}❌ Maven compilation failed${NC}"
    echo "Running compilation to see errors..."
    ./mvnw clean compile -DskipTests
    exit 1
fi

# Test 5: Check prerequisites
echo -e "\n📋 Checking Prerequisites..."

if command -v java &> /dev/null; then
    JAVA_VERSION=$(java -version 2>&1 | head -n 1)
    echo -e "${GREEN}✅ Java: $JAVA_VERSION${NC}"
else
    echo -e "${RED}❌ Java not found${NC}"
fi

if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✅ Node.js: $NODE_VERSION${NC}"
else
    echo -e "${RED}❌ Node.js not found${NC}"
fi

echo -e "\n🎉 ${GREEN}Setup Validation Complete!${NC}"
echo "====================================="
echo -e "\n✅ ${YELLOW}Ready to start your cinema app!${NC}"
echo -e "\n📚 Next Steps:"
echo "1. Follow SIMPLE_STARTUP_GUIDE.md"
echo "2. Start backend: cd cinema-app-backend && ./mvnw spring-boot:run"
echo "3. Start frontend: npm start"
echo "4. Test authentication at http://localhost:3000"
echo ""
echo -e "🔐 ${YELLOW}Admin Credentials:${NC}"
echo "   Username: Admin1"
echo "   Password: 123"
echo "   NIC: 123456789V"
