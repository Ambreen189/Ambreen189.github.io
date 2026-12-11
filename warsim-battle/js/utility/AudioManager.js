export class AudioManager {
  constructor() {
    this.enabled = false;
    this.context = null;
    this.master = null;
    this.ambientNodes = [];
    this.melodyTimer = null;
    this.melodyIndex = 0;
    this.melody = [392, 523.25, 659.25, 587.33, 440, 523.25, 349.23, 392];
  }

  async toggle() {
    if (this.enabled) {
      this.stopMusic();
      return false;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;

    this.context = this.context || new AudioContextClass();
    await this.context.resume();
    this.master = this.context.createGain();
    this.master.gain.setValueAtTime(0.0001, this.context.currentTime);
    this.master.gain.exponentialRampToValueAtTime(0.22, this.context.currentTime + 1.8);
    this.master.connect(this.context.destination);
    this.enabled = true;
    this.startAmbient();
    return true;
  }

  startAmbient() {
    if (!this.enabled || !this.context || !this.master) return;

    // A gentle, original fantasy soundscape made with layered sustained tones.
    [110, 164.81, 220].forEach((frequency, index) => {
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      const filter = this.context.createBiquadFilter();
      oscillator.type = index === 1 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      filter.type = "lowpass";
      filter.frequency.value = 520;
      gain.gain.value = [0.12, 0.075, 0.035][index];
      oscillator.connect(filter);
      filter.connect(gain);
      gain.connect(this.master);
      oscillator.start();
      this.ambientNodes.push(oscillator, filter, gain);
    });

    this.playMelodyNote();
    this.melodyTimer = window.setInterval(() => this.playMelodyNote(), 1750);
  }

  playMelodyNote() {
    if (!this.enabled || !this.context || !this.master) return;
    const frequency = this.melody[this.melodyIndex % this.melody.length];
    this.melodyIndex += 1;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    const now = this.context.currentTime;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + 1.4);
  }

  tone(frequency = 440, duration = 0.12, type = "sine", volume = 0.035) {
    if (!this.enabled || !this.context || !this.master) return;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    const now = this.context.currentTime;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  spell() {
    this.tone(520, 0.2, "triangle", 0.16);
    window.setTimeout(() => this.tone(760, 0.28, "sine", 0.11), 100);
  }

  impact() {
    this.tone(92, 0.24, "sawtooth", 0.13);
    this.tone(180, 0.16, "triangle", 0.07);
  }

  stopMusic() {
    this.enabled = false;
    window.clearInterval(this.melodyTimer);
    this.melodyTimer = null;
    if (this.master && this.context) {
      const oldMaster = this.master;
      oldMaster.gain.cancelScheduledValues(this.context.currentTime);
      oldMaster.gain.setTargetAtTime(0.0001, this.context.currentTime, 0.12);
      window.setTimeout(() => {
        this.ambientNodes.forEach(node => {
          if (typeof node.stop === "function") { try { node.stop(); } catch {} }
          if (typeof node.disconnect === "function") node.disconnect();
        });
        oldMaster.disconnect();
      }, 450);
    }
    this.ambientNodes = [];
    this.master = null;
  }
}
