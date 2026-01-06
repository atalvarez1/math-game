# Equal Groups Game - Architecture Overview
*A non-technical guide to understanding how the software works*

---

## What This Game Does (The Big Picture)

This is a web-based learning game that teaches 3-year-olds about **equal groups** (putting the same number of items in each container). The child sees bowls on screen, hears instructions like "Put 2 in each bowl," and taps items to place them into bowls. The game then checks if they got it right and provides friendly feedback.

---

## How the Game is Organized (Main Parts)

Think of the software like a theater production with different departments working together:

### 1. **The Stage (User Interface - what you see)**
- **Start Screen**: The welcome screen with a big "Play" button
- **Game Board**: Where the action happens - shows bowls, items, and instructions
- **Success Screen**: Celebration when you get it right
- **Grown-ups Settings**: Behind a "safety gate" where parents control difficulty

### 2. **The Script (Game Rules & Logic)**
- **Level Definitions**: Each level knows how many bowls, how many items per bowl, and which theme to use
- **Validation Rules**: Checks if each bowl has the correct number of items
- **Progression System**: Decides which level comes next (gets slightly harder each time)

### 3. **The Props Department (Data & Assets)**
- **Themes**: Three visual styles (Snacks, Cars, Animals) with different images
- **Sounds**: Voice instructions and sound effects
- **Settings Storage**: Remembers progress and parent preferences in the browser

### 4. **The Director (Game State Manager)**
- Keeps track of what's happening right now:
  - Which level are we on?
  - What items are in which bowls?
  - Is the child holding an item?
  - Has the child finished this level?

---

## How One Round of the Game Works (The Flow)

Here's what happens when a child plays one level:

```
1. SETUP
   └─> Game loads level config (e.g., "3 bowls, 2 items each, snack theme")
   └─> Shows empty bowls and a pile of items
   └─> Speaks: "Put 2 in each bowl!"

2. PLAY
   └─> Child taps an item (item "attaches" to their finger)
   └─> Child taps a bowl (item drops into that bowl)
   └─> Repeat until all items are placed

3. CHECK (happens automatically when all items placed)
   └─> Game counts items in each bowl
   └─> Compares each bowl to the target number (e.g., 2)

4. FEEDBACK
   ├─> If CORRECT:
   │   └─> Show celebration (confetti/animation)
   │   └─> Speak: "Nice! Same in each bowl!"
   │   └─> Move to next level
   │
   └─> If INCORRECT:
       └─> Highlight problem bowl
       └─> Speak: "This bowl needs one more" (or "has too many")
       └─> Let child try again (unlimited tries)

5. REPEAT
   └─> Go back to step 1 with the next level
```

---

## Key Components (The Building Blocks)

### **App.jsx** (The Main Controller)
- The "brain" that coordinates everything
- Decides which screen to show (Start, Game, Settings, etc.)
- Manages overall game state (current level, session progress)

### **GameBoard.jsx** (The Play Area)
- Displays the bowls and items
- Handles tapping/clicking interactions
- Shows instructions and prompts
- Triggers the check when ready

### **Bowl.jsx** (Individual Container)
- A single bowl component
- Shows how many items it contains
- Can highlight itself when it needs attention
- Supports removing items (undo)

### **Item.jsx** (Individual Game Piece)
- A single cookie/car/animal piece
- Has three states: "in the tray," "being held," "in a bowl"
- Changes appearance based on the current theme

### **VoicePrompt.js** (The Narrator)
- Uses browser text-to-speech to read instructions
- Speaks prompts like "Put 2 in each bowl"
- Speaks feedback like "Nice!" or "This bowl needs one more"

### **levels.js** (The Lesson Plan)
- A list of all game levels in order
- Each level specifies:
  - Number of bowls (2, 3, 4, etc.)
  - Items per bowl (1, 2, 3, etc.)
  - Which theme to use
  - Any special settings

### **themes.js** (The Art Department)
- Defines what each theme looks like:
  - Snacks: cookies, berries, plates
  - Cars: toy cars, parking spots
  - Animals: fish, bowls
- Contains emoji/simple graphics (upgradeable to real images later)

### **GrownupsGate.jsx** (Parent Control)
- A "hold for 3 seconds" button that prevents accidental access
- Opens the settings screen when unlocked

### **Settings.jsx** (Parent Dashboard)
- Allows parents to:
  - Adjust difficulty ranges
  - Choose interaction mode (tap vs drag - drag coming in Tier 2)
  - Toggle sounds
  - Reset progress

---

## Where Information is Stored

### **In the Browser (localStorage)**
- Current level progress
- Settings chosen by parents
- Completed levels history
- **Privacy note**: Nothing leaves the device; no internet required after loading

### **In Memory (while playing)**
- Current game state (which items are where)
- Held item (what the child is currently moving)
- Attempt counters (for hint system - Tier 2)

---

## How the Difficulty Progresses

The game slowly increases challenge by changing **one thing at a time**:

```
Level 1: 2 bowls × 1 item each  = 2 total items
Level 2: 2 bowls × 2 items each = 4 total items  (more items per bowl)
Level 3: 3 bowls × 1 item each  = 3 total items  (more bowls)
Level 4: 3 bowls × 2 items each = 6 total items  (more items per bowl)
Level 5: 4 bowls × 1 item each  = 4 total items  (more bowls)
Level 6: 4 bowls × 2 items each = 8 total items  (more items per bowl)
```

This gentle progression helps young children build confidence.

---

## Technology Choices (Why We Built It This Way)

### **React** (The Framework)
- **What it is**: A tool for building interactive web pages
- **Why we chose it**: Makes it easy to update the screen when things change (like items moving into bowls)

### **Vite** (The Builder)
- **What it is**: A tool that packages all the code and files together
- **Why we chose it**: Very fast, easy to set up, works great with React

### **Web Speech API** (The Voice)
- **What it is**: Built-in browser technology that reads text aloud
- **Why we chose it**: No need for recorded audio files; works in any language; free
- **Limitation**: Voice quality depends on the device

### **CSS Animations** (The Movement)
- **What it is**: Browser-native animation capabilities
- **Why we chose it**: Smooth, performant, no extra libraries needed

### **localStorage** (The Memory)
- **What it is**: Browser's way of remembering information
- **Why we chose it**: Simple, private (stays on device), no database needed

---

## File Structure (Where Everything Lives)

```
equal-groups-game/
│
├── public/                          # Static files (images, sounds)
│   └── (theme images will go here in future updates)
│
├── src/                             # All the game code
│   ├── components/                  # Visual building blocks
│   │   ├── App.jsx                  # Main game controller
│   │   ├── StartScreen.jsx          # Welcome screen
│   │   ├── GameBoard.jsx            # Where playing happens
│   │   ├── Bowl.jsx                 # Single bowl component
│   │   ├── Item.jsx                 # Single item component
│   │   ├── SuccessScreen.jsx        # Celebration screen
│   │   ├── GrownupsGate.jsx         # Parent access control
│   │   └── Settings.jsx             # Parent settings panel
│   │
│   ├── hooks/                       # Reusable game logic
│   │   └── useGameState.js          # Manages current game state
│   │
│   ├── utils/                       # Helper tools
│   │   ├── voicePrompt.js           # Text-to-speech functions
│   │   └── validation.js            # Checks if answers are correct
│   │
│   ├── data/                        # Game content
│   │   ├── levels.js                # Level definitions
│   │   └── themes.js                # Theme configurations
│   │
│   ├── main.jsx                     # Entry point (starts the app)
│   ├── App.jsx                      # Main app component
│   └── index.css                    # All the styling
│
├── index.html                       # The web page shell
├── package.json                     # Project configuration
├── vite.config.js                   # Build tool settings
│
└── ARCHITECTURE.md                  # This document!
```

---

## What Happens When You Start the Game

1. **Browser loads `index.html`**
2. **Vite injects the React code** into the page
3. **`main.jsx` starts** and renders the `App` component
4. **`App` checks localStorage** for saved progress
5. **Shows Start Screen** with theme choices
6. **When child presses Play**:
   - Loads first level from `levels.js`
   - Gets theme assets from `themes.js`
   - Renders `GameBoard` with bowls and items
   - Speaks the prompt using `voicePrompt.js`
7. **Child plays** by tapping items and bowls
8. **When all items placed**:
   - `validation.js` checks the answer
   - Shows appropriate feedback
   - Either celebrates and moves to next level, or gives hint to try again

---

## Parent Controls (Safety & Customization)

### How the "Grown-ups Gate" Works
- Button requires holding for 3 seconds
- Too complex for accidental child taps
- Opens settings panel when unlocked

### What Parents Can Control
- **Difficulty range**: Lock to easier or harder levels
- **Sound on/off**: For quiet environments
- **Interaction mode**: Tap vs drag (drag in Tier 2)
- **Auto-check vs manual**: Whether to check automatically or wait for button press
- **Reset progress**: Start over from level 1

---

## Privacy & Safety Design

### No Data Collection
- Everything stays on the device
- No accounts, no login
- No tracking or analytics (initially; can be added with parent opt-in later)

### No External Content
- No ads
- No links to other sites
- No chat or social features
- Self-contained game

### Offline-Capable
- Works without internet after initial load
- Can be saved to device home screen (Progressive Web App capability)

---

## Future Expansion Points (Tier 2 & 3)

The architecture is designed to easily add:

### Tier 2 Features
- **Drag-and-drop**: Alternative to tap-to-place (just swap the interaction handler)
- **Hint system**: Uses attempt counter to trigger escalating help
- **Distractor items**: Adds extra items to level configs
- **Manual check button**: Optional validation trigger

### Tier 3 Features
- **Custom audio recordings**: Replace text-to-speech with recorded voice
- **Real image assets**: Replace emoji with illustrated graphics
- **Progress analytics**: Track performance with parent opt-in
- **Multiple languages**: Text-to-speech already supports this; just need translations

---

## Common Questions

### "Why React instead of plain JavaScript?"
React makes it much easier to update the screen efficiently when things change. When an item moves from the tray to a bowl, React automatically re-draws just that part of the screen. With plain JavaScript, we'd have to manually code every update.

### "Why store data locally instead of in a database?"
For privacy and simplicity. Young children don't need accounts, and parents appreciate that nothing is tracked. If we add parent features later (like progress reports), we can add optional cloud sync.

### "Why text-to-speech instead of recorded audio?"
- Faster to develop (no recording sessions)
- Works in any language automatically
- Takes up less file space
- Can be upgraded to recorded voice later without changing the code

### "Can this work offline?"
Yes! After the first load, all files are cached. With minor additions (service worker), it can be a full Progressive Web App that works completely offline.

### "How do I customize it?"
- **Change difficulty**: Edit `src/data/levels.js`
- **Change themes**: Edit `src/data/themes.js`
- **Change wording**: Edit the prompt text in `GameBoard.jsx`
- **Change visuals**: Update `src/index.css` and theme image files

---

## Accessibility Features

### For Young Children
- **Large touch targets**: Minimum 60px tap areas (bigger than typical 44px)
- **Simple visuals**: High contrast, clear shapes
- **Audio + visual prompts**: Works for different learning styles
- **No reading required**: Everything is spoken; dots instead of numerals
- **Unlimited tries**: No penalty for mistakes; learn at your own pace

### For Different Devices
- **Responsive layout**: Works on phones, tablets, desktops
- **Touch-optimized**: No hover-dependent interactions
- **Works with sound off**: Visual cues are sufficient

---

## Summary

This game is a **single-page web application** that teaches equal grouping through:

1. **Simple tap interactions** (tap item, tap bowl, item moves)
2. **Clear audio prompts** (browser reads instructions aloud)
3. **Immediate feedback** (checks answer and guides correction)
4. **Gentle progression** (slowly adds more bowls or items)
5. **Parent controls** (adjust difficulty, manage settings)
6. **Privacy-first design** (everything local, nothing tracked)

The code is organized into **small, focused components** that each handle one job, making it easy to understand, test, and modify. The game state is managed centrally, so all components stay in sync.

---

**Last Updated**: December 2025
**Version**: 1.0 (Tier 1 MVP)
