/**
 * A Vida Lá Fora — Audio Manager
 * Sistema de áudio procedural (sem dependências externas)
 * Gera sons via Web Audio API
 */

class AudioManager {
    constructor() {
        this.ctx = null;
        this.masterGain = null;
        this.musicGain = null;
        this.sfxGain = null;
        this.enabled = true;
        this.currentAmbience = null;
        this.ambienceNodes = [];
    }

    init() {
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.value = 0.5;
            this.masterGain.connect(this.ctx.destination);

            this.musicGain = this.ctx.createGain();
            this.musicGain.gain.value = 0.3;
            this.musicGain.connect(this.masterGain);

            this.sfxGain = this.ctx.createGain();
            this.sfxGain.gain.value = 0.7;
            this.sfxGain.connect(this.masterGain);

            console.log('[Audio] Initialized successfully');
        } catch(e) {
            console.warn('[Audio] Web Audio API not available:', e);
            this.enabled = false;
        }
    }

    resume() {
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    // Gera um tom simples
    playTone(frequency, duration, type = 'sine', volume = 0.1) {
        if (!this.enabled || !this.ctx) return;
        
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        
        osc.connect(gain);
        gain.connect(this.sfxGain);
        
        osc.type = type;
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(volume, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
        
        osc.start(this.ctx.currentTime);
        osc.stop(this.ctx.currentTime + duration);
    }

    // Som de coletar pista
    playClueCollect() {
        if (!this.enabled) return;
        this.playTone(523, 0.1, 'sine', 0.15);
        setTimeout(() => this.playTone(659, 0.1, 'sine', 0.15), 100);
        setTimeout(() => this.playTone(784, 0.2, 'sine', 0.15), 200);
    }

    // Som de descoberta
    playDiscovery() {
        if (!this.enabled) return;
        const notes = [261, 329, 392, 523];
        notes.forEach((note, i) => {
            setTimeout(() => this.playTone(note, 0.3, 'sine', 0.12), i * 150);
        });
    }

    // Som de diálogo (typewriter click)
    playDialogueClick() {
        if (!this.enabled) return;
        this.playTone(800 + Math.random() * 200, 0.05, 'square', 0.03);
    }

    // Som de escolha de diálogo
    playChoiceHover() {
        if (!this.enabled) return;
        this.playTone(440, 0.08, 'sine', 0.08);
    }

    // Som de conexão de pistas
    playConnection() {
        if (!this.enabled) return;
        const notes = [392, 494, 587];
        notes.forEach((note, i) => {
            setTimeout(() => this.playTone(note, 0.2, 'sine', 0.1), i * 100);
        });
    }

    // Som de passos
    playFootstep() {
        if (!this.enabled) return;
        const noise = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();
        
        filter.type = 'bandpass';
        filter.frequency.value = 200 + Math.random() * 100;
        filter.Q.value = 0.5;
        
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        
        noise.type = 'sawtooth';
        noise.frequency.value = 50 + Math.random() * 20;
        gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.1);
        
        noise.start();
        noise.stop(this.ctx.currentTime + 0.1);
    }

    // Música ambiente procedural - manhã
    startMorningAmbience() {
        if (!this.enabled) return;
        this.stopAmbience();
        
        // Birds chirping simulation
        const createBird = () => {
            if (!this.enabled) return;
            const freq = 800 + Math.random() * 400;
            this.playTone(freq, 0.1, 'sine', 0.04);
            setTimeout(() => this.playTone(freq * 1.2, 0.1, 'sine', 0.03), 100);
            
            const nextIn = 1000 + Math.random() * 3000;
            const timeout = setTimeout(createBird, nextIn);
            this.ambienceNodes.push({ stop: () => clearTimeout(timeout) });
        };
        
        createBird();
    }

    // Música ambiente - noite
    startNightAmbience() {
        if (!this.enabled) return;
        this.stopAmbience();
        
        // Deep ambient drone
        if (this.ctx) {
            const osc1 = this.ctx.createOscillator();
            const osc2 = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            
            osc1.connect(gain);
            osc2.connect(gain);
            gain.connect(this.musicGain);
            
            osc1.type = 'sine';
            osc1.frequency.value = 60;
            osc2.type = 'sine';
            osc2.frequency.value = 63; // Slight detune for warmth
            
            gain.gain.value = 0.05;
            
            osc1.start();
            osc2.start();
            
            this.ambienceNodes.push({ stop: () => { osc1.stop(); osc2.stop(); } });
        }
    }

    stopAmbience() {
        this.ambienceNodes.forEach(node => {
            try { node.stop(); } catch(e) {}
        });
        this.ambienceNodes = [];
    }

    // Som de UI
    playUIClick() {
        if (!this.enabled) return;
        this.playTone(600, 0.05, 'sine', 0.1);
    }

    playUIOpen() {
        if (!this.enabled) return;
        this.playTone(400, 0.1, 'sine', 0.08);
        setTimeout(() => this.playTone(500, 0.1, 'sine', 0.08), 80);
    }

    // Som de notificação do celular
    playPhoneNotification() {
        if (!this.enabled) return;
        this.playTone(880, 0.1, 'sine', 0.1);
        setTimeout(() => this.playTone(1108, 0.1, 'sine', 0.1), 120);
    }

    setMasterVolume(val) {
        if (this.masterGain) {
            this.masterGain.gain.value = Math.max(0, Math.min(1, val));
        }
    }

    setMusicVolume(val) {
        if (this.musicGain) {
            this.musicGain.gain.value = Math.max(0, Math.min(1, val));
        }
    }

    setSFXVolume(val) {
        if (this.sfxGain) {
            this.sfxGain.gain.value = Math.max(0, Math.min(1, val));
        }
    }
}

// Export para uso no jogo
if (typeof module !== 'undefined') {
    module.exports = AudioManager;
}
