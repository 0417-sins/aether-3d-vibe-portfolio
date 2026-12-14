---
name: web3d-art-director
description: 面向数字媒体艺术与技术美术（TA）高标准的 Web3D 复杂交互场景创作 Skill。提供跨模型视觉风格锚点、三层空间构图法则、Text-to-3D (.glb) 资产归一化管线以及内置材质与光影对比实验室（Material & Lighting Inspector）规范。
---

# Web3D 复杂场景美术导演与材质光影规范 (Web3D Art Director Skill)

本 Skill 专为解决 AI 直接生成 3D 网页时普遍存在的**「单体白模孤立感」「光照平淡过曝」「PBR 材质通道失真」与「跨轮迭代风格割裂」**四大痛点而设计，将数字媒体艺术与技术美术（TA）导演思维编码为可执行的结构化约束。

## 1. 视觉风格锚点契约 (Style Anchor Contract)

在多轮 Vibe Coding 对话及跨工具（如 Tripo Text-to-3D + Three.js 程序化环境）协同创作时，所有资产与着色器必须严格锚定统一视觉基线：

- **色彩与色温系统（3:1 冷暖戏剧光比）**：
  - 环境基底色（60%）：深空靛蓝 `#070B19` 至雾霭青蓝 `#101E38`，营造空间纵深；
  - 结构主体色（25%）：古法鎏金黄铜 `#D4AF37` 与玄武暗岩 `#1E2430`，提供厚重体量感；
  - 能量点睛色（15%）：琉璃青碧 `#4FFFB0` 与暖珀主光 `#FFB36B`，仅用于核心交互焦点与激活态反馈。
- **物理尺度与坐标系约定**：
  - 统一采用右手坐标系（`Y-up`），`1 Three.js Unit = 1 Meter`；
  - 外部导入的 `.glb` 核心资产必须经过包围盒归一化（`Box3.setFromObject`），将最大尺寸缩放至目标锚点包络（如主星象塔高 `3.6m`，导光棱镜高 `1.8m`），且底部精确吸附地面（`min.y = 0`），严禁悬空或穿模。

## 2. 三层立体空间构图法则 (Three-Layer Spatial Composition)

严禁输出无环境的孤立单体模型。任何 3D 代表作场景必须完整具备以下三个空间层次：

1. **前景引导层（Foreground Framing）**：动态漂浮的发光孢子/萤火粒子流（`InstancedMesh` / `Points`）、微风摆动的晶簇植被，增强镜头运动时的视差深度（Parallax）。
2. **中景叙事与交互核心层（Midground Core & Gameplay）**：
   - 主体建筑或 Text-to-3D 核心遗迹资产；
   - 可玩交互机关（如可旋转折射棱镜、能量光束链路）；
   - 具有反射/折射反馈的承载平面（如自定义 GLSL 焦散波纹水面或琉璃祭坛基座）。
3. **远景氛围层（Background Atmosphere）**：外围环绕浮空碎岛群、公转星轨环、指数高度雾（`FogExp2`）以及程序化渐变星穹背景，消除场景边界切割感。

## 3. PBR 材质阶梯与状态蜕变规范 (PBR Material Hierarchy)

为突出复杂材质探索，场景内至少包含 **4 类高区分度物理材质**，严禁全部使用默认 `MeshStandardMaterial` 默认参数：

| 材质类别 | 推荐实现与关键物理参数 | 视觉检验标准 |
| :--- | :--- | :--- |
| **古法锻造金属 (Aged Brass)** | `MeshPhysicalMaterial({ metalness: 0.9, roughness: 0.24, clearcoat: 0.35 })` | 高光锐利且带微弱清漆边缘反射，暗部不死黑 |
| **通透光学琉璃 (Optical Crystal)** | `MeshPhysicalMaterial({ transmission: 0.92, roughness: 0.06, ior: 1.52, thickness: 1.4 })` | 呈现真实的背景折射扭曲与菲涅尔边缘高光 |
| **休眠风化玄武岩 (Dormant Basalt)** | `MeshStandardMaterial({ metalness: 0.08, roughness: 0.88 })` + 程序化凹凸细节 | 漫反射柔和厚重，与通透琉璃形成强烈质感反差 |
| **流光焦散水体 (Caustic Water)** | 自定义 `ShaderMaterial`（多层正弦/噪声波纹 + 菲涅尔反射 + 焦散光斑叠加） | 随时间自然流动，对上方能量光束产生色彩响应 |

## 4. 内置 TA 材质与光影对比实验室协议 (Inspector Protocol)

为直观呈现从「底层拓扑 → 原始贴图 → 美术精修」的创作深度，Web3D 作品必须内置实时可切换的 **TA 检视面板**：

- **4 种渲染通道实时切换**：
  1. `Wireframe（拓扑线框态）`：展示场景几何复杂度、多层级构图与实例化分布；
  2. `Clay AO（素描白模态）`：剥离色彩干扰，纯粹检验空间体积结构与主辅光影塑造；
  3. `Raw AI Base（AI 直出基础态）`：模拟未经美术调优的平淡环境光与原始基础材质，作为对照组；
  4. `Art-Directed PBR（美术精修终态）`：开启完整物理透射、清漆、三点戏剧布光、水面焦散与可控阈值 Bloom 辉光后处理。
- **3 套戏剧化光影预设**：
  1. `晨曦薄雾 (Dawn Mist)`：低角度暖橙主光 + 柔和冰蓝天光补光 + 高浓度丁达尔雾感；
  2. `正午琉璃 (Zenith Crystal)`：高明度清澈天顶光 + 强烈水面焦散与玻璃折射通透感；
  3. `极夜星辉 (Astral Night)`：深靛蓝暗调环境 + 高饱和青碧/鎏金自发光能量对比。

## 5. 镜头语言与交互阻尼准则 (Cinematography & Feel)

- 所有相机控制（`OrbitControls`）必须开启阻尼惯性（`enableDamping = true, dampingFactor = 0.06`），并限制仰俯极角防止穿入地面以下；
- 提供至少 **3 个预设电影机位（全景建立镜头 / 核心星象特写 / 水面低机位仰视）**，采用平滑球面插值（Lerp/Slerp）过渡；
- 交互机关操作需同时给予**视觉反馈（光束连通、材质溶解蜕变）+ 动态光强反馈**，确保可玩体验闭环完整。
