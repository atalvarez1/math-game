// Voice prompt utilities using Web Speech API

class VoicePrompt {
  constructor() {
    this.synthesis = window.speechSynthesis;
    this.enabled = true;
  }

  // Speak a message with child-friendly voice settings
  speak(text, options = {}) {
    if (!this.enabled || !this.synthesis) return;

    // Cancel any ongoing speech
    this.synthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Child-friendly settings
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1.2; // Slightly higher pitch (friendlier)
    utterance.volume = options.volume || 1.0;

    // Try to use a friendly voice if available
    const voices = this.synthesis.getVoices();
    const preferredVoice = voices.find(voice =>
      voice.name.includes('Google') ||
      voice.name.includes('Female') ||
      voice.lang.startsWith('en')
    );

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    this.synthesis.speak(utterance);
  }

  // Specific game prompts
  promptLevel(numBowls, itemsPerBowl) {
    const itemWord = itemsPerBowl === 1 ? 'one' : itemsPerBowl === 2 ? 'two' : itemsPerBowl === 3 ? 'three' : 'four';
    this.speak(`Put ${itemWord} in each bowl!`);
  }

  promptSuccess() {
    const messages = [
      'Nice! Same in each bowl!',
      'Great job! They all match!',
      'Perfect! Equal groups!',
      'Wonderful! Same in each one!',
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    this.speak(randomMessage);
  }

  promptNeedMore(count = 1) {
    if (count === 1) {
      this.speak('This bowl needs one more.');
    } else {
      this.speak(`This bowl needs ${count} more.`);
    }
  }

  promptTooMany(count = 1) {
    if (count === 1) {
      this.speak('This bowl has too many. Take one out.');
    } else {
      this.speak(`This bowl has too many. Take ${count} out.`);
    }
  }

  promptWelcome() {
    this.speak('Welcome! Let\'s make equal groups!');
  }

  promptAllDone() {
    this.speak('All done! Great playing!');
  }

  // Enable/disable voice
  setEnabled(enabled) {
    this.enabled = enabled;
    if (!enabled) {
      this.synthesis.cancel();
    }
  }

  // Stop any current speech
  stop() {
    this.synthesis.cancel();
  }
}

// Create singleton instance
const voicePrompt = new VoicePrompt();

// Ensure voices are loaded
if (typeof window !== 'undefined' && window.speechSynthesis) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

export default voicePrompt;
