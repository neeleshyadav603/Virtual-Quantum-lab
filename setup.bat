@echo off
REM Virtual Quantum Lab - Windows Setup Script

echo.
echo =====================================
echo Virtual Quantum Lab - Setup
echo =====================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python not found. Please install Python 3.11+
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js not found. Please install Node.js 18+
    pause
    exit /b 1
)

echo [OK] Python and Node.js are installed

REM Setup Backend
echo.
echo Setting up Backend...
cd backend

if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo Installing Python dependencies...
pip install -r requirements.txt

echo Backend setup complete!
cd ..

REM Setup Frontend
echo.
echo Setting up Frontend...
cd frontend

if not exist "node_modules" (
    echo Installing Node dependencies...
    npm install
)

echo Frontend setup complete!
cd ..

echo.
echo =====================================
echo Setup Complete!
echo =====================================
echo.
echo Start Backend:
echo   cd backend
echo   venv\Scripts\activate
echo   python -m uvicorn app.main:app --reload
echo.
echo Start Frontend (in new terminal):
echo   cd frontend
echo   npm run dev
echo.
echo Access: http://localhost:3000
echo API Docs: http://localhost:8000/docs
echo.
pause
