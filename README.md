# Morse Code Trainer

A lightweight, modular web application for converting text to Morse code audio. Built with vanilla JavaScript following modern best practices.

## Features

- **Text to Morse Conversion**: Type any text and hear it played as authentic morse code
- **Adjustable Speed**: Control playback speed from 5-40 WPM (words per minute)
- **Real-time Display**: See the current character and its morse pattern during playback
- **Clean UI**: Modern, accessible interface with keyboard support
- **Web Audio API**: High-quality tone generation with proper morse timing

## Tech Stack

- **Pure Vanilla JavaScript** (ES6+ modules)
- **Web Audio API** for audio generation
- **Semantic HTML5** for accessibility
- **Modern CSS** with CSS custom properties
- **No build tools required** - runs directly in the browser

## Project Structure

```
morse-code-trainer/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # All styling
├── js/
│   ├── morse.js           # Morse code data & conversion logic
│   ├── audio.js           # Web Audio API wrapper
│   ├── ui.js              # UI controller (DOM manipulation)
│   └── app.js             # Main application orchestrator
└── README.md              # This file
```

## Architecture

The application follows a modular architecture with clear separation of concerns:

### Module Responsibilities

1. **morse.js** - Pure data and conversion logic
   - Morse code character mappings
   - Text-to-morse conversion
   - Timing calculations (PARIS standard)

2. **audio.js** - Audio playback
   - Web Audio API wrapper
   - Tone generation with proper envelope
   - Sequence playback with timing

3. **ui.js** - User interface
   - DOM element management
   - Event handling
   - State management
   - User feedback

4. **app.js** - Application orchestration
   - Coordinates all modules
   - Handles application logic
   - Error handling

## How to Run

### Option 1: Simple HTTP Server (Python)
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

### Option 2: Node.js HTTP Server
```bash
npx http-server -p 8000
```

### Option 3: VS Code Live Server
- Install "Live Server" extension
- Right-click `index.html` and select "Open with Live Server"

### Option 4: Direct File Access
- Simply open `index.html` in a modern browser
- Note: Some browsers may restrict Web Audio API without HTTPS

## Usage

1. Enter text in the input field (supports A-Z, 0-9, and common punctuation)
2. Adjust the speed slider (5-40 WPM)
3. Click "Play" or press Enter
4. Watch the current character display while morse code plays
5. Click "Stop" to interrupt playback

## Browser Support

Requires a modern browser with:
- ES6+ modules support
- Web Audio API
- Recommended: Chrome, Firefox, Safari, Edge (recent versions)

## Morse Code Timing

The app uses standard morse timing based on the PARIS method:
- **Dot**: 1 unit
- **Dash**: 3 units
- **Gap between symbols**: 1 unit
- **Gap between characters**: 3 units
- **Gap between words**: 7 units

At 20 WPM: 1 unit = 60ms

## Future Enhancements

Potential features for future versions:
- Morse to text (decoder mode)
- Character-by-character training mode
- Speed challenges and games
- Custom practice text/RSS feeds
- Farnsworth spacing option
- Progress tracking
- Downloadable audio files

## License

Open source - feel free to use and modify as needed.
