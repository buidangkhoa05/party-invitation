// Procedural Web Audio API sound effects for the Tet celebration.
// Sound effects only; background music comes from the YouTube player.

class TetSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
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

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(next ? 0.34 : 0, now, 0.08);
    }
    if (next) this.ensureContext();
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

  /** A short filtered noise burst, used for hoof beats. */
  private thud(delaySec: number, freq: number, peak: number, durationSec: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.enabled) return;
    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, start);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.45, start + durationSec);
    env.gain.setValueAtTime(0.0001, start);
    env.gain.linearRampToValueAtTime(peak, start + 0.008);
    env.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(start);
    osc.stop(start + durationSec + 0.05);
  }

  /** Hoof beats that fade as the horse runs away. */
  public playHooves(): void {
    [0, 0.09, 0.2, 0.42, 0.51, 0.62, 0.84, 0.93, 1.04, 1.26, 1.35, 1.46].forEach((t, i) => {
      this.thud(t, i % 3 === 0 ? 190 : 150, 0.5 * (1 - i / 14), 0.09);
    });
  }

  /** New-year drum. */
  public playDrum(): void {
    this.thud(0, 110, 0.9, 0.7);
    this.thud(0.42, 110, 0.7, 0.6);
    this.thud(0.68, 130, 0.9, 0.9);
  }

  /** A falling, wavering whinny. */
  public playNeigh(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || !this.enabled) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const wobble = ctx.createOscillator();
    const depth = ctx.createGain();
    const env = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(330, now + 0.9);
    wobble.frequency.value = 17;
    depth.gain.value = 70;
    wobble.connect(depth);
    depth.connect(osc.frequency);
    filter.type = 'bandpass';
    filter.frequency.value = 1100;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.14, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);
    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    wobble.start(now);
    osc.stop(now + 1);
    wobble.stop(now + 1);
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
