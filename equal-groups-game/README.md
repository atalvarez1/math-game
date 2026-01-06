# Equal Groups Game

A simple, engaging web game that teaches 3-year-olds about **equal groups** through interactive play.

## 🎯 What This Game Does

Children learn to make equal groups by:
- Tapping items (cookies, cars, fish) to pick them up
- Tapping bowls to place items inside
- Getting friendly feedback to guide them
- Celebrating when all bowls have the same amount!

## 🚀 Quick Start

### Prerequisites

You need Node.js and npm installed on your computer.
- **Download Node.js**: https://nodejs.org/ (choose the LTS version)

### Installation

1. Open a terminal/command prompt
2. Navigate to this project folder:
   ```bash
   cd "C:\Users\alvar\OneDrive\Desktop\CC Sandbox\math game\equal-groups-game"
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open your browser and go to: `http://localhost:3000`

### Building for Production

To create a production-ready version:

```bash
npm run build
```

This creates a `dist` folder with optimized files you can deploy to any web host.

To preview the production build:

```bash
npm run preview
```

## 📁 Project Structure

```
equal-groups-game/
├── src/
│   ├── components/          # UI building blocks
│   │   ├── App.jsx          # Main game controller
│   │   ├── StartScreen.jsx  # Welcome screen
│   │   ├── GameBoard.jsx    # Play area
│   │   ├── Bowl.jsx         # Individual bowl
│   │   ├── Item.jsx         # Individual item
│   │   ├── SuccessScreen.jsx
│   │   ├── GrownupsGate.jsx
│   │   └── Settings.jsx
│   │
│   ├── hooks/
│   │   └── useGameState.js  # Game state management
│   │
│   ├── utils/
│   │   ├── voicePrompt.js   # Text-to-speech
│   │   └── validation.js    # Answer checking
│   │
│   ├── data/
│   │   ├── levels.js        # Level definitions
│   │   └── themes.js        # Visual themes
│   │
│   ├── main.jsx             # App entry point
│   └── index.css            # All styles
│
├── public/                  # Static assets
├── index.html              # HTML shell
├── package.json            # Dependencies
├── vite.config.js          # Build config
├── ARCHITECTURE.md         # Non-technical overview
└── README.md               # This file
```

## 🎮 How to Play

1. **Start**: Press the big "Play!" button
2. **Listen**: The game says "Put 2 in each bowl!" (for example)
3. **Tap an item** to pick it up
4. **Tap a bowl** to drop the item in
5. **Repeat** until all items are placed
6. **Get feedback**: The game automatically checks and guides you
7. **Celebrate** when correct, then move to the next level!

## ⚙️ Grown-ups Settings

Press the "Grown-ups" button (bottom-right on start screen) and hold for 3 seconds to access:

- **Sound on/off**: Disable voice prompts
- **Difficulty range**: Limit max bowls (2-5) and items per bowl (1-4)
- **Reset progress**: Start over from level 1

All settings are saved locally on the device.

## 🎨 Themes

The game includes three themes:
- 🍪 **Snacks**: Cookies and plates
- 🚗 **Cars**: Cars and parking spots
- 🐠 **Animals**: Fish and bowls

Themes rotate through levels automatically.

## 📱 Device Support

Works on:
- ✅ iPhones and iPads (iOS Safari)
- ✅ Android phones and tablets (Chrome)
- ✅ Desktop browsers (Chrome, Firefox, Safari, Edge)

Optimized for touch devices with large tap targets and child-friendly interactions.

## 🧠 Educational Design

### Learning Objectives
- Understanding equal groups (same amount in each container)
- Recognizing when groups are unequal
- Early counting skills (1-4)
- One-to-one correspondence

### Difficulty Progression
The game gradually increases challenge:
1. **Level 1**: 2 bowls × 1 item each (2 total)
2. **Level 2**: 2 bowls × 2 items each (4 total)
3. **Level 3**: 3 bowls × 1 item each (3 total)
4. **Level 4**: 3 bowls × 2 items each (6 total)
5. **Level 5**: 4 bowls × 1 item each (4 total)
6. **Level 6**: 4 bowls × 2 items each (8 total)

Only one dimension changes at a time (either bowls or items-per-bowl).

### Feedback Philosophy
- ✅ Specific, actionable guidance ("This bowl needs one more")
- ✅ Unlimited tries, no penalties
- ✅ Celebration-focused (never says "wrong")
- ✅ Auto-check when all items placed

## 🔒 Privacy & Safety

- **No accounts**: Play immediately, no signup
- **Local storage only**: All data stays on your device
- **No tracking**: No analytics or behavior monitoring
- **No ads**: 100% ad-free experience
- **Offline-capable**: Works without internet after first load
- **No external links**: Self-contained game

Perfect for young children!

## 🛠️ Customization

### Changing Levels

Edit `src/data/levels.js`:

```javascript
{
  id: 7,
  numBowls: 5,
  itemsPerBowl: 2,
  theme: 'snacks',
  assistMode: false,
}
```

### Adding Themes

Edit `src/data/themes.js`:

```javascript
myTheme: {
  name: 'My Theme',
  item: { emoji: '🌟', label: 'star', color: '#FFD700' },
  bowl: { emoji: '🎁', label: 'box', color: '#FF6B6B' },
  background: '#FFF0F5',
  accentColor: '#9C27B0',
}
```

### Changing Voice Prompts

Edit `src/utils/voicePrompt.js` to customize messages.

### Styling

All visual styles are in `src/index.css`. Inline styles in components can also be adjusted.

## 🐛 Troubleshooting

### Voice not working
- Check device volume
- Some browsers require user interaction before allowing speech
- Try pressing the "🔊 Repeat" button
- Check settings: sound may be disabled

### Touch not responding
- Ensure you're tapping directly on items/bowls
- Try refreshing the page
- Check if another modal is blocking interaction

### Game won't start
- Clear browser cache
- Try a different browser
- Check browser console for errors (F12)

## 🚢 Deployment Options

### Static Hosting (Recommended)

After running `npm run build`, deploy the `dist` folder to:

- **Netlify**: Drag & drop the `dist` folder at netlify.com
- **Vercel**: Connect your Git repo or upload the `dist` folder
- **GitHub Pages**: Push to gh-pages branch
- **Firebase Hosting**: `firebase deploy`
- **Any web server**: Copy `dist` contents to web root

### Requirements
- Just static file hosting
- No server-side code needed
- No database required

## 📊 Future Features (Tier 2 & 3)

Planned enhancements:
- Drag-and-drop interaction mode (alternative to tap)
- Hint escalation system (for struggling children)
- Distractor items (extra items to increase difficulty)
- Custom audio recordings (replace text-to-speech)
- Real illustrated graphics (replace emoji)
- Progress reports for parents
- Multiple languages
- Printable companion activities

## 🤝 Contributing

This is a learning game designed for young children. If you improve it:
- Keep it simple and age-appropriate
- Test with real 3-year-olds if possible
- Maintain large touch targets (min 60px)
- Ensure feedback is gentle and encouraging
- No scary sounds or visuals!

## 📄 License

This project is open source and available for educational use.

## 👨‍💻 Technical Details

- **Framework**: React 18
- **Build Tool**: Vite 6
- **Styling**: Plain CSS (no preprocessor)
- **State Management**: React hooks (useState, useEffect, custom hooks)
- **Voice**: Web Speech API
- **Storage**: localStorage
- **Browser Support**: Modern browsers (ES6+)

## 📞 Support

For technical questions, check:
1. This README
2. `ARCHITECTURE.md` for non-technical overview
3. Code comments in source files

---

**Made with ❤️ for young learners**
