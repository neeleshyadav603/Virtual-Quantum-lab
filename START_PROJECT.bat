@echo off
setlocal
title Virtual Quantum Lab v2.0

echo.
echo ========================================
echo  VIRTUAL QUANTUM LAB v2.0
echo  Starting Backend + Frontend...
echo ========================================
echo.

cd /d "C:\New folder\VirtualQuantumLab"
powershell.exe -ExecutionPolicy Bypass -File "START.ps1"
pause
