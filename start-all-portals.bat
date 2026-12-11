@echo off
echo Starting all SwasthLink portals...
echo.

echo Starting Login portal on port 3000...
start "Login Portal" cmd /k "cd /d login\swasth-link-hub-main && npm run dev -- --port 3000"

echo Starting Patient portal on port 3001...
start "Patient Portal" cmd /k "cd /d patient\integration-user-main\Patient\heal-buddy-dash-65-main && npm run dev -- --port 3001"

echo Starting Doctor portal on port 3002...
start "Doctor Portal" cmd /k "cd /d doctor\doctor-main && npm run dev -- --port 3002"

echo Starting Pharmacist portal on port 3003...
start "Pharmacist Portal" cmd /k "cd /d pharmacist\pharmacist-main && npm run dev -- --port 3003"

echo Starting Official portal on port 3004...
start "Official Portal" cmd /k "cd /d offical\health-empower-portal-45-main && npm run dev -- --port 3004"

echo.
echo All portals are starting...
echo.
echo Main connection page: file:///d:/sihinteration/index.html
echo.
echo Portals will be available at:
echo - Login Hub: http://localhost:3000
echo - Patient: http://localhost:3001
echo - Doctor: http://localhost:3002
echo - Pharmacist: http://localhost:3003
echo - Official: http://localhost:3004
echo.
echo Press any key to exit...
pause >nul