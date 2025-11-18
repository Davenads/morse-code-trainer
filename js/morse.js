/**
 * Morse Code Module
 * Handles morse code data and text-to-morse conversion
 */

export const MORSE_CODE = {
  'A': '.-',    'B': '-...',  'C': '-.-.',  'D': '-..',   'E': '.',
  'F': '..-.',  'G': '--.',   'H': '....',  'I': '..',    'J': '.---',
  'K': '-.-',   'L': '.-..',  'M': '--',    'N': '-.',    'O': '---',
  'P': '.--.',  'Q': '--.-',  'R': '.-.',   'S': '...',   'T': '-',
  'U': '..-',   'V': '...-',  'W': '.--',   'X': '-..-',  'Y': '-.--',
  'Z': '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--', '4': '....-',
  '5': '.....', '6': '-....', '7': '--...', '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', "'": '.----.',
  '!': '-.-.--', '/': '-..-.', '(': '-.--.', ')': '-.--.-',
  '&': '.-...', ':': '---...', ';': '-.-.-.', '=': '-...-',
  '+': '.-.-.', '-': '-....-', '_': '..--.-', '"': '.-..-.',
  '$': '...-..-', '@': '.--.-.'
};

/**
 * Convert text to morse code
 * @param {string} text - Input text to convert
 * @returns {Array<Object>} Array of {char, morse, isSpace} objects
 */
export function textToMorse(text) {
  const normalized = text.trim().toUpperCase();
  const result = [];

  for (const char of normalized) {
    if (char === ' ') {
      // Word spaces are handled specially
      result.push({ char: ' ', morse: '', isSpace: true });
    } else if (MORSE_CODE[char]) {
      result.push({ char, morse: MORSE_CODE[char], isSpace: false });
    }
    // Ignore characters not in morse code table
  }

  return result;
}

/**
 * Get timing for morse code playback
 * @param {number} wpm - Words per minute (standard is 20 WPM)
 * @returns {Object} Timing values in milliseconds
 */
export function getMorseTiming(wpm = 20) {
  // Standard: PARIS method - 50 dot units per word
  // 1 WPM = 50 dot units per minute = 1200ms per dot unit at 1 WPM
  const dotDuration = 1200 / wpm;

  return {
    dot: dotDuration,
    dash: dotDuration * 3,
    symbolGap: dotDuration,      // Gap between dots/dashes in same character
    charGap: dotDuration * 3,     // Gap between characters
    wordGap: dotDuration * 7      // Gap between words
  };
}
