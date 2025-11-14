@echo off
cd /d "c:\Intern Project"
echo Starting HTTP Server on http://localhost:8000
echo You can now open your browser and navigate to http://localhost:8000
python -m http.server 8000
pause
