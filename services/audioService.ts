class AudioService {
  private audioContext: AudioContext | null = null;
  private dangerSoundInterval: number | null = null;

  private initializeAudioContext(): AudioContext | null {
    if (!this.audioContext && typeof window !== 'undefined') {
      try {
        this.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      } catch (e) {
        console.error("Web Audio API is not supported in this browser");
      }
    }
    return this.audioContext;
  }

  private playSound(freq: number, duration: number, type: OscillatorType = 'triangle', vol: number = 0.3) {
    const ctx = this.initializeAudioContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, ctx.currentTime);
    gainNode.gain.setValueAtTime(vol, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  }

  playWarningSound() {
    this.playSound(880, 0.5, 'triangle', 0.3);
  }

  playDangerSound() {
    const ctx = this.initializeAudioContext();
    if (!ctx || this.dangerSoundInterval) return;

    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    
    let high = true;
    const playBeep = () => {
      const freq = high ? 960 : 760;
      this.playSound(freq, 0.2, 'square', 0.25);
      high = !high;
    };
    
    playBeep(); // Play immediately
    this.dangerSoundInterval = window.setInterval(playBeep, 400);
  }
  
  stopDangerSound() {
    if (this.dangerSoundInterval) {
      clearInterval(this.dangerSoundInterval);
      this.dangerSoundInterval = null;
    }
  }
}

const audioService = new AudioService();
export default audioService;
