// Audio manager for sound effects and background music (supports custom PC music uploads)

class SoundManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private audioElement: HTMLAudioElement | null = null;
  private customMusicName: string = 'Lights (Chosic Default)';

  constructor() {
    if (typeof window !== 'undefined') {
      const savedMusic = localStorage.getItem('javed_mir_custom_music_url');
      const savedName = localStorage.getItem('javed_mir_custom_music_name');
      const audioSrc = savedMusic || '/public/assets/aistudio/Lights_chosic.com__870f0812.mp3';
      if (savedName) {
        this.customMusicName = savedName;
      }

      this.audioElement = new Audio(audioSrc);
      this.audioElement.loop = true;
      this.audioElement.volume = 0.5;
    }
  }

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
    if (this.audioElement) {
      this.audioElement.play().catch(() => {
        // Autoplay policy prevented or user interaction needed
      });
    }
  }

  public stopBackgroundMusic() {
    if (this.audioElement) {
      this.audioElement.pause();
    }
  }

  public setCustomMusic(url: string, name: string) {
    if (this.audioElement) {
      this.audioElement.pause();
    }
    this.audioElement = new Audio(url);
    this.audioElement.loop = true;
    this.audioElement.volume = 0.5;
    this.customMusicName = name;

    localStorage.setItem('javed_mir_custom_music_url', url);
    localStorage.setItem('javed_mir_custom_music_name', name);

    if (!this.isMuted) {
      this.audioElement.play().catch(() => {});
    }
  }

  public getCustomMusicName(): string {
    return this.customMusicName;
  }
}

export const soundManager = new SoundManager();

