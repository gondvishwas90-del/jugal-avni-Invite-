/**
 * Lightweight Royal Indian Ambient Soundscape Engine
 * Synthesizes a soothing Raag Yaman-inspired tanpura drone + gentle sitar/bell notes
 * using the browser Web Audio API (no external audio network dependencies),
 * with optional support for a custom audio file URL if provided later.
 */
class RoyalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscillators: OscillatorNode[] = [];
  private chimeIntervalId: number | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private stepIndex = 0;

  // Raag Yaman inspired frequencies (Sa = D4 ~293.66Hz, Pa = A4, Ni = C#5, Ga = F#4, Ma# = G#4)
  private readonly melodyNotes = [
    293.66, // Sa
    369.99, // Ga
    415.30, // Ma# (tivra)
    440.00, // Pa
    554.37, // Ni
    587.33, // Sa'
    440.00, // Pa
    369.99, // Ga
  ];

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  public async start(externalTrackPath?: string | null): Promise<boolean> {
    if (typeof window === "undefined") return false;
    if (this.isPlaying) return true;

    if (externalTrackPath) {
      try {
        if (!this.htmlAudio) {
          this.htmlAudio = new Audio(externalTrackPath);
          this.htmlAudio.preload = "auto";
          this.htmlAudio.loop = true;
          this.htmlAudio.volume = 0.55;
        }
        await this.htmlAudio.play();
        this.isPlaying = true;
        return true;
      } catch {
        // Fall through to synthesized royal soundscape if external track fails
      }
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.14, now + 1.4);
    master.connect(this.ctx.destination);
    this.masterGain = master;

    // Warm tanpura-style harmonic drone (D3 + A3 + D4)
    const droneFreqs = [146.83, 220.0, 293.66];
    this.droneOscillators = droneFreqs.map((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      const filter = this.ctx!.createBiquadFilter();

      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now);
      // Gentle micro-detune for lush tanpura shimmer
      osc.detune.setValueAtTime(idx === 2 ? 3 : 0, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(750, now);

      gain.gain.setValueAtTime(idx === 0 ? 0.22 : 0.12, now);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(master);
      osc.start(now);
      return osc;
    });

    // Play an immediate gentle opening chime, then loop serene phrases
    this.triggerSitarPluck();
    this.chimeIntervalId = window.setInterval(() => {
      this.triggerSitarPluck();
    }, 2200);

    this.isPlaying = true;
    return true;
  }

  private triggerSitarPluck(): void {
    if (!this.ctx || !this.masterGain || this.ctx.state !== "running") return;

    const now = this.ctx.currentTime;
    const freq = this.melodyNotes[this.stepIndex % this.melodyNotes.length];
    this.stepIndex += 1;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const pluckGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 1.9);

    pluckGain.gain.setValueAtTime(0.0001, now);
    pluckGain.gain.linearRampToValueAtTime(0.16, now + 0.05);
    pluckGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);

    osc.connect(filter);
    harmonic.connect(filter);
    filter.connect(pluckGain);
    pluckGain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 2.05);
    harmonic.stop(now + 2.05);
  }

  public stop(): void {
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }

    if (this.chimeIntervalId !== null) {
      window.clearInterval(this.chimeIntervalId);
      this.chimeIntervalId = null;
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      } catch {
        // Ignore envelope errors on teardown
      }
    }

    const oscs = this.droneOscillators;
    this.droneOscillators = [];
    window.setTimeout(() => {
      oscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Ignore already stopped oscillators
        }
      });
    }, 480);

    this.isPlaying = false;
  }
}

export const royalAudio = new RoyalAudioEngine();
