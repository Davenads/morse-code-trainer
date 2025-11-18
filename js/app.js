/**
 * Main Application Module
 * Orchestrates morse code, audio, and UI components
 */

import { textToMorse, getMorseTiming } from './morse.js';
import { MorseAudioPlayer } from './audio.js';
import { UIController } from './ui.js';

class MorseCodeTrainer {
  constructor() {
    this.audioPlayer = new MorseAudioPlayer();
    this.ui = new UIController();
    this.currentSpeed = 20; // Default WPM
  }

  /**
   * Initialize the application
   */
  init() {
    this.ui.init();
    this.attachHandlers();
    this.ui.setStatus('Ready to play morse code');
    console.log('Morse Code Trainer initialized');
  }

  /**
   * Attach UI event handlers
   */
  attachHandlers() {
    this.ui.onPlay(() => this.handlePlay());
    this.ui.onStop(() => this.handleStop());
    this.ui.onSpeedChange((wpm) => this.handleSpeedChange(wpm));
  }

  /**
   * Handle play button click
   */
  async handlePlay() {
    // Validate input
    if (!this.ui.validateInput()) {
      return;
    }

    const text = this.ui.getText();

    try {
      // Convert text to morse
      const morseSequence = textToMorse(text);

      if (morseSequence.length === 0) {
        this.ui.showError('No valid characters to convert');
        return;
      }

      // Initialize audio context (requires user interaction)
      this.audioPlayer.init();

      // Get timing based on current speed
      const timing = getMorseTiming(this.currentSpeed);

      // Update UI state
      this.ui.setPlayingState(true);
      this.ui.setStatus(`Playing at ${this.currentSpeed} WPM...`, 'playing');

      // Play morse sequence with character callback
      await this.audioPlayer.playMorseSequence(
        morseSequence,
        timing,
        (char, morse) => this.ui.showCurrentCharacter(char, morse)
      );

      // Playback complete
      this.ui.setStatus('Playback complete');
      this.ui.setPlayingState(false);

    } catch (error) {
      console.error('Playback error:', error);
      this.ui.showError(error.message || 'Playback failed');
      this.ui.setPlayingState(false);
    }
  }

  /**
   * Handle stop button click
   */
  handleStop() {
    this.audioPlayer.stop();
    this.ui.setPlayingState(false);
    this.ui.showCurrentCharacter(null, null);
    this.ui.setStatus('Stopped');
  }

  /**
   * Handle speed change
   */
  handleSpeedChange(wpm) {
    this.currentSpeed = wpm;
    console.log(`Speed changed to ${wpm} WPM`);
  }
}

// Initialize app when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const app = new MorseCodeTrainer();
    app.init();
  });
} else {
  const app = new MorseCodeTrainer();
  app.init();
}
