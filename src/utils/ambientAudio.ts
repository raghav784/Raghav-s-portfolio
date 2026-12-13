/**
 * Generative Ambient Soundscape Engine (Web Audio API)
 * Produces a warm, minimalist felt-piano & soft-pad progression
 * tailored for a dark-luxury executive portfolio — zero external assets required.
 */

interface ChordStep {
  pad: number[];
  motif: number[];
}

// Serene Dmaj9 -> Bm9 -> Gmaj7 -> A6 progression (frequencies in Hz)
const PROGRESSION: ChordStep[] = [
  {
    pad: [146.83, 220.0, 277.18, 329.63, 369.99],
    motif: [587.33, 659.25, 440.0, 554.37],
  },
  {
    pad: [123.47, 185.0, 220.0, 277.18, 293.66],
    motif: [554.37, 493.88, 440.0, 369.99],
  },
  {
    pad: [98.0, 146.83, 185.0, 246.94, 329.63],
    motif: [493.88, 587.33, 659.25, 440.0],
  },
  {
    pad: [110.0, 164.81, 220.0, 277.18, 369.99],
    motif: [554.37, 659.25, 587.33, 440.0],
  },
];

export class AmbientSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private chordTimer: number | null = null;
  private motifTimer: number | null = null;
  private chordIndex = 0;
  private motifStep = 0;
  private playing = false;
  private volume = 0.42;

  private ensureContext() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AudioCtx();

    // Master dynamics & output stage
    const compressor = this.ctx.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value = 24;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.05;
    compressor.release.value = 0.25;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;

    // Warm dark hall delay/reverb tail
    this.delayNode = this.ctx.createDelay(1.0);
    this.delayNode.delayTime.value = 0.44;

    const feedback = this.ctx.createGain();
    feedback.gain.value = 0.36;

    const delayFilter = this.ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 1100;

    this.delayNode.connect(delayFilter);
    delayFilter.connect(feedback);
    feedback.connect(this.delayNode);
    delayFilter.connect(compressor);

    compressor.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);
  }

  public async start(): Promise<void> {
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.playing) return;
    this.playing = true;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 1.4);

    this.scheduleChord();
    this.chordTimer = window.setInterval(() => {
      this.scheduleChord();
    }, 6800);

    this.motifTimer = window.setInterval(() => {
      this.scheduleMotifNote();
    }, 2250);
  }

  public stop(): void {
    if (!this.playing) return;
    this.playing = false;

    if (this.chordTimer !== null) {
      clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.motifTimer !== null) {
      clearInterval(this.motifTimer);
      this.motifTimer = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.85);
    }
  }

  public setVolume(value: number): void {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.ctx && this.masterGain && this.playing) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.volume, now, 0.12);
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }

  private scheduleChord(): void {
    if (!this.ctx || !this.delayNode || !this.playing) return;

    const chord = PROGRESSION[this.chordIndex % PROGRESSION.length];
    this.chordIndex += 1;

    const now = this.ctx.currentTime;
    const duration = 7.4;

    chord.pad.forEach((freq, idx) => {
      if (!this.ctx || !this.delayNode) return;

      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc1.type = 'sine';
      osc2.type = 'triangle';

      // Subtle chorus detune for warmth
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * 1.0022, now);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420 + idx * 55, now);

      const gain = this.ctx.createGain();
      const targetAmp = 0.045 / Math.sqrt(chord.pad.length);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(targetAmp, now + 2.4);
      gain.gain.setValueAtTime(targetAmp, now + duration - 2.6);
      gain.gain.linearRampToValueAtTime(0.0001, now + duration);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.delayNode);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.1);
      osc2.stop(now + duration + 0.1);
    });
  }

  private scheduleMotifNote(): void {
    if (!this.ctx || !this.delayNode || !this.playing) return;

    // Gentle probabilistic rest for natural phrasing
    if (this.motifStep % 4 === 3) {
      this.motifStep += 1;
      return;
    }

    const chord = PROGRESSION[(this.chordIndex - 1 + PROGRESSION.length) % PROGRESSION.length];
    const freq = chord.motif[this.motifStep % chord.motif.length];
    this.motifStep += 1;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    osc.type = 'sine';
    harmonic.type = 'sine';

    osc.frequency.setValueAtTime(freq, now);
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.value = 0.12;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1250, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.032, now + 0.06);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(env);
    env.connect(this.delayNode);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.75);
    harmonic.stop(now + 2.75);
  }
}
