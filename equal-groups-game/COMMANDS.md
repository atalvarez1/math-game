# Helpful Commands Reference

Quick reference for common tasks when working with the Equal Groups Game.

---

## 🚀 Running the Game

### Install Dependencies (First Time Only)
```bash
npm install
```
Downloads all required packages. Takes 1-2 minutes.

### Start Development Server
```bash
npm run dev
```
Starts the game at http://localhost:3000
- Auto-reloads when you change files
- Press `Ctrl+C` to stop

### Build for Production
```bash
npm run build
```
Creates optimized files in `dist/` folder for deployment

### Preview Production Build
```bash
npm run preview
```
Test the production build before deploying

---

## 📁 File Operations

### List All Project Files
```bash
# Windows
dir /s /b

# Mac/Linux
find . -type f
```

### Check Project Size
```bash
# Windows (in PowerShell)
Get-ChildItem -Recurse | Measure-Object -Property Length -Sum

# Mac/Linux
du -sh .
```

### Count Lines of Code
```bash
# Mac/Linux (excluding node_modules and dist)
find src -name '*.jsx' -o -name '*.js' | xargs wc -l

# Or use a tool like cloc (needs installation)
```

---

## 🔍 Testing & Debugging

### Check for Syntax Errors
```bash
# The dev server does this automatically, but you can also:
npm run build
```
Build will fail if there are syntax errors

### Open Browser Console
- **Chrome/Edge**: Press `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
- **Firefox**: Press `F12` or `Ctrl+Shift+K` (Windows) / `Cmd+Option+K` (Mac)
- **Safari**: Enable "Show Develop menu" in Preferences, then `Cmd+Option+I`

### Clear Browser Cache
- **Chrome**: `Ctrl+Shift+Delete` (Windows) / `Cmd+Shift+Delete` (Mac)
- Or just hard refresh: `Ctrl+Shift+R` (Windows) / `Cmd+Shift+R` (Mac)

### Clear localStorage (Reset Game Data)
Open browser console and run:
```javascript
localStorage.clear()
location.reload()
```

---

## 🎨 Customization Commands

### Search for Text in Files
```bash
# Mac/Linux
grep -r "search term" src/

# Windows (in PowerShell)
Select-String -Path src\* -Pattern "search term" -Recurse
```

### Find Where a Function is Used
```bash
# Example: Find all uses of "pickUpItem"
grep -r "pickUpItem" src/
```

### Replace Text Across Files
Use your code editor's "Find and Replace in Files" feature:
- **VS Code**: `Ctrl+Shift+H` (Windows) / `Cmd+Shift+H` (Mac)

---

## 📦 Package Management

### Update Dependencies
```bash
# Check for updates
npm outdated

# Update all packages
npm update

# Update specific package
npm update react
```

### Add New Package
```bash
npm install package-name
```

### Remove Package
```bash
npm uninstall package-name
```

---

## 🚢 Deployment Commands

### Deploy to Netlify (Manual)
```bash
npm run build
# Then drag the 'dist' folder to netlify.com
```

### Deploy to GitHub Pages
```bash
# First time setup
npm install -g gh-pages

# Deploy
npm run build
npx gh-pages -d dist
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
npm run build
vercel --prod
```

---

## 🔧 Git Commands (Version Control)

### Initialize Git Repository
```bash
git init
```

### Check Status
```bash
git status
```

### Add All Files
```bash
git add .
```

### Commit Changes
```bash
git commit -m "Your message here"
```

### Create New Branch
```bash
git checkout -b feature-name
```

### Push to GitHub
```bash
# First time
git remote add origin https://github.com/username/repo-name.git
git push -u origin main

# Subsequent times
git push
```

---

## 🧹 Cleanup Commands

### Remove node_modules (Free Up Space)
```bash
# Windows
rmdir /s /q node_modules

# Mac/Linux
rm -rf node_modules

# Reinstall later with:
npm install
```

### Remove Build Files
```bash
# Windows
rmdir /s /q dist

# Mac/Linux
rm -rf dist

# Rebuild later with:
npm run build
```

---

## 📊 Analysis Commands

### Check Bundle Size
```bash
npm run build
# Then check the dist/ folder size
```

### Analyze What's in the Bundle
```bash
# Install analyzer
npm install -D rollup-plugin-visualizer

# Add to vite.config.js
# Then build and check stats.html
```

---

## 🐛 Troubleshooting Commands

### Clear npm Cache
```bash
npm cache clean --force
```

### Reinstall Everything
```bash
# Windows
rmdir /s /q node_modules
del package-lock.json
npm install

# Mac/Linux
rm -rf node_modules package-lock.json
npm install
```

### Check Node Version
```bash
node --version
npm --version
```

### Fix Permission Errors (Mac/Linux)
```bash
sudo chown -R $(whoami) .
```

---

## 🎯 Quick Testing Commands

### Test Voice Synthesis (Browser Console)
```javascript
const utterance = new SpeechSynthesisUtterance("Hello!");
window.speechSynthesis.speak(utterance);
```

### Test localStorage (Browser Console)
```javascript
// Save
localStorage.setItem('test', 'value');

// Read
localStorage.getItem('test');

// Clear
localStorage.clear();
```

### Simulate Touch Events (Browser DevTools)
1. Open DevTools (F12)
2. Click device toolbar icon (phone/tablet icon)
3. Select device (e.g., "iPhone 12")
4. Interact with touch simulation

---

## 📱 Mobile Testing

### Test on Real Device (Same Network)
```bash
# Start dev server
npm run dev

# Note the Local network address shown (e.g., 192.168.1.5:3000)
# Open that URL on your phone/tablet
```

### Test Responsive Design (Browser)
```
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select device or custom size
```

---

## 🔐 Security Commands

### Check for Vulnerabilities
```bash
npm audit
```

### Fix Vulnerabilities
```bash
npm audit fix
```

### Update Package with Security Patch
```bash
npm update package-name
```

---

## 📝 Documentation Commands

### Generate File Tree
```bash
# Mac/Linux
tree -I 'node_modules|dist'

# Windows (if tree is available)
tree /F /A

# Or use find:
find . -type f -not -path "./node_modules/*" -not -path "./dist/*"
```

### Count Components
```bash
ls src/components/*.jsx | wc -l
```

---

## 💡 Useful Shortcuts

### VS Code (if using)
- `Ctrl+P` - Quick file open
- `Ctrl+Shift+F` - Search in files
- `Ctrl+Shift+P` - Command palette
- `Alt+Shift+F` - Format document
- `F2` - Rename symbol

### Browser DevTools
- `Ctrl+Shift+C` - Inspect element
- `Ctrl+Shift+J` - Open console
- `Ctrl+Shift+M` - Device toolbar
- `Ctrl+R` - Reload
- `Ctrl+Shift+R` - Hard reload

---

## 🎓 Learning Commands

### View React DevTools
```bash
# Install React DevTools browser extension
# Then press F12 and look for "Components" and "Profiler" tabs
```

### Check Performance
```bash
# In browser DevTools
# Go to Performance tab
# Record interaction
# Analyze results
```

---

## 🔄 Workflow Examples

### Daily Development Workflow
```bash
# 1. Start coding
npm run dev

# 2. Make changes in your editor
# (Changes auto-reload in browser)

# 3. Test in browser

# 4. When done
Ctrl+C  # Stop server
git add .
git commit -m "Description of changes"
git push
```

### Deployment Workflow
```bash
# 1. Test everything works
npm run dev

# 2. Build production version
npm run build

# 3. Test production build
npm run preview

# 4. Deploy (example: Netlify)
# Drag dist/ folder to netlify.com

# 5. Test live site
```

### Customization Workflow
```bash
# 1. Find what you want to change
grep -r "text to find" src/

# 2. Edit the file in your editor

# 3. Save and check browser
# (Auto-reloads if dev server running)

# 4. Commit when happy
git add .
git commit -m "Changed X to Y"
```

---

## 🆘 Emergency Commands

### Game Won't Start
```bash
# 1. Kill any running servers
Ctrl+C (in terminal)

# 2. Clear everything
rm -rf node_modules dist
npm cache clean --force

# 3. Reinstall
npm install

# 4. Try again
npm run dev
```

### Can't See Changes
```bash
# 1. Hard reload browser
Ctrl+Shift+R

# 2. Clear browser cache
Ctrl+Shift+Delete

# 3. Clear localStorage
# (In browser console: localStorage.clear())

# 4. Restart dev server
Ctrl+C
npm run dev
```

### Build Fails
```bash
# Check for errors in console
# Usually a syntax error in code

# Try:
npm run build
# Read error message carefully
# Fix the file mentioned
# Try again
```

---

## 📞 Quick Reference Card

```
┌─────────────────────────────────────────┐
│  MOST USED COMMANDS                     │
├─────────────────────────────────────────┤
│  npm install      Install dependencies  │
│  npm run dev      Start dev server      │
│  npm run build    Build for production  │
│  Ctrl+C           Stop server           │
│  Ctrl+Shift+R     Hard reload browser   │
│  F12              Open DevTools         │
│  Ctrl+Shift+F     Search in files       │
└─────────────────────────────────────────┘
```

---

## 💾 Save These Commands

Bookmark this file or print this page for quick reference!

---

**Last Updated**: December 2024
