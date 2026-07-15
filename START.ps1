# Virtual Quantum Lab v2.0 - Start Everything

Write-Host ""
Write-Host "======================================" -ForegroundColor Cyan
Write-Host "VIRTUAL QUANTUM LAB v2.0" -ForegroundColor Cyan
Write-Host "Starting Backend + Frontend..." -ForegroundColor Cyan
Write-Host "======================================" -ForegroundColor Cyan
Write-Host ""

$backendPath = "C:\New folder\VirtualQuantumLab\backend"
$frontendPath = "C:\New folder\VirtualQuantumLab\frontend"

# START BACKEND
Write-Host "[1/2] Starting Backend Server..." -ForegroundColor Yellow
$backendScript = @"
cd '$backendPath'
if (Test-Path '.\venv\Scripts\Activate.ps1') {
    & '.\venv\Scripts\Activate.ps1'
}
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
"@
$backendScript | Out-File "$backendPath\run_backend.ps1" -Encoding UTF8
Start-Process powershell.exe -ArgumentList "-NoExit -ExecutionPolicy Bypass -File $backendPath\run_backend.ps1" -WindowStyle Normal
Start-Sleep -Seconds 4

# START FRONTEND
Write-Host "[2/2] Starting Frontend Server..." -ForegroundColor Yellow
$frontendScript = @"
`$env:Path += ';C:\Program Files\nodejs'
cd '$frontendPath'
npm run dev
"@
$frontendScript | Out-File "$frontendPath\run_frontend.ps1" -Encoding UTF8
Start-Process powershell.exe -ArgumentList "-NoExit -ExecutionPolicy Bypass -File $frontendPath\run_frontend.ps1" -WindowStyle Normal
Start-Sleep -Seconds 3

# OPEN BROWSER
Write-Host ""
Write-Host "SUCCESS! Both servers started!" -ForegroundColor Green
Write-Host ""
Write-Host "Frontend:  http://localhost:3000" -ForegroundColor Green
Write-Host "Backend:   http://127.0.0.1:8000" -ForegroundColor Green
Write-Host "API Docs:  http://127.0.0.1:8000/docs" -ForegroundColor Green
Write-Host ""

Start-Process "http://localhost:3000"
Write-Host "Opening browser in 2 seconds..." -ForegroundColor Cyan
Start-Sleep -Seconds 2
