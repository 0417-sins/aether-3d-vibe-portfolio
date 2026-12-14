import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  iridescentFluidFragmentShader,
  iridescentFluidVertexShader,
} from './shaders/iridescentFluid';
import { ProceduralAmbientSynth } from './synth/proceduralAudio';

export type LoomThemeKey = 'aurora' | 'mercury' | 'obsidian' | 'biolum';
export type LoomStageKey = 'V1' | 'V2' | 'V3';

interface ChronoLoomViewProps {
  fullscreen?: boolean;
  initialStage?: LoomStageKey;
  hideHudForCapture?: boolean;
}

interface ThemePalette {
  label: string;
  bgHex: number;
  colorA: string;
  colorB: string;
  colorC: string;
  ringHex: number;
}

const LOOM_THEMES: Record<LoomThemeKey, ThemePalette> = {
  aurora: {
    label: '极光丝绸 (Aurora Silk)',
    bgHex: 0x050814,
    colorA: '#0b1838',
    colorB: '#14b8a6',
    colorC: '#e0f2fe',
    ringHex: 0x4fffb0,
  },
  mercury: {
    label: '液态水银 (Liquid Mercury)',
    bgHex: 0x070a12,
    colorA: '#1e293b',
    colorB: '#cbd5e1',
    colorC: '#fde68a',
    ringHex: 0xf4d688,
  },
  obsidian: {
    label: '黑曜石熔金 (Obsidian Gold)',
    bgHex: 0x0b0612,
    colorA: '#1a0f26',
    colorB: '#f59e0b',
    colorC: '#fecdd3',
    ringHex: 0xf59e0b,
  },
  biolum: {
    label: '深海生物光 (Abyssal Biolum)',
    bgHex: 0x040b18,
    colorA: '#111c44',
    colorB: '#6366f1',
    colorC: '#5eead4',
    ringHex: 0x818cf8,
  },
};

export const ChronoLoomView: React.FC<ChronoLoomViewProps> = ({
  fullscreen = false,
  initialStage = 'V3',
  hideHudForCapture = false,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const synthRef = useRef<ProceduralAmbientSynth | null>(null);

  const [stageMode, setStageMode] = useState<LoomStageKey>(initialStage);
  const [themeKey, setThemeKey] = useState<LoomThemeKey>('aurora');
  const [complexity, setComplexity] = useState<number>(0.76);
  const [tension, setTension] = useState<number>(0.28);
  const [iridescence, setIridescence] = useState<number>(1.05);
  const [audioOn, setAudioOn] = useState<boolean>(false);
  const [posterToast, setPosterToast] = useState<string>('');

  const liveRef = useRef({
    stageMode,
    themeKey,
    complexity,
    tension,
    iridescence,
  });

  useEffect(() => {
    liveRef.current = {
      stageMode,
      themeKey,
      complexity,
      tension,
      iridescence,
    };
  }, [stageMode, themeKey, complexity, tension, iridescence]);

  const handleToggleAudio = () => {
    if (!synthRef.current) {
      synthRef.current = new ProceduralAmbientSynth();
    }
    const active = synthRef.current.toggle();
    setAudioOn(active);
  };

  const handleExportPoster = () => {
    const glCanvas = canvasRef.current;
    if (!glCanvas) return;

    const out = document.createElement('canvas');
    out.width = 1600;
    out.height = 1000;
    const ctx = out.getContext('2d');
    if (!ctx) return;

    // 深色艺术馆装裱画框背景
    ctx.fillStyle = '#05070f';
    ctx.fillRect(0, 0, out.width, out.height);

    // 绘制实时 WebGL 流体艺术画幅
    const frameX = 72;
    const frameY = 64;
    const frameW = 1456;
    const frameH = 776;
    ctx.drawImage(glCanvas, frameX, frameY, frameW, frameH);

    ctx.strokeStyle = 'rgba(216, 178, 88, 0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(frameX, frameY, frameW, frameH);

    // 底部数字艺术展览签章元数据
    ctx.fillStyle = '#f4f6fb';
    ctx.font = '600 30px Georgia, serif';
    ctx.fillText('CHRONO LOOM — GENERATIVE THIN-FILM SHADER SCULPTURE', frameX, 898);

    ctx.fillStyle = '#4fffb0';
    ctx.font = '500 17px Consolas, monospace';
    const metaText = `THEME: ${LOOM_THEMES[themeKey].label}  |  COMPLEXITY: ${complexity.toFixed(2)}  |  TENSION: ${tension.toFixed(2)}  |  IRIDESCENCE: ${iridescence.toFixed(2)}`;
    ctx.fillText(metaText, frameX, 936);

    ctx.fillStyle = '#8e9bb8';
    ctx.textAlign = 'right';
    ctx.fillText('AETHER.LAB · VIBE CODING CREATIVE WEB EDITION', frameX + frameW, 936);

    const link = document.createElement('a');
    link.download = `chrono-loom-edition-${themeKey}.png`;
    link.href = out.toDataURL('image/png');
    link.click();

    setPosterToast('已生成并下载 1600×1000 数字艺术展览签章海报 PNG');
    window.setTimeout(() => setPosterToast(''), 3200);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    const initTheme = LOOM_THEMES[liveRef.current.themeKey];
    scene.background = new THREE.Color(initTheme.bgHex);

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    canvasRef.current = renderer.domElement;

    // 核心生成式流体雕塑网格（高细分二十面体）
    const uniforms = {
      uTime: { value: 0 },
      uComplexity: { value: liveRef.current.complexity },
      uTension: { value: liveRef.current.tension },
      uIridescence: { value: liveRef.current.iridescence },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uPulse: { value: 0 },
      uColorA: { value: new THREE.Color(initTheme.colorA) },
      uColorB: { value: new THREE.Color(initTheme.colorB) },
      uColorC: { value: new THREE.Color(initTheme.colorC) },
      uStageMode: {
        value: liveRef.current.stageMode === 'V1' ? 1 : liveRef.current.stageMode === 'V2' ? 2 : 3,
      },
    };

    const fluidGeo = new THREE.IcosahedronGeometry(1.75, 64);
    const fluidMat = new THREE.ShaderMaterial({
      vertexShader: iridescentFluidVertexShader,
      fragmentShader: iridescentFluidFragmentShader,
      uniforms,
    });
    const fluidSculpture = new THREE.Mesh(fluidGeo, fluidMat);
    scene.add(fluidSculpture);

    // 外围精细音律共振环（仅在 V3 完整艺术态呈现）
    const haloGroup = new THREE.Group();
    const ringMat = new THREE.MeshBasicMaterial({
      color: initTheme.ringHex,
      transparent: true,
      opacity: 0.24,
      wireframe: true,
    });
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.012, 8, 128), ringMat);
    ring1.rotation.x = Math.PI * 0.36;
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.008, 8, 128), ringMat);
    ring2.rotation.y = Math.PI * 0.28;
    ring2.rotation.x = -Math.PI * 0.22;
    haloGroup.add(ring1, ring2);
    scene.add(haloGroup);

    // 空间谐波星尘微粒
    const DUST_COUNT = 650;
    const dustPos = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      const r = 2.6 + Math.random() * 4.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      dustPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      dustPos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      dustPos[i * 3 + 2] = r * Math.cos(phi);
    }
    const dustStickerCanvas = document.createElement('canvas');
    dustStickerCanvas.width = 32;
    dustStickerCanvas.height = 32;
    const dg = dustStickerCanvas.getContext('2d');
    if (dg) {
      const grd = dg.createRadialGradient(16, 16, 1, 16, 16, 15);
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(1, 'rgba(165,243,252,0)');
      dg.fillStyle = grd;
      dg.fillRect(0, 0, 32, 32);
    }
    const dustSprite = new THREE.CanvasTexture(dustStickerCanvas);

    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0xa5f3fc,
      map: dustSprite,
      size: 0.075,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // 指针流场追踪与和弦触发
    const targetPointer = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    let lastPointer = new THREE.Vector2(0, 0);
    let pulseEnergy = 0;
    let clickSeed = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      targetPointer.set(nx, ny);

      const speed = targetPointer.distanceTo(lastPointer);
      lastPointer.copy(targetPointer);
      synthRef.current?.modulateMotion(nx, ny, speed);
    };

    const onPointerDown = () => {
      pulseEnergy = 1.0;
      clickSeed += 1;
      synthRef.current?.triggerChordPulse(clickSeed);
    };

    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerdown', onPointerDown);

    let appliedTheme = '';
    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const st = liveRef.current;

      if (st.themeKey !== appliedTheme) {
        appliedTheme = st.themeKey;
        const pal = LOOM_THEMES[st.themeKey];
        scene.background = new THREE.Color(pal.bgHex);
        uniforms.uColorA.value.set(pal.colorA);
        uniforms.uColorB.value.set(pal.colorB);
        uniforms.uColorC.value.set(pal.colorC);
        ringMat.color.setHex(pal.ringHex);
      }

      smoothPointer.lerp(targetPointer, dt * 5.5);
      pulseEnergy = THREE.MathUtils.lerp(pulseEnergy, 0, dt * 2.8);

      uniforms.uTime.value = elapsed;
      uniforms.uComplexity.value = st.complexity;
      uniforms.uTension.value = st.tension;
      uniforms.uIridescence.value = st.iridescence;
      uniforms.uPointer.value.copy(smoothPointer);
      uniforms.uPulse.value = pulseEnergy;
      uniforms.uStageMode.value = st.stageMode === 'V1' ? 1 : st.stageMode === 'V2' ? 2 : 3;

      const isV3 = st.stageMode === 'V3';
      haloGroup.visible = isV3;
      dustPoints.visible = st.stageMode !== 'V1';

      fluidSculpture.rotation.y = elapsed * 0.16 + smoothPointer.x * 0.35;
      fluidSculpture.rotation.x = Math.sin(elapsed * 0.22) * 0.18 - smoothPointer.y * 0.25;

      ring1.rotation.z = elapsed * 0.14;
      ring2.rotation.x = -Math.PI * 0.22 + Math.sin(elapsed * 0.3) * 0.15;
      ring2.rotation.z = -elapsed * 0.19;
      haloGroup.scale.setScalar(1.0 + pulseEnergy * 0.06);

      dustPoints.rotation.y = -elapsed * 0.05;

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      synthRef.current?.dispose();
      synthRef.current = null;
      fluidGeo.dispose();
      fluidMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="work-stage-wrapper">
      <div
        ref={mountRef}
        className={`canvas-viewport ${fullscreen ? 'fullscreen-mode' : ''}`}
      />

      {!hideHudForCapture && (
        <>
          <div className="hud-overlay-left">
            <div className="hud-card">
              <div className="hud-title">
                <span>SHADER ITERATION 演进态</span>
                <span style={{ color: 'var(--accent-cyan)' }}>{stageMode}</span>
              </div>
              <div className="hud-btn-row">
                {(['V1', 'V2', 'V3'] as LoomStageKey[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`hud-btn ${stageMode === st ? 'gold-active' : ''}`}
                    onClick={() => setStageMode(st)}
                  >
                    {st === 'V1' ? 'V1 单色噪波' : st === 'V2' ? 'V2 法线重构' : 'V3 薄膜干涉虹彩'}
                  </button>
                ))}
              </div>
            </div>

            <div className="hud-card">
              <div className="hud-title">
                <span>空间五声音律合成 · WEB AUDIO</span>
                <span style={{ color: audioOn ? 'var(--accent-cyan)' : 'var(--text-muted)' }}>
                  {audioOn ? 'LIVE' : 'MUTED'}
                </span>
              </div>
              <p style={{ fontSize: '0.73rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                开启音律后，在流体表面划动鼠标实时编织 D 大调五声泛音，点击雕塑触发涟漪和弦：
              </p>
              <div className="hud-btn-row">
                <button
                  type="button"
                  className={`hud-btn ${audioOn ? 'active' : 'gold-active'}`}
                  onClick={handleToggleAudio}
                >
                  {audioOn ? '🔊 空间音律运行中（点击静音）' : '🔈 开启空间五声音律互动'}
                </button>
              </div>
            </div>
          </div>

          <div className="hud-overlay-right">
            <div className="hud-card">
              <div className="hud-title">
                <span>光谱母题与流场调制</span>
                <span>GLSL LAB</span>
              </div>
              <div className="hud-btn-grid">
                {(Object.keys(LOOM_THEMES) as LoomThemeKey[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    className={`hud-btn ${themeKey === k ? 'active' : ''}`}
                    onClick={() => {
                      setStageMode('V3');
                      setThemeKey(k);
                    }}
                  >
                    {k === 'aurora'
                      ? '极光丝绸'
                      : k === 'mercury'
                        ? '液态水银'
                        : k === 'obsidian'
                          ? '黑曜石熔金'
                          : '深海生物光'}
                  </button>
                ))}
              </div>

              <div className="hud-slider-row">
                <div className="hud-slider-label">
                  <span>流场拓扑频率 (Complexity)</span>
                  <span>{complexity.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.4}
                  max={2.2}
                  step={0.05}
                  value={complexity}
                  onChange={(e) => setComplexity(parseFloat(e.target.value))}
                  className="hud-slider"
                />
              </div>

              <div className="hud-slider-row">
                <div className="hud-slider-label">
                  <span>曲面位移张力 (Tension)</span>
                  <span>{tension.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.14}
                  max={0.78}
                  step={0.02}
                  value={tension}
                  onChange={(e) => setTension(parseFloat(e.target.value))}
                  className="hud-slider"
                />
              </div>

              <div className="hud-slider-row">
                <div className="hud-slider-label">
                  <span>薄膜干涉虹彩 (Iridescence)</span>
                  <span>{iridescence.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.0}
                  max={1.3}
                  step={0.05}
                  value={iridescence}
                  onChange={(e) => {
                    setStageMode('V3');
                    setIridescence(parseFloat(e.target.value));
                  }}
                  className="hud-slider"
                />
              </div>
            </div>
          </div>

          <div className="hud-overlay-bottom">
            <div className="hud-card" style={{ padding: '0.5rem 0.85rem' }}>
              <button
                type="button"
                className="hud-btn gold-active"
                onClick={handleExportPoster}
              >
                ✦ 生成数字艺术展览签章海报 (PNG)
              </button>
              {posterToast && (
                <span
                  style={{
                    marginLeft: '0.7rem',
                    fontSize: '0.73rem',
                    color: 'var(--accent-cyan)',
                  }}
                >
                  {posterToast}
                </span>
              )}
            </div>

            <div
              className="hud-card"
              style={{
                padding: '0.5rem 0.85rem',
                fontSize: '0.73rem',
                color: 'var(--text-secondary)',
              }}
            >
              划动指针牵引三维流场 · 点击激发泛音脉冲
            </div>
          </div>
        </>
      )}
    </div>
  );
};
