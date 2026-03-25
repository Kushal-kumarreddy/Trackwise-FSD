# TrackWise One-Click Startup Script

Write-Host "🚀 Starting TrackWise Full-Stack Application..." -ForegroundColor Cyan

# 1. Start the Backend in a NEW Window
Write-Host "📦 Starting Java Backend (Window 1)..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\sandh\IdeaProjects\trackwise'; ./mvnw.cmd spring-boot:run"

# 2. Wait a moment for things to initialize
Start-Sleep -Seconds 2

# 3. Start the Frontend in a NEW Window
Write-Host "🌐 Starting Vite Frontend (Window 2)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd 'c:\Users\sandh\Desktop\trackwise-frontend'; npm run dev"

Write-Host "✅ Both processes are starting! Check the new terminal windows." -ForegroundColor White
Write-Host "Browser will be available at: http://localhost:3000" -ForegroundColor Cyan
