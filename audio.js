// ============================================================
// A VIDA LÁ FORA — Procedural Web Audio API Manager
// Zero external dependencies
// ============================================================

class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.initialized = false;
    this.muted = false;
    this.currentMode = null; // 'mystery' | 'morning' | 'dusk' | null
    this._timers = [];
    this._activeNodes = [];
    this._lastStepTime = 0;
  }

  init() {
    if (this.initialized) {
      this.resume();
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.85;
    this.masterGain.connect(this.ctx.destination);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.45;
    this.musicGain.connect(this.masterGain);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.65;
    this.sfxGain.connect(this.masterGain);

    this.initialized = true;
    this.resume();
  }

  async resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
      } catch (e) {}
    }
  }

  toggleMute() {
    this.init();
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.8, this.ctx.currentTime, 0.04);
    }
    return this.muted;
  }

  setMasterVolume(val) {
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(Math.max(0, Math.min(1, val)), this.ctx.currentTime, 0.05);
    }
  }

  setMusicVolume(val) {
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(Math.max(0, Math.min(1, val)), this.ctx.currentTime, 0.05);
    }
  }

  setSfxVolume(val) {
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(Math.max(0, Math.min(1, val)), this.ctx.currentTime, 0.05);
    }
  }

  stopAmbience() {
    this._timers.forEach(id => {
      clearTimeout(id);
      clearInterval(id);
    });
    this._timers = [];

    this._activeNodes.forEach(node => {
      try {
        if (typeof node.stop === 'function') node.stop();
        if (typeof node.disconnect === 'function') node.disconnect();
      } catch (e) {}
    });
    this._activeNodes = [];
    this.currentMode = null;
  }

  _playSoftNote(freq, duration, delay = 0, type = 'sine', gainVal = 0.14, cutoff = 1100) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainVal, now + Math.min(0.25, duration * 0.25));
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.musicGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
    this._activeNodes.push(osc);
    osc.onended = () => {
      const idx = this._activeNodes.indexOf(osc);
      if (idx !== -1) this._activeNodes.splice(idx, 1);
    };
  }

  async startMysteryAmbience() {
    if (this.currentMode === 'mystery' && this.ctx && this.ctx.state === 'running' && this._timers.length > 0) return;
    this.init();
    await this.resume();
    this.stopAmbience();
    this.currentMode = 'mystery';

    // Calm twilight/mystery progression (D minor / Dorian)
    const notes = [293.66, 349.23, 440.00, 392.00, 329.63, 261.63, 293.66, 440.00];
    let step = 0;

    const tick = () => {
      if (this.currentMode !== 'mystery') return;
      const freq = notes[step % notes.length];
      this._playSoftNote(freq, 2.6, 0, 'sine', 0.24, 1200);
      if (step % 2 === 0) {
        this._playSoftNote(freq * 0.5, 3.2, 0.08, 'triangle', 0.16, 850);
      }
      step++;
    };

    tick();
    const iv = setInterval(tick, 1800);
    this._timers.push(iv);
  }

  async startMorningAmbience() {
    if (this.currentMode === 'morning' && this.ctx && this.ctx.state === 'running' && this._timers.length > 0) return;
    this.init();
    await this.resume();
    this.stopAmbience();
    this.currentMode = 'morning';

    // Warm, light morning melody (C major pentatonic)
    const notes = [261.63, 329.63, 392.00, 440.00, 523.25, 440.00, 392.00, 329.63];
    let step = 0;

    const tick = () => {
      if (this.currentMode !== 'morning') return;
      const freq = notes[step % notes.length];
      this._playSoftNote(freq, 1.8, 0, 'triangle', 0.22, 1500);
      if (step % 4 === 0) {
        this._playSoftNote(130.81, 3.0, 0, 'sine', 0.16, 750);
      }
      step++;
    };

    tick();
    const iv = setInterval(tick, 1400);
    this._timers.push(iv);
  }

  async startDuskAmbience() {
    if (this.currentMode === 'dusk' && this.ctx && this.ctx.state === 'running' && this._timers.length > 0) return;
    this.init();
    await this.resume();
    this.stopAmbience();
    this.currentMode = 'dusk';

    // Deeper atmospheric crepuscular progression (A minor 9)
    const notes = [220.00, 261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 246.94];
    let step = 0;

    const tick = () => {
      if (this.currentMode !== 'dusk') return;
      const freq = notes[step % notes.length];
      this._playSoftNote(freq, 3.0, 0, 'sine', 0.22, 1100);
      if (step % 2 === 0) {
        this._playSoftNote(110.00, 3.8, 0.05, 'triangle', 0.16, 700);
      }
      step++;
    };

    tick();
    const iv = setInterval(tick, 2100);
    this._timers.push(iv);
  }

  _playSfxTone(freqStart, freqEnd, duration, type = 'sine', gainVal = 0.25, delay = 0) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainVal, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(env);
    env.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  playClueCollect() {
    this.init();
    this._playSfxTone(523.25, 523.25, 0.18, 'triangle', 0.24, 0);
    this._playSfxTone(659.25, 659.25, 0.22, 'triangle', 0.24, 0.09);
    this._playSfxTone(783.99, 1046.50, 0.35, 'sine', 0.22, 0.18);
  }

  playDiscovery() {
    this.init();
    this._playSfxTone(440.00, 440.00, 0.20, 'sine', 0.22, 0);
    this._playSfxTone(554.37, 554.37, 0.24, 'sine', 0.22, 0.12);
    this._playSfxTone(659.25, 880.00, 0.45, 'triangle', 0.24, 0.24);
  }

  playDialogueClick() {
    this.init();
    this._playSfxTone(620, 440, 0.07, 'sine', 0.18, 0);
  }

  playChoiceHover() {
    this.init();
    this._playSfxTone(760, 820, 0.04, 'sine', 0.08, 0);
  }

  playConnection() {
    this.init();
    this._playSfxTone(392.00, 587.33, 0.22, 'triangle', 0.22, 0);
    this._playSfxTone(587.33, 783.99, 0.30, 'sine', 0.24, 0.14);
  }

  playFootstep() {
    if (!this.initialized || !this.ctx || this.muted) return;
    const nowMs = performance.now();
    if (nowMs - this._lastStepTime < 340) return;
    this._lastStepTime = nowMs;
    this._playSfxTone(115, 65, 0.06, 'triangle', 0.09, 0);
  }

  playUIClick() {
    this.init();
    this._playSfxTone(540, 420, 0.06, 'sine', 0.16, 0);
  }

  playUIOpen() {
    this.init();
    this._playSfxTone(380, 560, 0.12, 'sine', 0.16, 0);
  }

  playPhoneNotification() {
    this.init();
    this._playSfxTone(880, 880, 0.12, 'sine', 0.20, 0);
    this._playSfxTone(1174.66, 1174.66, 0.22, 'sine', 0.20, 0.11);
  }
}

const audioManager = new AudioManager();
window.audioManager = audioManager;
