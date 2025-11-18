/**
 * UI Controller Module
 * Handles all DOM manipulation and user interactions
 */

export class UIController {
  constructor() {
    this.elements = {};
    this.onPlayCallback = null;
    this.onSpeedChangeCallback = null;
  }

  /**
   * Initialize UI by caching DOM elements
   */
  init() {
    this.elements = {
      textInput: document.getElementById('text-input'),
      playButton: document.getElementById('play-button'),
      stopButton: document.getElementById('stop-button'),
      speedSlider: document.getElementById('speed-slider'),
      speedValue: document.getElementById('speed-value'),
      currentChar: document.getElementById('current-char'),
      currentMorse: document.getElementById('current-morse'),
      status: document.getElementById('status')
    };

    this.attachEventListeners();
    this.updateSpeedDisplay();
    return this;
  }

  /**
   * Attach event listeners to UI elements
   */
  attachEventListeners() {
    this.elements.playButton.addEventListener('click', () => {
      if (this.onPlayCallback) {
        this.onPlayCallback();
      }
    });

    this.elements.stopButton.addEventListener('click', () => {
      if (this.onStopCallback) {
        this.onStopCallback();
      }
    });

    this.elements.speedSlider.addEventListener('input', () => {
      this.updateSpeedDisplay();
      if (this.onSpeedChangeCallback) {
        this.onSpeedChangeCallback(this.getSpeed());
      }
    });

    // Enable play on Enter key
    this.elements.textInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && this.onPlayCallback) {
        this.onPlayCallback();
      }
    });
  }

  /**
   * Register callback for play button
   */
  onPlay(callback) {
    this.onPlayCallback = callback;
  }

  /**
   * Register callback for stop button
   */
  onStop(callback) {
    this.onStopCallback = callback;
  }

  /**
   * Register callback for speed changes
   */
  onSpeedChange(callback) {
    this.onSpeedChangeCallback = callback;
  }

  /**
   * Get current text input value
   */
  getText() {
    return this.elements.textInput.value;
  }

  /**
   * Get current speed (WPM)
   */
  getSpeed() {
    return parseInt(this.elements.speedSlider.value, 10);
  }

  /**
   * Update speed display
   */
  updateSpeedDisplay() {
    const wpm = this.getSpeed();
    this.elements.speedValue.textContent = `${wpm} WPM`;
  }

  /**
   * Display current character being played
   */
  showCurrentCharacter(char, morse) {
    if (char === null) {
      this.elements.currentChar.textContent = '';
      this.elements.currentMorse.innerHTML = '';
    } else if (char === ' ') {
      this.elements.currentChar.textContent = '(space)';
      this.elements.currentMorse.innerHTML = '';
    } else {
      this.elements.currentChar.textContent = char;
      // Render dots and dashes as styled elements for better visibility
      const morseHTML = morse.split('').map(symbol => {
        if (symbol === '.') {
          return '<span class="morse-dot">●</span>';
        } else if (symbol === '-') {
          return '<span class="morse-dash">▬</span>';
        }
        return '';
      }).join('');
      this.elements.currentMorse.innerHTML = morseHTML;
    }
  }

  /**
   * Set status message
   */
  setStatus(message, type = 'info') {
    this.elements.status.textContent = message;
    this.elements.status.className = `status ${type}`;
  }

  /**
   * Clear status message
   */
  clearStatus() {
    this.elements.status.textContent = '';
    this.elements.status.className = 'status';
  }

  /**
   * Set UI state during playback
   */
  setPlayingState(isPlaying) {
    this.elements.playButton.disabled = isPlaying;
    this.elements.stopButton.disabled = !isPlaying;
    this.elements.textInput.disabled = isPlaying;
    this.elements.speedSlider.disabled = isPlaying;

    if (isPlaying) {
      this.elements.playButton.classList.add('disabled');
      this.elements.stopButton.classList.remove('disabled');
    } else {
      this.elements.playButton.classList.remove('disabled');
      this.elements.stopButton.classList.add('disabled');
    }
  }

  /**
   * Show error message
   */
  showError(message) {
    this.setStatus(message, 'error');
  }

  /**
   * Validate input
   */
  validateInput() {
    const text = this.getText().trim();
    if (!text) {
      this.showError('Please enter some text');
      return false;
    }
    return true;
  }
}
