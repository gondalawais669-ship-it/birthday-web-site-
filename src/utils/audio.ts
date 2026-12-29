// Web Audio API synthesizer for celebratory chimes and birthday melodies

class SoundManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private bgmInterval: number | null = null;

  private initContext() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public playChime(freq: number = 523.25, type: OscillatorType = 'sine', duration: number = 0.6) {
    if (this.isMuted) return;
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch {
      // Ignore audio policy errors if user hasn't interacted yet
    }
  }

  public playBirthdayTada() {
    if (this.isMuted) return;
    const notes = [261.63, 293.66, 329.63, 392.00, 523.25]; // C4, D4, E4, G4, C5
    notes.forEach((note, index) => {
      setTimeout(() => {
        this.playChime(note, 'triangle', 0.5);
      }, index * 180);
    });
  }

  public playMagicSparkle() {
    if (this.isMuted) return;
    const notes = [659.25, 783.99, 880.00, 1046.50, 1318.51];
    notes.forEach((note, index) => {
      setTimeout(() => {
        this.playChime(note, 'sine', 0.25);
      }, index * 80);
    });
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.isMuted) {
      this.stopBackgroundMusic();
    } else {
      this.startBackgroundMusic();
    }
    return this.isMuted;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public startBackgroundMusic() {
    if (this.isMuted) return;
    this.initContext();
    if (this.bgmInterval) return;

    // Gentle ambient celebratory chord progression loop
    const chords = [
      [261.63, 329.63, 392.00], // C major
      [220.00, 261.63, 329.63], // A minor
      [174.61, 220.00, 261.63], // F major
      [196.00, 246.94, 293.66], // G major
    ];

    let chordIdx = 0;
    this.bgmInterval = window.setInterval(() => {
      if (this.isMuted || !this.ctx) return;
      const chord = chords[chordIdx];
      chord.forEach((freq, i) => {
        try {
          const osc = this.ctx!.createOscillator();
          const gain = this.ctx!.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq * 0.5, this.ctx!.currentTime);

          gain.gain.setValueAtTime(0.03, this.ctx!.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx!.currentTime + 2.5);

          osc.connect(gain);
          gain.connect(this.ctx!.destination);

          osc.start(this.ctx!.currentTime + i * 0.1);
          osc.stop(this.ctx!.currentTime + 2.5);
        } catch {
          // ignore
        }
      });
      chordIdx = (chordIdx + 1) % chords.length;
    }, 3000);
  }

  public stopBackgroundMusic() {
    if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }
}

export const soundManager = new SoundManager();
