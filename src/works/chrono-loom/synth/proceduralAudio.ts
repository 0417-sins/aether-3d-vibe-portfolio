/**
 * 零外部音频依赖的 Web Audio API 空间五声音阶合成器
 * 将鼠标划动流场速度、曲面张力与点击脉冲实时映射为和谐环境音律
 */
export class ProceduralAmbientSynth {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscA: OscillatorNode | null = null;
  private droneOscB: OscillatorNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private enabled = false;
  private lastNoteTime = 0;

  // D 大调空灵五声扩展音阶 (Hz)
  private readonly scale = [293.66, 329.63, 369.99, 440.0, 493.88, 587.33, 659.25, 739.99, 880.0];

  public toggle(): boolean {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);

      // 底层温暖空间持续低音铺底 (Ambient Pad Drone)
      this.droneFilter = this.ctx.createBiquadFilter();
      this.droneFilter.type = 'lowpass';
      this.droneFilter.frequency.value = 340;
      this.droneFilter.Q.value = 2.2;

      const droneGain = this.ctx.createGain();
      droneGain.gain.value = 0.22;

      this.droneOscA = this.ctx.createOscillator();
      this.droneOscA.type = 'sine';
      this.droneOscA.frequency.value = 146.83; // D3

      this.droneOscB = this.ctx.createOscillator();
      this.droneOscB.type = 'triangle';
      this.droneOscB.frequency.value = 220.25; // A3 微失谐营造合唱空间感

      this.droneOscA.connect(this.droneFilter);
      this.droneOscB.connect(this.droneFilter);
      this.droneFilter.connect(droneGain);
      droneGain.connect(this.masterGain);

      this.droneOscA.start();
      this.droneOscB.start();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.enabled = !this.enabled;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.enabled ? 0.34 : 0.0, this.ctx.currentTime, 0.18);
    }
    return this.enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  /** 根据鼠标速度与归一化坐标实时调制空间滤波器与泛音拨弦 */
  public modulateMotion(normX: number, normY: number, speed: number): void {
    if (!this.enabled || !this.ctx || !this.droneFilter || !this.masterGain) return;

    const now = this.ctx.currentTime;
    const cutoff = Math.min(1800, 260 + speed * 2400 + (normY + 1) * 180);
    this.droneFilter.frequency.setTargetAtTime(cutoff, now, 0.08);

    if (speed > 0.065 && now - this.lastNoteTime > 0.16) {
      this.lastNoteTime = now;
      const idx = Math.min(
        this.scale.length - 1,
        Math.max(0, Math.floor(((normX + 1) * 0.5) * this.scale.length))
      );
      this.triggerHarmonicChime(this.scale[idx], Math.min(0.32, 0.1 + speed * 0.45));
    }
  }

  /** 点击触发泛音涟漪和弦 */
  public triggerChordPulse(seedIndex: number): void {
    if (!this.enabled || !this.ctx) return;
    const rootIdx = Math.abs(seedIndex) % 5;
    this.triggerHarmonicChime(this.scale[rootIdx], 0.28);
    window.setTimeout(() => this.triggerHarmonicChime(this.scale[rootIdx + 2], 0.22), 75);
    window.setTimeout(() => this.triggerHarmonicChime(this.scale[rootIdx + 4], 0.18), 150);
  }

  private triggerHarmonicChime(freq: number, peakGain: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const subOsc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(freq * 2.0, now);

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.16;

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peakGain, now + 0.025);
    env.gain.exponentialRampToValueAtTime(0.0008, now + 1.65);

    osc.connect(env);
    subOsc.connect(subGain);
    subGain.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + 1.7);
    subOsc.stop(now + 1.7);
  }

  public dispose(): void {
    try {
      this.droneOscA?.stop();
      this.droneOscB?.stop();
      void this.ctx?.close();
    } catch {
      // ignore cleanup errors
    }
    this.ctx = null;
    this.enabled = false;
  }
}
