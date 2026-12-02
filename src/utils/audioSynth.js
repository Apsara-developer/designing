// Procedural Web Audio API soundscape & futuristic UI micro-chimes
// Zero external assets required; gracefully handles browser autoplay policies.

class NovaAudioSynth {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.ambientNodes = [];
    this.masterGain = null;
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.08;
    this.masterGain.connect(this.ctx.destination);
  }

  toggle() {
    this.init();
    if (!this.ctx) return false;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.startAmbient();
      this.playChime(587.33, 0.14);
    } else {
      this.stopAmbient();
    }
    return this.enabled;
  }

  startAmbient() {
    if (!this.ctx || this.ambientNodes.length > 0) return;
    const now = this.ctx.currentTime;
    const freqs = [55, 110, 164.81]; // Deep A1 + harmonic fifths

    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(f, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(280 + idx * 90, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.25 : 0.09, now + 1.8);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);

      this.ambientNodes.push({ osc, gain });
    });
  }

  stopAmbient() {
    if (!this.ctx || this.ambientNodes.length === 0) return;
    const now = this.ctx.currentTime;
    this.ambientNodes.forEach(({ osc, gain }) => {
      try {
        gain.gain.setValueAtTime(gain.gain.value, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
        osc.stop(now + 0.55);
      } catch {
        // Ignore already stopped oscillators
      }
    });
    this.ambientNodes = [];
  }

  playChime(freq = 660, duration = 0.12) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + duration);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playTransition() {
    if (!this.enabled || !this.ctx) return;
    this.playChime(440, 0.18);
    setTimeout(() => this.playChime(659.25, 0.22), 70);
  }
}

export const novaAudio = new NovaAudioSynth();
