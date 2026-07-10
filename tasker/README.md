# 📋 Tasker - Mobile Task Manager

A lightweight, mobile-friendly task management application built with vanilla HTML, CSS, and JavaScript. Now available as a **Progressive Web App (PWA)** that installs like a native desktop app!

## ✨ Features

- **Add Tasks** - Create new tasks with title, description, category, and due date
- **Edit Tasks** - Modify existing tasks at any time
- **Delete Tasks** - Remove tasks you no longer need
- **Mark Complete** - Check off completed tasks with a visual indicator
- **Categories** - Organize tasks by categories and filter by them
- **Due Dates** - Set and view due dates for your tasks
- **Local Storage** - All data persists in your browser (no account needed)
- **Offline-First** - Works completely offline, syncs when online
- **Dark/Light Mode** - Toggle between themes with one click
- **Share Across Devices** - QR code & link sharing for cross-device sync
- **PWA Installable** - Install as a desktop app on Windows, Mac, or Linux
- **Responsive Design** - Mobile-first design that works on all devices
- **No Dependencies** - Pure vanilla JavaScript, no frameworks or libraries needed

## 🚀 Quick Start - Run on Windows

### Easiest Way (Recommended)
1. Go to the `tasker` folder
2. **Double-click** `start-app.bat`
3. Your browser will open automatically
4. ✅ App is ready!

### Alternative: PowerShell
Right-click `start-app.ps1` → **Run with PowerShell**

**Detailed setup instructions:** See [SETUP.md](SETUP.md)

## 📱 Install as Desktop App

Once the app is running in your browser:

1. Click the **Install icon** (address bar or menu)
2. Click **Install**
3. ✅ Tasker is now on your desktop/taskbar!

**Details for each browser:** See [SETUP.md](SETUP.md)

## 📖 How to Use

### Adding a Task
1. Click the **"+ Add Task"** button at the top
2. Fill in the task details:
   - **Task Title** (required): What you need to do
   - **Description** (optional): More details about the task
   - **Category** (optional): Organize by type (e.g., Work, Personal, Shopping)
   - **Due Date** (optional): When you need to complete it
3. Click **"Save Task"**

### Editing a Task
1. Click the **✎ (edit icon)** on any task
2. Modify the details in the modal
3. Click **"Save Task"**

### Completing a Task
1. Check the **checkbox** next to the task
2. The task will show a strikethrough to indicate completion
3. Uncheck to mark as incomplete again

### Deleting a Task
1. Click the **🗑 (delete icon)** on any task
2. Confirm the deletion

### Filtering Tasks
- **By Category**: Select a category from the "All Categories" dropdown
- **By Status**: Filter to show only "Active" or "Completed" tasks
- Combine both filters for specific views

### Switching Themes
- Click the **🌙** (moon) or **☀️** (sun) icon in the top-right corner
- Your preference is saved automatically

### Sharing Tasks
1. Click **📤 Share** to generate a QR code
2. Scan from another device or click **📋 Copy Share Link**
3. On another device, click **📥 Import** and paste the link
4. Tasks sync instantly!

## 💾 Data Storage

All tasks are automatically saved to your browser's **localStorage**. This means:
- ✅ Data persists even after closing the browser
- ✅ Works completely offline
- ✅ No server or account required
- ✅ Service Worker caches the app for offline use
- ⚠️ Data is stored locally on this device only
- ⚠️ Clearing browser data will delete tasks

**Backup your tasks** using the Share feature before clearing data.

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #6366f1;      /* Main brand color */
    --secondary-color: #10b981;    /* Success color */
    --danger-color: #ef4444;       /* Delete/warning color */
    /* ... more colors ... */
}
```

### Adding New Features
The app is built with vanilla JavaScript, making it easy to extend:
- Modify `js/app.js` to add new functionality
- Update `index.html` for new UI elements
- Adjust `css/style.css` for styling changes

## 📁 Project Structure

```
tasker/
├── start-app.bat              # Windows batch starter ⭐ Use this!
├── start-app.ps1              # PowerShell starter
├── index.html                 # Main app (PWA enabled)
├── manifest.json              # PWA metadata & app info
├── sw.js                       # Service Worker (offline support)
├── css/
│   └── style.css             # Styling & dark mode
├── js/
│   └── app.js                # Application logic
├── README.md                  # This file
├── SETUP.md                   # Installation guide
└── .github/
    └── copilot-instructions.md
```

## 📱 Browser Support

Works on all modern browsers:
- ✅ Chrome/Chromium (best PWA support)
- ✅ Edge (best PWA support)
- ✅ Firefox (limited PWA support)
- ✅ Safari (works, limited PWA features)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Technical Details

### Architecture
- **Progressive Web App (PWA)** - Installable like a native app
- **Service Worker** - Offline support and app shell caching
- **Single Page Application (SPA)** - No page refreshes needed
- **Class-based** - TaskManager class handles all logic
- **Event-driven** - Responsive to user interactions
- **Template-based** - Uses HTML templates for dynamic rendering

### Technologies
- HTML5 - Semantic markup with PWA metadata
- CSS3 - Grid, Flexbox, CSS Variables, Animations, Dark Mode
- Vanilla JavaScript (ES6+) - No external dependencies
- LocalStorage API - Data persistence
- Service Worker API - Offline functionality
- QRCode.js - QR code generation

## 🔐 Security & Privacy

- ✅ **No server** - All data stays on your device
- ✅ **No login needed** - Complete anonymity
- ✅ **No tracking** - No analytics or tracking code
- ✅ **Open source** - See exactly what the code does
- ✅ **No ads** - Pure, clean experience

## ⚙️ Troubleshooting

### "Can't find Install button"
- Make sure you're using Chrome, Edge, or Brave
- Install button appears in address bar or app menu
- Not all browsers support PWA installation

### "Server won't start"
- **Port 8000 in use?** The script will try port 8080 instead
- **Python not installed?** Download from [python.org](https://www.python.org/downloads/)

### "App won't load offline"
- Open `http://localhost:8000` once while server is running
- Service Worker will then cache everything for offline use

### "Lost my tasks"
- Tasks are saved in browser storage
- **Use Share feature** to backup tasks before clearing browser data
- Restore by importing the share link

See [SETUP.md](SETUP.md) for more troubleshooting.

## 🚀 Next Steps

1. **Run the app**: Double-click `start-app.bat`
2. **Try it out**: Add a few tasks
3. **Install it**: Click the Install button in your browser
4. **Pin to taskbar**: Right-click app → Pin to taskbar
5. **Use offline**: Close the server and use the app anyway!

---

**Enjoy managing your tasks! 🎯**

## 📝 License

Free to use and modify for personal or commercial projects.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

