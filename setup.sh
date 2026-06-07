#!/bin/bash

# NestAngularCrud Project Setup Script
# This script automates the initial setup of the project

set -e

echo "🚀 NestAngularCrud Setup Script"
echo "================================"

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
echo -e "${BLUE}Checking Node.js installation...${NC}"
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js 18+"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node --version)${NC}"

# Check npm
echo -e "${BLUE}Checking npm installation...${NC}"
if ! command -v npm &> /dev/null; then
    echo "npm is not installed."
    exit 1
fi
echo -e "${GREEN}✓ npm $(npm --version)${NC}"

# Backend Setup
echo -e "${BLUE}\nSetting up Backend...${NC}"
cd backend

# Install dependencies
echo -e "${YELLOW}Installing backend dependencies...${NC}"
npm install

# Create .env file
if [ ! -f .env ]; then
    echo -e "${YELLOW}Creating .env file...${NC}"
    cp .env.example .env
    echo -e "${GREEN}✓ .env file created${NC}"
    echo -e "${YELLOW}  Please update .env with your configuration${NC}"
else
    echo -e "${GREEN}✓ .env file already exists${NC}"
fi

# Build backend
echo -e "${YELLOW}Building backend...${NC}"
npm run build

cd ..

# Frontend Setup
echo -e "${BLUE}\nSetting up Frontend...${NC}"
cd frontend

# Install dependencies
echo -e "${YELLOW}Installing frontend dependencies...${NC}"
npm install

cd ..

echo -e "${GREEN}\n================================${NC}"
echo -e "${GREEN}✓ Setup Complete!${NC}"
echo -e "${GREEN}================================${NC}"

echo -e "\n${BLUE}Next Steps:${NC}"
echo "1. Update backend/.env with your configuration"
echo "2. Ensure MongoDB is running"
echo "3. Start backend: cd backend && npm run start:dev"
echo "4. Start frontend: cd frontend && npm start"
echo ""
echo -e "${BLUE}Or use Docker Compose:${NC}"
echo "   docker-compose up -d"
echo ""
echo -e "${BLUE}Documentation:${NC}"
echo "   - Getting Started: GETTING_STARTED.md"
echo "   - Deployment: DEPLOYMENT.md"
echo "   - Environment: ENVIRONMENT.md"
