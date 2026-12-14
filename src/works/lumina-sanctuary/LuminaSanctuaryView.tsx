import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import {
  waterCausticsFragmentShader,
  waterCausticsVertexShader,
} from './shaders/waterCaustics';

export type RenderInspectMode = 'pbr' | 'clay' | 'wireframe' | 'raw';
export type LightingPresetKey = 'astral' | 'dawn' | 'zenith';
export type IterationStageKey = 'V1' | 'V2' | 'V3';
export type CameraPresetKey = 'overview' | 'closeup' | 'lowangle' | 'orbit';

interface LuminaSanctuaryViewProps {
  fullscreen?: boolean;
  initialStage?: IterationStageKey;
  initialInspectMode?: RenderInspectMode;
  initialSolved?: boolean;
  hideHudForCapture?: boolean;
}

interface LightingConfig {
  label: string;
  bgHex: number;
  fogHex: number;
  fogDensity: number;
  keyColor: number;
  keyIntensity: number;
  keyPos: [number, number, number];
  fillColor: number;
  fillIntensity: number;
  rimColor: number;
  rimIntensity: number;
  waterDeep: string;
  waterShallow: string;
  waterGlow: string;
}

const LIGHTING_PRESETS: Record<LightingPresetKey, LightingConfig> = {
  astral: {
    label: '极夜星辉 (Astral Night)',
    bgHex: 0x050914,
    fogHex: 0x070e20,
    fogDensity: 0.024,
    keyColor: 0xffc478,
    keyIntensity: 3.1,
    keyPos: [7.5, 11.5, 6.5],
    fillColor: 0x3b82f6,
    fillIntensity: 1.15,
    rimColor: 0x4fffb0,
    rimIntensity: 2.3,
    waterDeep: '#050d1f',
    waterShallow: '#0e2847',
    waterGlow: '#4fffb0',
  },
  dawn: {
    label: '晨曦薄雾 (Dawn Mist)',
    bgHex: 0x121324,
    fogHex: 0x1c1d33,
    fogDensity: 0.031,
    keyColor: 0xff9a5a,
    keyIntensity: 3.6,
    keyPos: [11.0, 5.8, -5.5],
    fillColor: 0x7aa2f7,
    fillIntensity: 1.35,
    rimColor: 0xf6bd60,
    rimIntensity: 1.95,
    waterDeep: '#10172b',
    waterShallow: '#273a5e',
    waterGlow: '#ffb86c',
  },
  zenith: {
    label: '正午琉璃 (Zenith Crystal)',
    bgHex: 0x0a1929,
    fogHex: 0x0f253a,
    fogDensity: 0.018,
    keyColor: 0xfff5e4,
    keyIntensity: 3.8,
    keyPos: [3.5, 14.5, 4.0],
    fillColor: 0x38bdf8,
    fillIntensity: 1.55,
    rimColor: 0x5eead4,
    rimIntensity: 2.1,
    waterDeep: '#072038',
    waterShallow: '#134e6f',
    waterGlow: '#5eead4',
  },
};

const CAMERA_TARGETS: Record<Exclude<CameraPresetKey, 'orbit'>, { pos: [number, number, number]; target: [number, number, number] }> = {
  overview: { pos: [0.2, 6.4, 12.8], target: [0, 1.8, 0] },
  closeup: { pos: [2.9, 3.2, 4.9], target: [0, 2.25, 0] },
  lowangle: { pos: [-5.8, 1.45, 7.6], target: [0, 2.3, 0] },
};

export const LuminaSanctuaryView: React.FC<LuminaSanctuaryViewProps> = ({
  fullscreen = false,
  initialStage = 'V3',
  initialInspectMode = 'pbr',
  initialSolved = false,
  hideHudForCapture = false,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [stageMode, setStageMode] = useState<IterationStageKey>(initialStage);
  const [inspectMode, setInspectMode] = useState<RenderInspectMode>(initialInspectMode);
  const [lightingKey, setLightingKey] = useState<LightingPresetKey>('astral');
  const [cameraPreset, setCameraPreset] = useState<CameraPresetKey>('overview');
  const [bloomStrength, setBloomStrength] = useState<number>(0.46);
  const [causticsLevel, setCausticsLevel] = useState<number>(0.92);
  const [glbStatus, setGlbStatus] = useState<'loading' | 'loaded' | 'procedural'>('loading');

  // 3 座导光棱镜步进状态：0 (mod 6 === 0) 代表折射光束精准锁定中央星象仪核心
  const [prismSteps, setPrismSteps] = useState<[number, number, number]>(
    initialSolved ? [0, 0, 0] : [2, 4, 1]
  );

  const alignedCount = prismSteps.filter((s) => ((s % 6) + 6) % 6 === 0).length;
  const isSolved = alignedCount === 3 && stageMode === 'V3';

  // 使用 ref 将最新 React 状态无闪烁同步至 WebGL 渲染循环
  const liveStateRef = useRef({
    stageMode,
    inspectMode,
    lightingKey,
    cameraPreset,
    bloomStrength,
    causticsLevel,
    prismSteps,
    isSolved,
  });

  useEffect(() => {
    liveStateRef.current = {
      stageMode,
      inspectMode,
      lightingKey,
      cameraPreset,
      bloomStrength,
      causticsLevel,
      prismSteps,
      isSolved,
    };
  }, [stageMode, inspectMode, lightingKey, cameraPreset, bloomStrength, causticsLevel, prismSteps, isSolved]);

  const rotatePrism = (idx: 0 | 1 | 2) => {
    if (stageMode !== 'V3') {
      setStageMode('V3');
    }
    setPrismSteps((prev) => {
      const next: [number, number, number] = [...prev] as [number, number, number];
      next[idx] = (next[idx] + 1) % 6;
      return next;
    });
  };

  const toggleQuickSolve = () => {
    if (stageMode !== 'V3') setStageMode('V3');
    if (alignedCount === 3) {
      setPrismSteps([2, 4, 1]);
    } else {
      setPrismSteps([0, 0, 0]);
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    const initLight = LIGHTING_PRESETS[liveStateRef.current.lightingKey];
    scene.background = new THREE.Color(initLight.bgHex);
    scene.fog = new THREE.FogExp2(initLight.fogHex, initLight.fogDensity);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
    camera.position.set(...CAMERA_TARGETS.overview.pos);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 生成程序化室内反射环境贴图，让金属清漆与光学琉璃呈现丰富高光反射
    const pmremGenerator = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(pmremGenerator, 0.04);
    scene.environment = envRT.texture;

    // 后处理管线：受控阈值 UnrealBloomPass
    const composer = new EffectComposer(renderer);
    const renderPass = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(width, height),
      liveStateRef.current.bloomStrength,
      0.55,
      0.78
    );
    const outputPass = new OutputPass();
    composer.addPass(renderPass);
    composer.addPass(bloomPass);
    composer.addPass(outputPass);

    // 阻尼相机控制器（遵循 web3d-art-director Skill 第 5 条准则）
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.maxPolarAngle = Math.PI * 0.475;
    controls.minDistance = 3.5;
    controls.maxDistance = 24;
    controls.target.set(...CAMERA_TARGETS.overview.target);

    // 三点戏剧布光系统 + 中心唤醒能量点光源
    const ambientLight = new THREE.AmbientLight(0x8da8d6, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(initLight.keyColor, initLight.keyIntensity);
    keyLight.position.set(...initLight.keyPos);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 35;
    const d = 11;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(initLight.fillColor, initLight.fillIntensity);
    fillLight.position.set(-8.5, 5.0, -6.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(initLight.rimColor, initLight.rimIntensity);
    rimLight.position.set(0.0, 6.5, -10.0);
    scene.add(rimLight);

    const corePointLight = new THREE.PointLight(0x4fffb0, 2.4, 14, 1.6);
    corePointLight.position.set(0, 2.45, 0);
    scene.add(corePointLight);

    // 材质缓存字典：用于无损切换 PBR / Clay 白模 / Wireframe 线框 / Raw 直出
    const originalMaterials = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    const clayMaterial = new THREE.MeshStandardMaterial({
      color: 0xd5dae3,
      roughness: 0.78,
      metalness: 0.04,
    });
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x5eead4,
      wireframe: true,
    });
    const rawMaterialCache = new Map<THREE.Mesh, THREE.MeshLambertMaterial>();

    const registerInspectMesh = (mesh: THREE.Mesh, rawHex = 0x77839b) => {
      originalMaterials.set(mesh, mesh.material);
      rawMaterialCache.set(
        mesh,
        new THREE.MeshLambertMaterial({
          color: rawHex,
        })
      );
    };

    // ==================== 场景层级构建 ====================
    // 1. V1 初版白模占位组（仅在 V1 阶段显示）
    const v1BlockoutGroup = new THREE.Group();
    const v1Mat = new THREE.MeshLambertMaterial({ color: 0x7b879c });
    const v1Base = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 0.7, 16), v1Mat);
    v1Base.position.y = 0.35;
    const v1Tower = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3.1, 8), v1Mat);
    v1Tower.position.y = 2.25;
    const v1Floor = new THREE.Mesh(
      new THREE.CylinderGeometry(10.5, 10.5, 0.12, 32),
      new THREE.MeshLambertMaterial({ color: 0x394559 })
    );
    v1Floor.position.y = -0.06;
    v1BlockoutGroup.add(v1Base, v1Tower, v1Floor);
    for (let i = 0; i < 3; i++) {
      const angle = (i * Math.PI * 2) / 3 + 0.35;
      const pCol = new THREE.Mesh(new THREE.BoxGeometry(0.8, 2.1, 0.8), v1Mat);
      pCol.position.set(Math.cos(angle) * 6.2, 1.05, Math.sin(angle) * 6.2);
      v1BlockoutGroup.add(pCol);
    }
    scene.add(v1BlockoutGroup);

    // 2. V2 / V3 复杂生态场景主组
    const mainWorldGroup = new THREE.Group();
    scene.add(mainWorldGroup);

    // 共享 PBR 物理材质（遵循 web3d-art-director Skill 第 3 节）
    const basaltMat = new THREE.MeshStandardMaterial({
      color: 0x1c2230,
      roughness: 0.86,
      metalness: 0.1,
    });
    const agedBrassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd8b258,
      metalness: 0.9,
      roughness: 0.24,
      clearcoat: 0.38,
      clearcoatRoughness: 0.2,
    });
    const opticalCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x99f6e4,
      emissive: 0x0d9488,
      emissiveIntensity: 0.22,
      metalness: 0.0,
      roughness: 0.06,
      transmission: 0.9,
      ior: 1.52,
      thickness: 1.35,
      transparent: true,
    });
    const runeEmissiveMat = new THREE.MeshStandardMaterial({
      color: 0x243b4a,
      emissive: 0x4fffb0,
      emissiveIntensity: 0.25,
      roughness: 0.35,
      metalness: 0.4,
    });

    // 中央八角阶梯玄武岩祭坛 + 鎏金镶边能量环
    const altarLower = new THREE.Mesh(new THREE.CylinderGeometry(3.25, 3.75, 0.38, 8), basaltMat);
    altarLower.position.y = 0.19;
    altarLower.receiveShadow = true;
    altarLower.castShadow = true;
    registerInspectMesh(altarLower, 0x374151);

    const altarUpper = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.75, 0.32, 8), basaltMat);
    altarUpper.position.y = 0.52;
    altarUpper.receiveShadow = true;
    altarUpper.castShadow = true;
    registerInspectMesh(altarUpper, 0x4b5563);

    const altarTrimRing = new THREE.Mesh(new THREE.TorusGeometry(2.52, 0.055, 16, 64), agedBrassMat);
    altarTrimRing.rotation.x = Math.PI / 2;
    altarTrimRing.position.y = 0.67;
    registerInspectMesh(altarTrimRing, 0x9ca3af);

    const altarRuneRing = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.04, 12, 48), runeEmissiveMat);
    altarRuneRing.rotation.x = Math.PI / 2;
    altarRuneRing.position.y = 0.39;
    registerInspectMesh(altarRuneRing, 0x4fd1c5);

    mainWorldGroup.add(altarLower, altarUpper, altarTrimRing, altarRuneRing);

    // 中央公转古法黄铜浑天星轨环 + 顶部悬浮共鸣晶核
    const orbitalRig = new THREE.Group();
    orbitalRig.position.set(0, 2.45, 0);

    const outerArmillary = new THREE.Mesh(new THREE.TorusGeometry(1.95, 0.045, 16, 96), agedBrassMat);
    registerInspectMesh(outerArmillary, 0xb49a67);
    const innerArmillary = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.032, 16, 80), agedBrassMat);
    innerArmillary.rotation.x = Math.PI / 3;
    registerInspectMesh(innerArmillary, 0xb49a67);

    const floatingApexCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), opticalCrystalMat);
    floatingApexCrystal.position.set(0, 2.15, 0);
    floatingApexCrystal.scale.set(1, 1.55, 1);
    registerInspectMesh(floatingApexCrystal, 0x5eead4);

    orbitalRig.add(outerArmillary, innerArmillary);
    mainWorldGroup.add(orbitalRig, floatingApexCrystal);

    // 程序化精雕星象基座兜底结构（在 GLB 加载完成前显示，加载成功后退化为底部承托宝座）
    const fallbackRelicGroup = new THREE.Group();
    const fallbackPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.85, 1.9, 8), agedBrassMat);
    fallbackPillar.position.y = 1.62;
    fallbackPillar.castShadow = true;
    registerInspectMesh(fallbackPillar, 0x9ca3af);
    const fallbackCoreGem = new THREE.Mesh(new THREE.IcosahedronGeometry(0.52, 1), opticalCrystalMat);
    fallbackCoreGem.position.y = 2.45;
    registerInspectMesh(fallbackCoreGem, 0x5eead4);
    fallbackRelicGroup.add(fallbackPillar, fallbackCoreGem);
    mainWorldGroup.add(fallbackRelicGroup);

    // 加载 Tripo 3D MCP 生成的真实 PBR 星象仪核心模型 (astrolabe_core.glb)
    const gltfLoader = new GLTFLoader();
    gltfLoader.setMeshoptDecoder(MeshoptDecoder);
    let loadedTripoRoot: THREE.Group | null = null;

    gltfLoader.load(
      './models/astrolabe_core.glb',
      (gltf) => {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        box.getSize(size);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetHeight = 3.25;
        const scale = targetHeight / maxDim;
        model.scale.setScalar(scale);

        // 重新计算缩放后的包围盒，实现精准居中与祭坛顶面吸附 (y = 0.68m)
        const scaledBox = new THREE.Box3().setFromObject(model);
        const center = new THREE.Vector3();
        scaledBox.getCenter(center);
        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y += 0.68 - scaledBox.min.y;

        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;
            if (mesh.material) {
              const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
              mats.forEach((m) => {
                const std = m as THREE.MeshStandardMaterial;
                if ('envMapIntensity' in std) {
                  std.envMapIntensity = 1.45;
                }
                if ('roughness' in std && typeof std.roughness === 'number') {
                  std.roughness = Math.max(0.18, std.roughness * 0.85);
                }
              });
            }
            registerInspectMesh(mesh, 0x8b95a5);
          }
        });

        loadedTripoRoot = model;
        fallbackRelicGroup.visible = false;
        mainWorldGroup.add(model);
        setGlbStatus('loaded');
      },
      undefined,
      () => {
        setGlbStatus('procedural');
      }
    );

    // 3. 自定义 GLSL 焦散折射波纹水池
    const waterUniforms = {
      uTime: { value: 0 },
      uWaveStrength: { value: 1.0 },
      uCausticsIntensity: { value: liveStateRef.current.causticsLevel },
      uAwakenProgress: { value: initialSolved ? 1.0 : 0.0 },
      uDeepColor: { value: new THREE.Color(initLight.waterDeep) },
      uShallowColor: { value: new THREE.Color(initLight.waterShallow) },
      uGlowColor: { value: new THREE.Color(initLight.waterGlow) },
    };

    const waterShaderMat = new THREE.ShaderMaterial({
      vertexShader: waterCausticsVertexShader,
      fragmentShader: waterCausticsFragmentShader,
      uniforms: waterUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const waterMesh = new THREE.Mesh(new THREE.CircleGeometry(10.6, 96), waterShaderMat);
    waterMesh.rotation.x = -Math.PI / 2;
    waterMesh.position.y = 0.02;
    mainWorldGroup.add(waterMesh);

    // 水池外围石质护岸环
    const basinRim = new THREE.Mesh(new THREE.TorusGeometry(10.5, 0.35, 16, 96), basaltMat);
    basinRim.rotation.x = Math.PI / 2;
    basinRim.position.y = 0.05;
    basinRim.receiveShadow = true;
    registerInspectMesh(basinRim, 0x2d3748);
    mainWorldGroup.add(basinRim);

    // 4. 三座可交互旋转的「光学琉璃导光棱镜塔」与折射激光束
    interface PrismUnit {
      index: 0 | 1 | 2;
      baseAngle: number;
      turretGroup: THREE.Group;
      crystalMesh: THREE.Mesh;
      beamPivot: THREE.Group;
      beamMesh: THREE.Mesh;
      beamMat: THREE.MeshBasicMaterial;
      currentRotY: number;
    }

    const prismUnits: PrismUnit[] = [];
    const clickableMeshes: THREE.Object3D[] = [];
    const PRISM_RADIUS = 6.35;
    const TARGET_CORE_POS = new THREE.Vector3(0, 2.35, 0);

    for (let i = 0; i < 3; i++) {
      const idx = i as 0 | 1 | 2;
      const baseAngle = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const px = Math.cos(baseAngle) * PRISM_RADIUS;
      const pz = Math.sin(baseAngle) * PRISM_RADIUS;

      const stationGroup = new THREE.Group();
      stationGroup.position.set(px, 0, pz);

      // 棱镜石座与黄铜刻度盘
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.98, 1.15, 6), basaltMat);
      plinth.position.y = 0.575;
      plinth.castShadow = true;
      plinth.receiveShadow = true;
      registerInspectMesh(plinth, 0x374151);

      const dialRing = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.045, 12, 36), agedBrassMat);
      dialRing.rotation.x = Math.PI / 2;
      dialRing.position.y = 1.16;
      registerInspectMesh(dialRing, 0xb49a67);

      stationGroup.add(plinth, dialRing);

      // 可旋转棱镜转塔（正确对准方向指向圆心星象仪）
      const inwardYaw = Math.atan2(-px, -pz);
      const turretGroup = new THREE.Group();
      turretGroup.position.set(0, 1.85, 0);
      const initOffset = liveStateRef.current.prismSteps[idx] * (Math.PI / 3);
      turretGroup.rotation.y = inwardYaw + initOffset;

      const crystalPrism = new THREE.Mesh(
        new THREE.CylinderGeometry(0.38, 0.38, 1.18, 3),
        opticalCrystalMat.clone()
      );
      crystalPrism.castShadow = true;
      crystalPrism.userData = { prismIndex: idx };
      plinth.userData = { prismIndex: idx };
      clickableMeshes.push(crystalPrism, plinth);
      registerInspectMesh(crystalPrism, 0x5eead4);

      const brassCap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.42, 0.18, 3), agedBrassMat);
      brassCap.position.y = 0.66;
      registerInspectMesh(brassCap, 0xb49a67);

      turretGroup.add(crystalPrism, brassCap);

      // 折射能量激光束（沿转塔局部 +Z 轴射出，对齐时恰好命中中央星象仪）
      const beamOriginWorld = new THREE.Vector3(px, 1.85, pz);
      const distToCore = beamOriginWorld.distanceTo(TARGET_CORE_POS);
      const pitchToCore = Math.asin((TARGET_CORE_POS.y - 1.85) / distToCore);

      const beamPivot = new THREE.Group();
      beamPivot.rotation.x = -pitchToCore;

      const beamMat = new THREE.MeshBasicMaterial({
        color: 0xffb86c,
        transparent: true,
        opacity: 0.68,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const beamGeo = new THREE.CylinderGeometry(0.035, 0.055, distToCore, 12, 1, true);
      beamGeo.translate(0, distToCore / 2, 0);
      beamGeo.rotateX(Math.PI / 2);
      const beamMesh = new THREE.Mesh(beamGeo, beamMat);
      beamPivot.add(beamMesh);
      turretGroup.add(beamPivot);

      stationGroup.add(turretGroup);
      mainWorldGroup.add(stationGroup);

      prismUnits.push({
        index: idx,
        baseAngle: inwardYaw,
        turretGroup,
        crystalMesh: crystalPrism,
        beamPivot,
        beamMesh,
        beamMat,
        currentRotY: inwardYaw + initOffset,
      });
    }

    // 5. 远景氛围层：外围环绕浮空生态碎岛群 + 发光晶簇
    interface FloatingIsle {
      group: THREE.Group;
      baseY: number;
      phase: number;
      speed: number;
    }
    const floatingIsles: FloatingIsle[] = [];
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI * 2) / 8 + 0.22;
      const rad = 13.5 + (i % 3) * 2.4;
      const isleGroup = new THREE.Group();
      const baseY = 0.8 + (i % 4) * 0.95;
      isleGroup.position.set(Math.cos(angle) * rad, baseY, Math.sin(angle) * rad);

      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.15 + (i % 3) * 0.35, 0), basaltMat);
      rock.scale.set(1.25, 0.72, 1.1);
      rock.castShadow = true;
      registerInspectMesh(rock, 0x2d3748);

      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.95, 5), runeEmissiveMat);
      spire.position.set(0.15, 0.75, -0.1);
      spire.rotation.z = 0.18;
      registerInspectMesh(spire, 0x38b2ac);

      isleGroup.add(rock, spire);
      mainWorldGroup.add(isleGroup);
      floatingIsles.push({
        group: isleGroup,
        baseY,
        phase: i * 1.1,
        speed: 0.65 + (i % 3) * 0.22,
      });
    }

    // 6. 前景与空间微粒层：1400 颗柔和圆形散景生物光萤火粒子
    const createSoftBokehTexture = () => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const g = c.getContext('2d');
      if (g) {
        const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
        grad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
        grad.addColorStop(0.35, 'rgba(130, 255, 224, 0.72)');
        grad.addColorStop(1, 'rgba(79, 255, 176, 0.0)');
        g.fillStyle = grad;
        g.fillRect(0, 0, 64, 64);
      }
      return new THREE.CanvasTexture(c);
    };
    const bokehSprite = createSoftBokehTexture();

    const PARTICLE_COUNT = 1200;
    const particlePositions = new Float32Array(PARTICLE_COUNT * 3);
    const particleSeeds = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // 保持与相机镜头安全视距（r <= 10.2m），避免近景巨大贴片遮挡主体
      const r = 1.6 + Math.random() * 8.6;
      const theta = Math.random() * Math.PI * 2;
      particlePositions[i * 3] = Math.cos(theta) * r;
      particlePositions[i * 3 + 1] = 0.25 + Math.random() * 6.4;
      particlePositions[i * 3 + 2] = Math.sin(theta) * r;
      particleSeeds[i] = Math.random() * Math.PI * 2;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x9efce8,
      map: bokehSprite,
      size: 0.16,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const fireflyPoints = new THREE.Points(particleGeo, particleMat);
    mainWorldGroup.add(fireflyPoints);

    // 点击 3D 棱镜直接旋转交互 (Raycaster)
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const moveDist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moveDist > 6) return; // 区分拖拽视角与点击机关

      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);

      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const prismIdx = hits[0].object.userData?.prismIndex;
        if (prismIdx === 0 || prismIdx === 1 || prismIdx === 2) {
          rotatePrism(prismIdx);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    // 动画与材质检视状态同步循环
    let lastAppliedInspect: string = '';
    let lastAppliedLighting: string = '';
    let lastAppliedCameraPreset: CameraPresetKey = 'overview';
    let cameraLerpAlpha = 0;
    let awakenProgress = initialSolved ? 1.0 : 0.0;
    const clock = new THREE.Clock();
    let animId = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      const state = liveStateRef.current;

      // 1. 切换 V1 / V2 / V3 真实迭代引擎阶段
      const isV1 = state.stageMode === 'V1';
      const isV2 = state.stageMode === 'V2';
      v1BlockoutGroup.visible = isV1;
      mainWorldGroup.visible = !isV1;
      fireflyPoints.visible = state.stageMode === 'V3';
      floatingIsles.forEach((isle) => {
        isle.group.visible = !isV1;
      });

      // 2. 同步 TA 材质检视通道（PBR / Clay 白模 / Wireframe 线框 / Raw AI 直出）
      const effectiveInspect: RenderInspectMode = isV2 ? 'raw' : state.inspectMode;
      if (effectiveInspect !== lastAppliedInspect) {
        lastAppliedInspect = effectiveInspect;
        originalMaterials.forEach((origMat, mesh) => {
          if (effectiveInspect === 'clay') {
            mesh.material = clayMaterial;
          } else if (effectiveInspect === 'wireframe') {
            mesh.material = wireMaterial;
          } else if (effectiveInspect === 'raw') {
            mesh.material = rawMaterialCache.get(mesh) || clayMaterial;
          } else {
            mesh.material = origMat;
          }
        });
        waterMesh.visible = effectiveInspect !== 'clay';
        waterShaderMat.wireframe = effectiveInspect === 'wireframe';
      }

      // 3. 同步三套戏剧光影预设与 V2 平淡光对照
      const lightSignature = `${state.lightingKey}-${state.stageMode}-${effectiveInspect}`;
      if (lightSignature !== lastAppliedLighting) {
        lastAppliedLighting = lightSignature;
        const preset = LIGHTING_PRESETS[state.lightingKey];

        if (isV1 || effectiveInspect === 'raw') {
          scene.background = new THREE.Color(0x161c28);
          scene.fog = new THREE.FogExp2(0x161c28, 0.012);
          ambientLight.intensity = 1.65;
          keyLight.intensity = 1.15;
          keyLight.color.setHex(0xffffff);
          fillLight.intensity = 0.3;
          rimLight.intensity = 0.0;
        } else {
          scene.background = new THREE.Color(preset.bgHex);
          scene.fog = new THREE.FogExp2(preset.fogHex, preset.fogDensity);
          ambientLight.intensity = effectiveInspect === 'clay' ? 0.65 : 0.48;
          keyLight.color.setHex(preset.keyColor);
          keyLight.intensity = preset.keyIntensity;
          keyLight.position.set(...preset.keyPos);
          fillLight.color.setHex(preset.fillColor);
          fillLight.intensity = preset.fillIntensity;
          rimLight.color.setHex(preset.rimColor);
          rimLight.intensity = preset.rimIntensity;
          waterUniforms.uDeepColor.value.set(preset.waterDeep);
          waterUniforms.uShallowColor.value.set(preset.waterShallow);
          waterUniforms.uGlowColor.value.set(preset.waterGlow);
        }
      }

      // 4. 更新解谜唤醒平滑进度与棱镜光束姿态
      const targetAwaken = state.isSolved ? 1.0 : 0.0;
      awakenProgress = THREE.MathUtils.lerp(awakenProgress, targetAwaken, dt * 1.8);
      waterUniforms.uTime.value = elapsed;
      waterUniforms.uCausticsIntensity.value = effectiveInspect === 'raw' ? 0.15 : state.causticsLevel;
      waterUniforms.uAwakenProgress.value = awakenProgress;

      runeEmissiveMat.emissiveIntensity = 0.22 + awakenProgress * 1.65 + Math.sin(elapsed * 2.5) * 0.1;
      corePointLight.intensity = (1.6 + awakenProgress * 4.2) * (effectiveInspect === 'raw' ? 0.25 : 1.0);

      prismUnits.forEach((unit) => {
        const stepVal = state.prismSteps[unit.index];
        const isAligned = ((stepVal % 6) + 6) % 6 === 0;
        const targetRot = unit.baseAngle + stepVal * (Math.PI / 3);
        unit.currentRotY = THREE.MathUtils.lerp(unit.currentRotY, targetRot, dt * 8.5);
        unit.turretGroup.rotation.y = unit.currentRotY;

        unit.beamMesh.visible = state.stageMode === 'V3';
        if (isAligned) {
          unit.beamMat.color.setHex(0x4fffb0);
          unit.beamMat.opacity = 0.86 + Math.sin(elapsed * 6.0 + unit.index) * 0.12;
        } else {
          unit.beamMat.color.setHex(0xf59e0b);
          unit.beamMat.opacity = 0.34;
        }
      });

      // 5. 星轨环公转、浮岛呼吸与萤火粒子流动画
      const spinBoost = 1.0 + awakenProgress * 1.8;
      outerArmillary.rotation.y = elapsed * 0.28 * spinBoost;
      outerArmillary.rotation.x = Math.sin(elapsed * 0.4) * 0.22;
      innerArmillary.rotation.z = -elapsed * 0.42 * spinBoost;
      floatingApexCrystal.position.y = 2.25 + Math.sin(elapsed * 2.1) * 0.12 + awakenProgress * 0.18;
      floatingApexCrystal.rotation.y = elapsed * 0.9;

      if (loadedTripoRoot) {
        loadedTripoRoot.rotation.y = Math.sin(elapsed * 0.25) * 0.08 + (awakenProgress > 0.5 ? elapsed * 0.12 : 0);
      }

      floatingIsles.forEach((isle) => {
        isle.group.position.y = isle.baseY + Math.sin(elapsed * isle.speed + isle.phase) * 0.22;
      });

      if (fireflyPoints.visible) {
        const posAttr = particleGeo.getAttribute('position') as THREE.BufferAttribute;
        for (let i = 0; i < PARTICLE_COUNT; i++) {
          let py = posAttr.getY(i) + dt * (0.28 + awakenProgress * 0.55);
          if (py > 7.8) py = 0.25;
          posAttr.setY(i, py);
        }
        posAttr.needsUpdate = true;
        fireflyPoints.rotation.y = elapsed * (0.04 + awakenProgress * 0.08);
      }

      // 6. 电影机位平滑插值与自动环绕巡航
      if (state.cameraPreset !== lastAppliedCameraPreset) {
        lastAppliedCameraPreset = state.cameraPreset;
        cameraLerpAlpha = state.cameraPreset === 'orbit' ? 0 : 1.0;
      }

      if (state.cameraPreset === 'orbit') {
        controls.autoRotate = true;
        controls.autoRotateSpeed = 1.15;
      } else {
        controls.autoRotate = false;
        if (cameraLerpAlpha > 0.01) {
          const presetTarget = CAMERA_TARGETS[state.cameraPreset];
          camera.position.lerp(new THREE.Vector3(...presetTarget.pos), dt * 3.4);
          controls.target.lerp(new THREE.Vector3(...presetTarget.target), dt * 3.8);
          cameraLerpAlpha -= dt * 0.55;
        }
      }

      controls.update();

      // V3 的 PBR 终态与线框态启用受控辉光后处理，V1/V2/Clay 使用纯净直出渲染
      const useBloom =
        state.stageMode === 'V3' &&
        (effectiveInspect === 'pbr' || effectiveInspect === 'wireframe') &&
        state.bloomStrength > 0.01;

      if (useBloom) {
        bloomPass.strength = state.bloomStrength + awakenProgress * 0.22;
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      controls.dispose();
      envRT.dispose();
      pmrem.dispose();
      composer.dispose();
      renderer.dispose();
    };
  }, [initialSolved]);

  return (
    <div className="work-stage-wrapper">
      <div
        ref={mountRef}
        className={`canvas-viewport ${fullscreen ? 'fullscreen-mode' : ''}`}
      />

      {!hideHudForCapture && (
        <>
          {/* 左上角：真实 Vibe Coding 迭代阶段切换 + 棱镜寻光解谜 HUD */}
          <div className="hud-overlay-left">
            <div className="hud-card">
              <div className="hud-title">
                <span>VIBE ITERATION 实时引擎态</span>
                <span style={{ color: 'var(--accent-cyan)' }}>{stageMode}</span>
              </div>
              <div className="hud-btn-row">
                {(['V1', 'V2', 'V3'] as IterationStageKey[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`hud-btn ${stageMode === st ? 'gold-active' : ''}`}
                    onClick={() => setStageMode(st)}
                  >
                    {st === 'V1' ? 'V1 初版白模' : st === 'V2' ? 'V2 直出资产' : 'V3 美术精修'}
                  </button>
                ))}
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.45rem' }}>
                {glbStatus === 'loaded'
                  ? 'Tripo 3D HD v3.1 核心星象仪 (.glb) 已归一化挂载'
                  : '星象核心加载就绪'}
              </div>
            </div>

            <div className="hud-card">
              <div className="hud-title">
                <span>棱镜导光解谜 · PLAYABLE LOOP</span>
                <span style={{ color: isSolved ? 'var(--accent-cyan)' : 'var(--accent-gold-bright)' }}>
                  {alignedCount}/3 锁定
                </span>
              </div>
              <p style={{ fontSize: '0.74rem', color: 'var(--text-secondary)', marginBottom: '0.55rem' }}>
                {isSolved
                  ? '星象遗迹已唤醒！全局琉璃流光与焦散能量波已激活。'
                  : '直接点击场景中的 3 座水晶棱镜（或下方按钮）旋转 60° 校准折射光束汇聚中央核心：'}
              </p>
              <div className="hud-btn-row">
                {[0, 1, 2].map((idx) => {
                  const locked = ((prismSteps[idx] % 6) + 6) % 6 === 0;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`hud-btn ${locked ? 'active' : ''}`}
                      onClick={() => rotatePrism(idx as 0 | 1 | 2)}
                    >
                      棱镜 #{idx + 1} {locked ? '✓' : '↻'}
                    </button>
                  );
                })}
                <button
                  type="button"
                  className="hud-btn gold-active"
                  onClick={toggleQuickSolve}
                >
                  {isSolved ? '重置谜题' : '一键对齐唤醒'}
                </button>
              </div>
            </div>
          </div>

          {/* 右上角：数媒核心杀手锏 — TA 材质与光影对比实验室 */}
          <div className="hud-overlay-right">
            <div className="hud-card">
              <div className="hud-title">
                <span>TA 材质与光影实验室</span>
                <span>INSPECTOR</span>
              </div>
              <div className="hud-btn-grid">
                <button
                  type="button"
                  className={`hud-btn ${inspectMode === 'pbr' && stageMode === 'V3' ? 'active' : ''}`}
                  onClick={() => {
                    setStageMode('V3');
                    setInspectMode('pbr');
                  }}
                >
                  精修完整 PBR
                </button>
                <button
                  type="button"
                  className={`hud-btn ${inspectMode === 'clay' ? 'active' : ''}`}
                  onClick={() => {
                    setStageMode('V3');
                    setInspectMode('clay');
                  }}
                >
                  素描白模 (Clay)
                </button>
                <button
                  type="button"
                  className={`hud-btn ${inspectMode === 'wireframe' ? 'active' : ''}`}
                  onClick={() => {
                    setStageMode('V3');
                    setInspectMode('wireframe');
                  }}
                >
                  拓扑线框 (Wire)
                </button>
                <button
                  type="button"
                  className={`hud-btn ${inspectMode === 'raw' || stageMode === 'V2' ? 'active' : ''}`}
                  onClick={() => {
                    setStageMode('V3');
                    setInspectMode('raw');
                  }}
                >
                  AI 直出对照
                </button>
              </div>

              <div className="hud-title" style={{ marginTop: '0.75rem' }}>
                <span>戏剧化三点布光预设</span>
              </div>
              <div className="hud-btn-row">
                {(Object.keys(LIGHTING_PRESETS) as LightingPresetKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    className={`hud-btn ${lightingKey === key ? 'gold-active' : ''}`}
                    onClick={() => {
                      setStageMode('V3');
                      setInspectMode('pbr');
                      setLightingKey(key);
                    }}
                  >
                    {key === 'astral' ? '极夜星辉' : key === 'dawn' ? '晨曦薄雾' : '正午琉璃'}
                  </button>
                ))}
              </div>

              <div className="hud-slider-row">
                <div className="hud-slider-label">
                  <span>水体焦散强度 (Caustics)</span>
                  <span>{causticsLevel.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={1.45}
                  step={0.05}
                  value={causticsLevel}
                  onChange={(e) => setCausticsLevel(parseFloat(e.target.value))}
                  className="hud-slider"
                />
              </div>

              <div className="hud-slider-row">
                <div className="hud-slider-label">
                  <span>受控辉光后处理 (Bloom)</span>
                  <span>{bloomStrength.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1.1}
                  step={0.04}
                  value={bloomStrength}
                  onChange={(e) => setBloomStrength(parseFloat(e.target.value))}
                  className="hud-slider"
                />
              </div>
            </div>
          </div>

          {/* 底部：电影机位运镜栏 */}
          <div className="hud-overlay-bottom">
            <div className="hud-card" style={{ padding: '0.55rem 0.85rem' }}>
              <div className="hud-btn-row" style={{ alignItems: 'center' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.71rem',
                    color: 'var(--accent-gold-bright)',
                    marginRight: '0.35rem',
                  }}
                >
                  CINEMA CAM:
                </span>
                {(
                  [
                    ['overview', '全景建立镜头'],
                    ['closeup', '星象核心特写'],
                    ['lowangle', '水面焦散低机位'],
                    ['orbit', '自动环绕漫游'],
                  ] as [CameraPresetKey, string][]
                ).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    className={`hud-btn ${cameraPreset === key ? 'active' : ''}`}
                    onClick={() => setCameraPreset(key)}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="hud-card"
              style={{
                padding: '0.5rem 0.85rem',
                fontSize: '0.73rem',
                color: 'var(--text-secondary)',
              }}
            >
              拖拽旋转视角 · 滚轮缩放 · 点击水晶棱镜解谜
            </div>
          </div>
        </>
      )}
    </div>
  );
};
