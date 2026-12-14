export const iridescentFluidVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uComplexity;
  uniform float uTension;
  uniform vec2 uPointer;
  uniform float uPulse;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;
  varying vec2 vUv;

  // 紧凑型 3D Simplex 噪声，用于有机流体雕塑顶点形变
  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 1.0 / 7.0;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  float computeField(vec3 p) {
    float t = uTime * 0.42;
    float n1 = snoise(p * (0.9 + uComplexity * 0.7) + vec3(t, -t * 0.7, t * 0.5));
    float n2 = snoise(p * (1.9 + uComplexity * 1.1) - vec3(t * 0.8, t * 1.1, -t * 0.6)) * 0.45;
    float pointerInfluence = exp(-length(p.xy - uPointer * 1.9) * 1.35) * (0.35 + uPulse * 0.65);
    float ripple = sin(length(p.xy - uPointer * 1.9) * 7.0 - uTime * 5.0) * pointerInfluence * 0.32;
    return (n1 + n2) * uTension + pointerInfluence * 0.48 + ripple;
  }

  void main() {
    vUv = uv;
    float disp = computeField(position);
    vDisplacement = disp;

    // 有限差分重构平滑曲面法线，使薄膜干涉高光贴合真实曲率
    float eps = 0.035;
    vec3 tangent1 = normalize(cross(normal, vec3(0.0, 1.0, 0.001)));
    vec3 tangent2 = normalize(cross(normal, tangent1));
    vec3 p0 = position + normal * disp;
    vec3 p1 = (position + tangent1 * eps) + normal * computeField(position + tangent1 * eps);
    vec3 p2 = (position + tangent2 * eps) + normal * computeField(position + tangent2 * eps);
    vec3 displacedNormal = normalize(cross(p1 - p0, p2 - p0));
    if (dot(displacedNormal, normal) < 0.0) {
      displacedNormal = -displacedNormal;
    }

    vNormal = normalize(normalMatrix * displacedNormal);
    vec4 worldPos = modelMatrix * vec4(p0, 1.0);
    vWorldPos = worldPos.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

export const iridescentFluidFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uIridescence;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform int uStageMode; // 1 = V1初版单色噪波, 2 = V2基础渐变无薄膜干涉, 3 = V3完整薄膜干涉虹彩与丝绒高光

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying float vDisplacement;
  varying vec2 vUv;

  // 余弦光谱调色盘（Inigo Quilez thin-film spectral interference）
  vec3 spectralPalette(float t, vec3 a, vec3 b, vec3 c, vec3 d) {
    return a + b * cos(6.28318 * (c * t + d));
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L1 = normalize(vec3(3.5, 4.2, 4.0));
    vec3 L2 = normalize(vec3(-4.0, -2.5, 2.5));

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);

    // V1 初版状态：仅展示生硬的基础漫反射，用于真实复现迭代起点
    if (uStageMode == 1) {
      vec3 rawCol = vec3(0.32, 0.42, 0.58) * (0.25 + diff1 * 0.75);
      gl_FragColor = vec4(rawCol, 1.0);
      return;
    }

    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);
    float band = clamp(vDisplacement * 1.15 + 0.5, 0.0, 1.0);
    vec3 baseGrad = mix(uColorA, uColorB, smoothstep(0.12, 0.88, band));

    // V2 中间态：有了双色渐变但缺乏薄膜干涉光谱与高光能量层次
    if (uStageMode == 2) {
      vec3 midCol = baseGrad * (0.3 + diff1 * 0.7) + uColorC * fresnel * 0.3;
      gl_FragColor = vec4(midCol, 1.0);
      return;
    }

    // V3 终态：完整薄膜干涉虹彩 + 双光源丝绸各向异性感高光 + 能量谷底次表面透光
    float filmPhase = fresnel * 1.4 + vDisplacement * 0.85 + uTime * 0.08;
    vec3 iridescence = spectralPalette(
      filmPhase,
      vec3(0.52, 0.50, 0.56),
      vec3(0.48, 0.46, 0.48),
      vec3(1.0, 1.0, 1.0),
      vec3(0.02, 0.33, 0.67)
    );

    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 46.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 22.0);

    vec3 color = baseGrad * (0.22 + diff1 * 0.68 + diff2 * 0.28);
    color = mix(color, iridescence * 1.15, clamp(fresnel * uIridescence, 0.0, 0.88));
    color += uColorC * (spec1 * 0.92 + spec2 * 0.35);
    color += uColorB * pow(clamp(-vDisplacement * 1.6, 0.0, 1.0), 2.0) * 0.45;
    color += iridescence * pow(fresnel, 4.0) * 0.55;

    gl_FragColor = vec4(color, 1.0);
  }
`;
