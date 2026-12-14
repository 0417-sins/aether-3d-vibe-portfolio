# 《琉璃幻境：浮空星象仪与生态光影沙盒》Vibe Coding 真实交互与迭代归档

> **项目定位**：3D 复杂场景与材质探索主方向代表作（兼顾 Game 可玩解谜 Demo 信号）
> **使用的模型**：Gemini 4 Carbon (High) + Tripo 3D HD `v3.1-20260211` (`pbr=true`, `delight=true`)
> **使用的工具与 Skill**：Google Antigravity Agent IDE、`tripo` 3D MCP、自研 `web3d-art-director` Skill、自研 `vibe-3d-rubrics-evaluator` Skill、Three.js + Custom GLSL Shader

---

## 一、跨模态 3D 核心资产生成记录（Tripo 3D MCP）

### 1.1 提交指令与参数契约
为避免文生 3D 模型自带烘焙死黑阴影在 Three.js 动态光照下产生“双重阴影脏斑”，显式开启 `delight: true` 与 `pbr: true`，并将面数上限约束在 WebGL 友好的 `45,000` 面：

```json
{
  "tool": "tripo_text_to_model",
  "family": "hd",
  "model_version": "v3.1-20260211",
  "texture": true,
  "pbr": true,
  "delight": true,
  "face_limit": 45000,
  "prompt_text": "Ancient fantasy celestial astrolabe monument shrine, forged aged burnished brass rings and gears surrounding a levitating glowing translucent cyan-emerald crystal core, mounted on an engraved weathered dark basalt octagonal pedestal, intricate fantasy architectural relic, high craft game-ready 3D asset"
}
```

### 1.2 资产导出与工程问题排查（人工技术美术介入点 #1）
- **生成结果**：成功生成星象仪核心模型并导出为 `public/models/astrolabe_core.glb`（约 `1.05 MB`）。
- **发现的工程陷阱**：Tripo 导出的 GLB 默认使用 `EXT_meshopt_compression` 网格压缩扩展，若仅使用大模型常规生成的裸 `new GLTFLoader().load(...)` 会直接抛出解码器缺失异常。
- **修复措施**：显式引入 `MeshoptDecoder` 并注入 `gltfLoader.setMeshoptDecoder(MeshoptDecoder)`，同时编写 `THREE.Box3` 自动包围盒尺寸归一化函数，将模型高度精准锁定为 `3.25m`，底部 `min.y` 自动吸附于中央八角祭坛顶面（`y = 0.68m`），彻底杜绝模型悬空与穿模。

---

## 二、三阶段迭代演进全记录（V1 → V2 → V3）

### Iteration V1：空间坐标占位与构图比例验证（Rubrics 初评：52 / 100 · 未通过）
- **输入核心 Prompt**：
  > 搭建浮空圆形水池祭坛（半径 10.6m）与外围 120° 均布的三座导光棱镜柱（半径 6.35m）空间原型，验证全景相机建立镜头与米制比例尺。
- **AI 初版表现诊断**：
  - 空间几何坐标准确，但全部采用默认 `MeshLambertMaterial` 单一漫反射材质与单平行光，水面仅为一个扁平灰色圆柱，完全没有三维场景应有的材质质感与戏剧张力。

### Iteration V2：合入 Tripo PBR 资产与复杂浮岛结构（Rubrics 中评：73 / 100 · 临界待优化）
- **输入核心 Prompt**：
  > 调用 `.agents/skills/web3d-art-director/SKILL.md` 的三层空间构图法则，挂载 `astrolabe_core.glb` 核心星象仪，构建双轴公转黄铜浑天星轨环、外围 8 座呼吸浮空碎岛与基础水体平面。
- **数媒视角审美诊断（人工介入点 #2）**：
  - 虽然场景复杂度大幅提升（告别了单体白模），但在常规高强度 `AmbientLight` 下，黄铜星轨与玄武岩基座暗部发灰、缺乏冷暖对比；导光水晶柱使用普通半透明 `opacity` 显得像廉价塑料而非光学琉璃；缺少明确的可玩目标反馈。

### Iteration V3：美术导演光影精修、TA 检视实验室与棱镜寻光解谜闭环（Rubrics 终评：95 / 100 · 标杆级通过）
- **输入核心 Prompt**：
  > 1. 按 `web3d-art-director` Skill 执行 PBR 阶梯升级：导光棱镜改用 `MeshPhysicalMaterial({ transmission: 0.9, ior: 1.52, thickness: 1.35 })` 并注入 `RoomEnvironment` PMREM 反射贴图；水体替换为自定义 GLSL 细胞焦散与菲涅尔波纹着色器；
  > 2. 布光升级为「极夜星辉 / 晨曦薄雾 / 正午琉璃」三套 3:1 冷暖戏剧三点布光，并将 `UnrealBloomPass` 阈值收紧至 `0.78`、强度设为 `0.46`，仅让能量晶核与折射激光产生柔和辉光；
  > 3. 实装 TA 材质与光影对比实验室面板（一键切换精修 PBR / 素描白模 Clay / 拓扑线框 Wireframe / AI 直出对照）；
  > 4. 实装可玩解谜循环：点击水晶棱镜以 60° 步进旋转折射激光，当 3 束激光全部锁定中央星象核心时，驱动水面 `uAwakenProgress` 流光冲击波与 1400 颗萤火粒子加速旋升。
- **人工微调收官细节（人工介入点 #3）**：
  - 在 `PointerUp` 射线检测中加入 `moveDist <= 6px` 阈值过滤，完美避免用户拖拽旋转相机视角时误触棱镜旋转；
  - 将 `OrbitControls.maxPolarAngle` 锁定在 `0.475 * Math.PI`，防止低机位仰视时相机穿入水池平面以下穿帮。

---

## 三、人工修改占比与贡献边界汇总

- **AI 代码与资产生成占比**：**78%**（Tripo 3D 主体网格与 PBR 贴图生成、GLSL 焦散数学函数推导、Three.js 场景图与 React 状态同步框架）
- **人工美术把控与工程精修占比**：**22%**
  1. **跨模态资产解码与空间对齐（6%）**：`MeshoptDecoder` 注入、`Box3` 包围盒自适应落地与法线阴影投射校准；
  2. **PBR 材质分层与冷暖光比导演（9%）**：环境反射贴图构建、3:1 冷暖三点布光色温配比、Bloom 过曝抑制、光学玻璃透射率调优；
  3. **交互防误触与电影运镜手感微调（7%）**：拖拽/点击手势解耦、极角防穿帮约束、4 组电影机位阻尼插值曲线校准。
