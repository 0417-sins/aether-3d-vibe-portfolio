export const waterCausticsVertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uWaveStrength;
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vElevation;

  void main() {
    vUv = uv;
    vec3 pos = position;

    float d = length(pos.xz);
    float ripple1 = sin(d * 3.4 - uTime * 2.1) * 0.045;
    float ripple2 = cos(pos.x * 2.3 + uTime * 1.4) * sin(pos.z * 2.1 - uTime * 1.2) * 0.035;
    float elevation = (ripple1 + ripple2) * uWaveStrength;
    pos.y += elevation;
    vElevation = elevation;

    // 近似计算水波动态法线以强化菲涅尔边缘高光
    float eps = 0.08;
    float dx = sin((length(vec2(pos.x + eps, pos.z))) * 3.4 - uTime * 2.1) * 0.045 - ripple1;
    float dz = sin((length(vec2(pos.x, pos.z + eps))) * 3.4 - uTime * 2.1) * 0.045 - ripple1;
    vec3 perturbedNormal = normalize(vec3(-dx * 8.0 * uWaveStrength, 1.0, -dz * 8.0 * uWaveStrength));
    vNormal = normalize(normalMatrix * perturbedNormal);

    vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
    vWorldPos = worldPosition.xyz;
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const waterCausticsFragmentShader = /* glsl */ `
  uniform float uTime;
  uniform float uCausticsIntensity;
  uniform float uAwakenProgress;
  uniform vec3 uDeepColor;
  uniform vec3 uShallowColor;
  uniform vec3 uGlowColor;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vNormal;
  varying float vElevation;

  // 程序化细胞焦散网格函数
  float causticPattern(vec2 uv, float t) {
    vec2 p = mod(uv * 6.28318, 6.28318) - 250.0;
    vec2 i = p;
    float c = 1.0;
    float inten = 0.005;

    for (int n = 0; n < 4; n++) {
      float time = t * (1.0 - (3.2 / float(n + 1)));
      i = p + vec2(
        cos(time - i.x) + sin(time + i.y),
        sin(time - i.y) + cos(time + i.x)
      );
      c += 1.0 / length(vec2(
        p.x / (sin(i.x + time) / inten),
        p.y / (cos(i.y + time) / inten)
      ));
    }
    c /= 4.0;
    c = 1.17 - pow(c, 1.4);
    return pow(abs(c), 7.5);
  }

  void main() {
    float distFromCenter = length(vWorldPos.xz);
    float edgeMask = smoothstep(10.5, 6.5, distFromCenter);

    vec2 causticUv = vWorldPos.xz * 0.24;
    float c1 = causticPattern(causticUv, uTime * 0.55);
    float c2 = causticPattern(causticUv * 1.35 + vec2(0.4, -0.3), -uTime * 0.42);
    float caustics = clamp((c1 + c2 * 0.7) * uCausticsIntensity, 0.0, 1.4);

    // 菲涅尔视角边缘反射
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(viewDir, normalize(vec3(0.0, 1.0, 0.0) + vNormal * 0.35)), 0.0), 3.0);

    vec3 baseWater = mix(uDeepColor, uShallowColor, clamp(vElevation * 8.0 + 0.5, 0.0, 1.0));

    // 解谜唤醒进度驱动中央向外的流光环与能量折射
    float awakenRadius = uAwakenProgress * 11.5;
    float awakenRing = smoothstep(1.2, 0.0, abs(distFromCenter - awakenRadius)) * step(0.01, uAwakenProgress) * step(uAwakenProgress, 0.99);
    float awakenedZone = smoothstep(awakenRadius + 0.4, awakenRadius - 0.8, distFromCenter) * uAwakenProgress;

    vec3 color = baseWater;
    color += uGlowColor * caustics * (0.35 + 0.65 * awakenedZone);
    color += mix(vec3(0.35, 0.55, 0.85), uGlowColor, awakenedZone) * fresnel * 0.58;
    color += uGlowColor * awakenRing * 1.35;

    float alpha = (0.76 + fresnel * 0.18) * edgeMask;
    if (alpha < 0.02) discard;

    gl_FragColor = vec4(color, alpha);
  }
`;
