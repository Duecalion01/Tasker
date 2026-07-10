# 🚀 Installing Tasker as a Desktop App

Tasker is now a **Progressive Web App (PWA)** that can be installed like a native desktop application on Windows, Mac, or Linux!

## Quick Start (Windows)

### Option 1: Batch File (Easiest) 🎯
1. **Double-click** `start-app.bat` in the tasker folder
2. Your default browser will open to `http://localhost:8000`
3. The app is ready to use!

### Option 2: PowerShell
1. **Right-click** `start-app.ps1` → **Run with PowerShell**
2. (Or open PowerShell and run: `.\start-app.ps1`)
3. Browser opens automatically

### Option 3: Manual Terminal
```powershell
cd "C:\Users\oladi\OneDrive\Desktop\tasker"
python -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

---

## 📲 Installing as a Desktop App

### **On Windows (Chrome/Edge/Brave)**

1. Open Tasker in your browser: `http://localhost:8000`
2. Click the **Install icon** (usually in the address bar - looks like ⬇️ or ⊕)
3. Click **Install** in the popup
4. ✅ Tasker is now installed!

**Find your app:**
- Start menu → Search "Tasker"
- Desktop shortcut (if enabled)
- Windows taskbar (pin it for quick access)

### **On Mac (Safari)**

1. Open `http://localhost:8000` in Safari
2. Click **Share** (top-right)
3. Select **Add to Dock**
4. ✅ App appears in your dock!

### **On Linux**

1. Open `http://localhost:8000` in Chrome/Chromium
2. Click the **menu** (⋮) → **Install Tasker**
3. ✅ App is installed!

---

## ✨ Why PWA?

✅ **Install like a native app** - No app store needed
✅ **Works offline** - Full functionality without internet
✅ **No ads or bloatware** - Pure, clean experience
✅ **Fast startup** - Launches in seconds
✅ **Always updated** - Changes sync automatically
✅ **Cross-platform** - Works on Windows, Mac, Linux
✅ **Lightweight** - Less than 1MB total

---

## 🔧 Troubleshooting

### "Can't find Install button"
- Make sure you're using: Chrome, Edge, Brave, or Safari
- Install button appears in address bar or app menu
- Not all browsers support PWA installation (Firefox has limited support)

### "Server won't start"
- **Port 8000 in use?** The script will try port 8080 instead
- **Python not installed?** Download from [python.org](https://www.python.org/downloads/)
- **Permission denied?** Right-click → Run as Administrator

### "App won't load offline"
- Service Worker needs to load the page while online first
- Open `http://localhost:8000` once while server is running
- Then service worker will cache everything for offline use

### "Lost my tasks"
- Tasks are saved in your browser's storage (localStorage)
- If you clear browser data, tasks will be deleted
- **Use Share feature** to backup tasks before clearing data!

---

## 💾 Backup Your Tasks

Before clearing browser data or reinstalling:

1. Click **📤 Share** button
2. Click **📋 Copy Share Link**
3. Save the link somewhere safe (email, notes, etc.)
4. Later, click **📥 Import** and paste to restore

---

## 🎨 Customize the App

Edit these files to customize Tasker:

- **Colors**: Edit `:root` variables in `css/style.css`
- **App name**: Edit `"name"` in `manifest.json`
- **Features**: Edit JavaScript in `js/app.js`
- **Icons**: Replace icon data in `manifest.json`

---

## 📝 Files Explained

```
tasker/
├── start-app.bat              # Windows batch starter (easiest!)
├── start-app.ps1              # PowerShell starter
├── index.html                 # Main app (with PWA config)
├── manifest.json              # PWA metadata & app info
├── sw.js                       # Service Worker (offline support)
├── css/style.css              # Styling & dark mode
├── js/app.js                  # App logic
├── README.md                  # Feature documentation
└── SETUP.md                   # This file
```

---

## 🚀 Next Steps

1. **Run the app**: Double-click `start-app.bat`
2. **Install it**: Click the Install button in your browser
3. **Pin to taskbar**: Right-click app → Pin to taskbar
4. **Launch anytime**: Click the Tasker icon

Enjoy your new desktop task manager! 🎉

**Need help?** Check the [README.md](README.md) for feature documentation.
