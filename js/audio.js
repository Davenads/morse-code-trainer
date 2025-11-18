/**
 * Audio Module
 * Handles morse code audio generation using Web Audio API
 */

export class MorseAudioPlayer {
  constructor(frequency = 600) {
    this.audioContext = null;
    this.frequency = frequency;
    this.isPlaying = false;
  }

  /**
   * Initialize audio context (must be called after user interaction)
   */
  init() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return this;
  }

  /**
   * Play a single tone
   * @param {number} duration - Duration in milliseconds
   * @returns {Promise} Resolves when tone finishes
   */
  playTone(duration) {
    return new Promise((resolve) => {
      if (!this.audioContext) {
        this.init();
      }

      const oscillator = this.audioContext.createOscillator();
      const gainNode = this.audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(this.audioContext.destination);

      oscillator.frequency.value = this.frequency;
      oscillator.type = 'sine';

      // Envelope for smooth attack/release (prevents clicks)
      const now = this.audioContext.currentTime;
      const attackTime = 0.005; // 5ms attack
      const releaseTime = 0.005; // 5ms release

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.3, now + attackTime);
      gainNode.gain.setValueAtTime(0.3, now + duration / 1000 - releaseTime);
      gainNode.gain.linearRampToValueAtTime(0, now + duration / 1000);

      oscillator.start(now);
      oscillator.stop(now + duration / 1000);

      oscillator.onended = resolve;
    });
  }

  /**
   * Play silence (gap)
   * @param {number} duration - Duration in milliseconds
   * @returns {Promise} Resolves when silence finishes
   */
  playSilence(duration) {
    return new Promise((resolve) => {
      setTimeout(resolve, duration);
    });
  }

  /**
   * Play morse code sequence
   * @param {Array<Object>} morseSequence - Array from textToMorse()
   * @param {Object} timing - Timing object from getMorseTiming()
   * @param {Function} onCharacter - Callback when each character starts
   * @returns {Promise} Resolves when playback completes
   */
  async playMorseSequence(morseSequence, timing, onCharacter = null) {
    if (this.isPlaying) {
      throw new Error('Already playing');
    }

    this.isPlaying = true;

    try {
      for (let i = 0; i < morseSequence.length; i++) {
        const { char, morse, isSpace } = morseSequence[i];

        // Notify UI of current character
        if (onCharacter) {
          onCharacter(char, morse);
        }

        if (isSpace) {
          // Word gap (7 dot durations, but we already have charGap from previous char)
          await this.playSilence(timing.wordGap - timing.charGap);
        } else {
          // Play dots and dashes
          for (let j = 0; j < morse.length; j++) {
            const symbol = morse[j];
            const duration = symbol === '.' ? timing.dot : timing.dash;

            await this.playTone(duration);

            // Symbol gap (between dots/dashes in same character)
            if (j < morse.length - 1) {
              await this.playSilence(timing.symbolGap);
            }
          }

          // Character gap (between characters)
          if (i < morseSequence.length - 1) {
            await this.playSilence(timing.charGap);
          }
        }
      }
    } finally {
      this.isPlaying = false;
      if (onCharacter) {
        onCharacter(null, null); // Clear display
      }
    }
  }

  /**
   * Stop current playback
   */
  stop() {
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
      this.isPlaying = false;
    }
  }

  /**
   * Set frequency for morse tones
   * @param {number} freq - Frequency in Hz (typically 400-800)
   */
  setFrequency(freq) {
    this.frequency = freq;
  }
}
