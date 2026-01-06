# Quick Start Guide

## For Non-Technical Users

### What You Need

1. **Node.js** installed on your computer
   - Download from: https://nodejs.org/
   - Choose the "LTS" (Long Term Support) version
   - Install with default settings

### How to Run the Game

1. **Open Terminal/Command Prompt**
   - Windows: Press `Win + R`, type `cmd`, press Enter
   - Mac: Press `Cmd + Space`, type `terminal`, press Enter

2. **Navigate to the game folder**
   ```bash
   cd "C:\Users\alvar\OneDrive\Desktop\CC Sandbox\math game\equal-groups-game"
   ```

3. **Install the game (first time only)**
   ```bash
   npm install
   ```
   This downloads all the necessary code libraries. Takes 1-2 minutes.

4. **Start the game**
   ```bash
   npm run dev
   ```

5. **Play!**
   - Your browser should open automatically
   - If not, go to: `http://localhost:3000`
   - The game is now running!

6. **Stop the game**
   - Go back to the terminal
   - Press `Ctrl + C`

### Next Steps

- **Read ARCHITECTURE.md** for a non-technical overview of how it works
- **Read README.md** for detailed information and customization options
- **Test the game** with your child!

### Common Issues

**"npm command not found"**
- You need to install Node.js first (see step 1)

**Port already in use**
- Something else is using port 3000
- The game will automatically try port 3001 instead

**Changes not showing**
- Refresh your browser (F5 or Cmd+R)
- If using production build, run `npm run build` again

### File Overview

- **ARCHITECTURE.md** ← Start here! Non-technical explanation
- **README.md** ← Technical details and how-to guides
- **QUICK_START.md** ← This file
- **src/** ← All the game code
- **package.json** ← Project configuration

---

**That's it! Happy playing!** 🎉
