@echo off
REM NestAngularCrud Project Setup Script for Windows
REM This script automates the initial setup of the project

echo.
echo 🚀 NestAngularCrud Setup Script
echo ================================
echo.

REM Check Node.js
echo Checking Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo Node.js is not installed. Please install Node.js 18+
    exit /b 1
)
for /f "tokens=*" %%a in ('node --version') do set NODE_VERSION=%%a
echo ✓ Node.js %NODE_VERSION%

REM Check npm
echo Checking npm installation...
npm --version >nul 2>&1
if errorlevel 1 (
    echo npm is not installed.
    exit /b 1
)
for /f "tokens=*" %%a in ('npm --version') do set NPM_VERSION=%%a
echo ✓ npm %NPM_VERSION%

REM Backend Setup
echo.
echo Setting up Backend...
cd backend

REM Install dependencies
echo Installing backend dependencies...
call npm install
if errorlevel 1 (
    echo Failed to install backend dependencies
    exit /b 1
)

REM Create .env file
if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo ✓ .env file created
    echo   Please update .env with your configuration
) else (
    echo ✓ .env file already exists
)

REM Build backend
echo Building backend...
call npm run build
if errorlevel 1 (
    echo Failed to build backend
    exit /b 1
)

cd ..

REM Frontend Setup
echo.
echo Setting up Frontend...
cd frontend

REM Install dependencies
echo Installing frontend dependencies...
call npm install
if errorlevel 1 (
    echo Failed to install frontend dependencies
    exit /b 1
)

cd ..

echo.
echo ================================
echo ✓ Setup Complete!
echo ================================
echo.
echo Next Steps:
echo 1. Update backend\.env with your configuration
echo 2. Ensure MongoDB is running
echo 3. Start backend: cd backend ^&^& npm run start:dev
echo 4. Start frontend: cd frontend ^&^& npm start
echo.
echo Or use Docker Compose:
echo    docker-compose up -d
echo.
echo Documentation:
echo    - Getting Started: GETTING_STARTED.md
echo    - Deployment: DEPLOYMENT.md
echo    - Environment: ENVIRONMENT.md
echo.
pause
