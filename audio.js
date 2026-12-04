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
    this.musicGain.gain.value = 0.5;
    this.musicGain.connect(this.masterGain);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.65;
    this.sfxGain.connect(this.masterGain);

    this.initialized = true;
    console.log('[AudioManager] Initialized, ctx.state =', this.ctx.state);
    this.resume();
  }

  async resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        await this.ctx.resume();
        console.log('[AudioManager] Resumed, ctx.state =', this.ctx.state);
      } catch (e) {
        console.warn('[AudioManager] Resume failed:', e);
      }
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

  _playPianoNote(freq, duration = 1.15) {
    if (!this.initialized || !this.ctx || this.muted) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, now);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.25, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1200, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(env);
    env.connect(this.musicGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);

    this._activeNodes.push(osc1, osc2);
    osc1.onended = () => {
      [osc1, osc2].forEach(n => {
        const idx = this._activeNodes.indexOf(n);
        if (idx !== -1) this._activeNodes.splice(idx, 1);
      });
    };
  }

  async playSoftPianoIntro() {
    if (this.currentMode === 'mystery' && this.ctx && this.ctx.state === 'running' && this._timers.length > 0) return;
    this.init();
    await this.resume();
    this.stopAmbience();
    this.currentMode = 'mystery';
    console.log('[AudioManager] Starting soft piano intro, ctx.state =', this.ctx && this.ctx.state);

    // Warm minor/twilight arpeggio: A3, C4, E4, G4, E4, C4, D4, B3
    const notes = [220.00, 261.63, 329.63, 392.00, 329.63, 261.63, 293.66, 246.94];
    let step = 0;

    const tick = () => {
      if (this.currentMode !== 'mystery') return;
      const freq = notes[step % notes.length];
      if (step === 0) console.log('[AudioManager] Playing first piano note:', freq);
      this._playPianoNote(freq, 1.2);
      step++;
    };

    tick();
    const iv = setInterval(tick, 620);
    this._timers.push(iv);
  }

  async playSoftPianoMorning() {
    if (this.currentMode === 'morning' && this.ctx && this.ctx.state === 'running' && this._timers.length > 0) return;
    this.init();
    await this.resume();
    this.stopAmbience();
    this.currentMode = 'morning';

    // Warm, light morning piano motif: C4, E4, G4, B4, A4, G4, E4, D4
    const notes = [261.63, 329.63, 392.00, 493.88, 440.00, 392.00, 329.63, 293.66];
    let step = 0;

    const tick = () => {
      if (this.currentMode !== 'morning') return;
      this._playPianoNote(notes[step % notes.length], 1.05);
      step++;
    };

    tick();
    const iv = setInterval(tick, 580);
    this._timers.push(iv);
  }

  async playSoftPianoDusk() {
    if (this.currentMode === 'dusk' && this.ctx && this.ctx.state === 'running' && this._timers.length > 0) return;
    this.init();
    await this.resume();
    this.stopAmbience();
    this.currentMode = 'dusk';

    // Gentle crepuscular piano motif: D4, F4, A4, C5, A4, F4, G4, E4
    const notes = [293.66, 349.23, 440.00, 523.25, 440.00, 349.23, 392.00, 329.63];
    let step = 0;

    const tick = () => {
      if (this.currentMode !== 'dusk') return;
      this._playPianoNote(notes[step % notes.length], 1.3);
      step++;
    };

    tick();
    const iv = setInterval(tick, 680);
    this._timers.push(iv);
  }

  async startMysteryAmbience() {
    return this.playSoftPianoIntro();
  }

  async startMorningAmbience() {
    return this.playSoftPianoMorning();
  }

  async startDuskAmbience() {
    return this.playSoftPianoDusk();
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
