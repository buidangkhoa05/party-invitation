// Procedural Web Audio API soundscape inspired by Vietnamese pentatonic dan tranh & Tet celebrations.
// Requires zero external audio assets.

const PENTATONIC_HZ = [
  261.63, // C4
  293.66, // D4
  329.63, // E4
  392.0,  // G4
  440.0,  // A4
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
];

const MELODY_INDICES = [0, 2, 3, 4, 5, 4, 3, 2, 3, 5, 6, 7, 5, 4, 3, 2, 1, 2, 3, 4, 3, 2, 0, 2];

class TetSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private melodyTimer: number | null = null;
  private melodyStep = 0;
  private enabled = true;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return null;
      this.ctx = new AudioCtor();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.34 : 0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(next ? 0.34 : 0, now, 0.08);
    }
    if (next) {
      this.ensureContext();
      this.startAmbientMelody();
    } else {
      this.stopAmbientMelody();
    }
  }

  public startAmbientMelody(): void {
    if (!this.enabled || this.melodyTimer !== null || typeof window === 'undefined') return;
    const playStep = () => {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain || ctx.state !== 'running') return;
      const idx = MELODY_INDICES[this.melodyStep % MELODY_INDICES.length];
      this.melodyStep += 1;
      const freq = PENTATONIC_HZ[idx];
      this.pluckString(freq, 0.09, 1.5);
      // Gentle bass drone every 4 beats
      if (this.melodyStep % 4 === 1) {
        this.pluckString(freq * 0.5, 0.045, 2.2);
      }
    };

    playStep();
    this.melodyTimer = window.setInterval(playStep, 760);
  }

  public stopAmbientMelody(): void {
    if (this.melodyTimer !== null) {
      window.clearInterval(this.melodyTimer);
      this.melodyTimer = null;
    }
  }

  private pluckString(freq: number, peakGain: number, durationSec: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.enabled) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(freq * 5, 3600), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(freq * 1.4, 320), now + durationSec);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    overtone.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + durationSec + 0.05);
    overtone.stop(now + durationSec + 0.05);
  }

  public playCoverOpen(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    // Silky ascending pentatonic arpeggio as the doors part
    const run = [392.0, 440.0, 523.25, 659.25, 783.99, 1046.5];
    run.forEach((freq, i) => {
      window.setTimeout(() => {
        this.pluckString(freq, 0.14, 1.8);
      }, i * 85);
    });
    this.startAmbientMelody();
  }

  public playCelebrationFanfare(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const chord = [261.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
    chord.forEach((freq, i) => {
      window.setTimeout(() => {
        this.pluckString(freq, 0.16, 2.2);
      }, i * 65);
    });
    window.setTimeout(() => this.playFireworkPop(), 220);
    window.setTimeout(() => this.playFireworkPop(), 620);
    window.setTimeout(() => this.playFireworkPop(), 1080);
  }

  public playBellChime(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const env = ctx.createGain();
    osc1.type = 'sine';
    osc2.type = 'sine';
    osc1.frequency.setValueAtTime(1174.66, now); // D6
    osc2.frequency.setValueAtTime(2349.32, now); // D7 sparkle harmonic
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.18, now + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

    osc1.connect(env);
    osc2.connect(env);
    env.connect(this.masterGain);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 1.2);
    osc2.stop(now + 1.2);
  }

  public playFireworkPop(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const bufferSize = Math.floor(ctx.sampleRate * 0.25);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2.2);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1200 + Math.random() * 900, now);
    filter.Q.value = 1.4;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.24, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.24);

    noise.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    noise.start(now);
  }
}

export const soundEngine = new TetSoundEngine();
