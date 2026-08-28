export class AudioEngine {
  ctx: AudioContext | null = null;
  masterGain: GainNode | null = null;
  padOsc: OscillatorNode | null = null;
  bassOsc: OscillatorNode | null = null;
  filter: BiquadFilterNode | null = null;
  active: boolean = false;
  currentFloor: number = 0;
  seqInterval: number | null = null;
  noteIndex: number = 0;

  init() {
    if (this.active) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    this.ctx = new AudioContextClass();
    
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;
    this.masterGain.connect(this.ctx.destination);

    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 400;
    this.filter.connect(this.masterGain);

    this.padOsc = this.ctx.createOscillator();
    this.padOsc.type = 'sine';
    this.padOsc.frequency.value = 110;
    this.padOsc.connect(this.filter);
    this.padOsc.start();

    this.bassOsc = this.ctx.createOscillator();
    this.bassOsc.type = 'triangle';
    this.bassOsc.frequency.value = 55;
    this.bassOsc.connect(this.filter);
    this.bassOsc.start();

    this.active = true;
    this.setFloor(1);
    this.startSequencer();
  }

  playMusicBoxNote(freq: number, time: number, vol: number) {
    if (!this.ctx || !this.masterGain) return;
    
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    
    const attack = 0.05;
    const decay = 1.5;
    
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(vol, time + attack);
    gain.gain.exponentialRampToValueAtTime(0.001, time + attack + decay);
    
    osc.connect(gain);
    gain.connect(this.masterGain);
    
    osc.start(time);
    osc.stop(time + attack + decay);
  }

  startSequencer() {
    if (!this.ctx) return;
    
    const baseMelody = [
      329.63, 392.00, 523.25, 392.00,
      329.63, 392.00, 523.25, 392.00,
      293.66, 392.00, 587.33, 392.00,
      293.66, 392.00, 587.33, 392.00
    ];

    this.seqInterval = window.setInterval(() => {
      if (!this.ctx || this.currentFloor === 0) return;
      
      const now = this.ctx.currentTime;
      let freq = baseMelody[this.noteIndex % baseMelody.length];
      
      if (this.currentFloor === 9) {
        this.playMusicBoxNote(freq, now, 0.4);
      } else {
        const floorMultiplier = 1 + (this.currentFloor * 0.02);
        this.playMusicBoxNote(freq * floorMultiplier, now, 0.15 + (this.currentFloor * 0.01));
      }
      
      this.noteIndex++;
    }, 450);
  }

  setFloor(floor: number) {
    if (!this.active || !this.ctx || !this.masterGain || !this.padOsc || !this.bassOsc || !this.filter) return;
    this.currentFloor = floor;
    
    const now = this.ctx.currentTime;
    
    if (floor === 0) {
      this.masterGain.gain.setTargetAtTime(0, now, 0.5);
      return;
    }

    const baseFrequencies = {
      1: { pad: 110, bass: 55, cutoff: 400, vol: 0.15 },
      2: { pad: 130.81, bass: 65.41, cutoff: 500, vol: 0.2 },
      3: { pad: 146.83, bass: 73.42, cutoff: 600, vol: 0.25 },
      4: { pad: 164.81, bass: 82.41, cutoff: 750, vol: 0.3 },
      5: { pad: 174.61, bass: 87.31, cutoff: 900, vol: 0.35 },
      6: { pad: 196.00, bass: 98.00, cutoff: 1100, vol: 0.25 },
      7: { pad: 220.00, bass: 110.00, cutoff: 1400, vol: 0.4 },
      8: { pad: 110.00, bass: 55.00, cutoff: 2000, vol: 0.2 },
      9: { pad: 261.63, bass: 130.81, cutoff: 3000, vol: 0.25 }
    };

    const target = baseFrequencies[floor as keyof typeof baseFrequencies] || baseFrequencies[1];

    this.masterGain.gain.setTargetAtTime(target.vol, now, 2.5);
    this.padOsc.frequency.setTargetAtTime(target.pad, now, 2.5);
    this.bassOsc.frequency.setTargetAtTime(target.bass, now, 2.5);
    this.filter.frequency.setTargetAtTime(target.cutoff, now, 2.5);
  }

  playInteraction(intensity: number = 0.5) {
    if (!this.active || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.value = 523.25 + (Math.random() * 200 * intensity);
    
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.15 * intensity, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 2);
    
    osc.connect(gain);
    gain.connect(this.masterGain);
    
    osc.start(now);
    osc.stop(now + 2);
  }

  playTransition() {
    if (!this.active || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 3);
    
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, now);
    filter.frequency.exponentialRampToValueAtTime(80, now + 3);

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.2, now + 0.8);
    gain.gain.linearRampToValueAtTime(0, now + 3.5);
    
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    
    osc.start(now);
    osc.stop(now + 3.5);
  }

  playShatter() {
    this.playEffect('shatter');
  }

  playEffect(type: string) {
    if (!this.active || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    
    if (type === 'shatter' || type === 'stars' || type === 'petals') {
      const bufferSize = this.ctx.sampleRate * (type === 'shatter' ? 2 : 3);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = buffer;
      const noiseFilter = this.ctx.createBiquadFilter();
      noiseFilter.type = type === 'shatter' ? 'highpass' : 'bandpass';
      noiseFilter.frequency.value = type === 'shatter' ? 5000 : 2000;
      
      const noiseGain = this.ctx.createGain();
      noiseGain.gain.setValueAtTime(0, now);
      if (type === 'shatter') {
        noiseGain.gain.setValueAtTime(1, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 1.5);
      } else {
        noiseGain.gain.linearRampToValueAtTime(0.3, now + 0.5);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 2.5);
        noiseFilter.frequency.linearRampToValueAtTime(500, now + 2.5);
      }
      
      noiseSource.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.masterGain);
      noiseSource.start(now);
      noiseSource.stop(now + 3);
      return;
    }

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    if (type === 'burst' || type === 'bloom') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 1.5);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.3, now + 0.5);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 1.5);
    } else if (type === 'ripple' || type === 'fog') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(330, now);
      osc.frequency.linearRampToValueAtTime(220, now + 2);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.2, now + 1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 2);
    } else if (type === 'shockwave') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 1);
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2000, now);
      filter.frequency.exponentialRampToValueAtTime(100, now + 1);
      osc.connect(filter);
      filter.connect(gain);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.4, now + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 1);
      osc.start(now);
      osc.stop(now + 1);
      return;
    } else if (type === 'grand') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 2);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.4, now + 1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 3);
    }
    
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 3);
  }

  destroy() {
    if (this.seqInterval) window.clearInterval(this.seqInterval);
    if (this.ctx) {
      this.ctx.close();
    }
  }
}

export const audio = new AudioEngine();
