# Modern Greeting Web Application

A beautiful, modern greeting application with animated effects.

## Features

- **Interactive Greeting**: Enter your name and click "Greet" to see a personalized greeting
- **3 Unique Animations**: 
  - Confetti - colorful pieces falling from the top
  - Party Popper - explosion effect from the center
  - Glowing Burst - radial glowing particles
- **Random Animation Selection**: Each click triggers a randomly selected animation
- **Non-overlapping Animations**: Previous animations clear before new ones play
- **Responsive Design**: Works beautifully on desktop and mobile
- **Validation**: Shows friendly message if name is empty

## Project Structure

```
greet/
├── index.html      # Main application HTML
├── styles.css      # CSS styling and animations
├── animations.js   # Animation module (confetti, party popper, glowing burst)
├── app.js          # Main application logic
├── test.html       # Test runner page
├── tests.js        # Automated test suite (15 tests)
└── README.md       # This file
```

## How to Run

### Option 1: Using Python HTTP Server
```bash
cd c:\Users\HP\greet
python -m http.server 8080
```
Then open http://localhost:8080 in your browser.

### Option 2: Using Node.js HTTP Server
```bash
cd c:\Users\HP\greet
npx http-server -p 8080
```
Then open http://localhost:8080 in your browser.

### Option 3: Open Directly
Simply double-click `index.html` to open in your default browser.

## Running Tests

1. Start a local server (see above)
2. Navigate to http://localhost:8080/test.html
3. Tests will auto-run on page load
4. View results in the right panel

## Test Coverage

The test suite verifies:
- Label "Enter your Name" exists
- Text input with correct placeholder exists
- "Greet" button exists
- Greeting display shows "Hello, [name]!"
- All 3 animation methods exist
- Animations clear properly
- Random animation selection works
- Animation containers exist
- UI is centered
- Each animation creates particles
- Empty name validation works

## Technologies Used

- HTML5
- CSS3 (Flexbox, CSS Variables, Keyframe Animations)
- Vanilla JavaScript (ES6+)
