export interface IterationSnapshot {
  stage: 'V1' | 'V2' | 'V3';
  label: string;
  summary: string;
  promptExcerpt: string;
  aiOutputNotes: string;
  humanFixNotes: string;
  imageUrl: string;
  rubricScore: number;
}

export interface WorkPortfolioItem {
  id: 'lumina-sanctuary' | 'chrono-loom';
  indexLabel: string;
  title: string;
  enTitle: string;
  trackBadge: string;
  // 招聘表 9 大必填字段
  briefAndHighlights: string;
  highlightsList: string[];
  liveRouteHash: string;
  repoUrlPlaceholder: string;
  modelsUsed: string;
  toolsAndAgents: string[];
  skillWorkflowSteps: {
    step: string;
    actor: string;
    detail: string;
  }[];
  interactionMethod: string;
  corePrompts: {
    phase: string;
    prompt: string;
  }[];
  humanModificationRatio: {
    aiPercent: number;
    humanPercent: number;
    breakdown: {
      category: string;
      detail: string;
    }[];
  };
  iterations: IterationSnapshot[];
}

export interface RubricCheckpoint {
  id: string;
  dimension: string;
  weight: number;
  checkpointName: string;
  whatToCheck: string;
  passCriteria: string;
  redlineFail: string;
  v1Score: number;
  v3Score: number;
  maxScore: number;
  auditNote: string;
}

/**
 * 创作者个人信息与脱敏代号配置（可在此处一键替换为真实姓名与最终部署链接）
 */
export const CREATOR_PROFILE = {
  codename: 'AETHER.LAB（代号：凌光）',
  roleTitle: '数字媒体艺术 × 3D Creative Vibe Coder / 生成模型评测创作者',
  educationPersona: '数字媒体艺术 / 视觉与三维光影表现背景',
  targetTracks: ['3D 复杂场景与材质探索（主申报方向）', 'Creative Web 生成式视觉互动', 'Game 可玩交互机制 Demo'],
  targetTier: '生产人员（免试标直通规格） & 同步竞选【评估专家】',
  onlinePortfolioUrl: 'https://0417-sins.github.io/aether-3d-vibe-portfolio/',
  githubRepoUrl: 'https://github.com/0417-sins/aether-3d-vibe-portfolio',
  bioSummary:
    '立足数字媒体艺术的构图、色彩冷暖光比与 PBR 物理材质直觉，结合 Agent 协同编程（Vibe Coding）、自研领域 Skill 与 Text-to-3D（Tripo MCP）跨模态管线，专注于将自然语言转化为兼具电影级光影质感与可玩闭环的 Web3D 复杂交互体验，并沉淀可量化的生成式代码/3D 质量评测 Rubrics。',
  coreCapabilities: [
    '自研 3D 美术导演与评测 Skill 编写',
    'Text-to-3D (Tripo MCP) + Three.js 复杂场景融合',
    'PBR 物理透射 / 清漆 / 自定义 GLSL 着色器调优',
    '多轮 Prompt 风格锚定与 V1→V3 全链路评测拆解',
  ],
};

export const WORKS_DATA: WorkPortfolioItem[] = [
  {
    id: 'lumina-sanctuary',
    indexLabel: 'REPRESENTATIVE WORK 01 · 3D 主方向旗舰作',
    title: '琉璃幻境：浮空星象仪与生态光影沙盒',
    enTitle: 'Lumina Sanctuary: Interactive 3D Diorama & Light-Puzzle Sandbox',
    trackBadge: '3D 复杂场景与材质探索 × Game 可玩解谜闭环',
    briefAndHighlights:
      '针对 AI 生成 3D 内容普遍存在的「孤立单体白模、缺乏空间层次、PBR 材质塑料感、只有静态展示无可玩交互」四大痛点，结合 Tripo 3D MCP 核心资产生成与 Three.js 自定义着色器，打造了一座三层立体浮空微缩星象遗迹沙盒。作品内置「TA 材质与光影对比实验室」与「棱镜寻光解谜唤醒机制」，完整呈现从玄武岩石化态到通透琉璃流光态的动态材质蜕变。',
    highlightsList: [
      '跨模态复杂场景组装：融合 Tripo HD v3.1 生成的古法黄铜星象仪 PBR 核心资产 (.glb)、三层浮空环岛、GLSL 焦散折射水体与 1400+ 实例化萤火粒子；',
      '内置 TA 材质与光影对比实验室：支持「拓扑线框 / 素描白模 (Clay) / AI 直出基础贴图 / 美术精修完整 PBR+Bloom」四态一键切换及晨曦、正午、极夜三套戏剧布光实时调参；',
      '完整可玩解谜 Demo 闭环：玩家旋转 3 座光学琉璃导光棱镜校准折射光路，汇聚点亮中央星象核心，触发全局波动流光材质蜕变与 4 机位电影漫游镜头；',
      '现场内置 V1 初版白模 / V2 原始资产接入 / V3 美术导演精修三阶段实时引擎切换，100% 透明还原 Vibe Coding 迭代演进真相。',
    ],
    liveRouteHash: '#/work/lumina-sanctuary',
    repoUrlPlaceholder: 'src/works/lumina-sanctuary/ (含完整 GLSL 水体焦散着色器与 Tripo GLB 归一化管线)',
    modelsUsed:
      '代码与场景架构生成：Gemini 4 Carbon (High) ｜ 核心 3D 资产生成：Tripo 3D HD v3.1-20260211 (PBR + Delight 去烘焙光模式)',
    toolsAndAgents: [
      'Google Antigravity Agent IDE',
      'Tripo Studio 3D MCP (tripo_text_to_model / tripo_export_model)',
      '自研 Skill: web3d-art-director',
      '自研 Skill: vibe-3d-rubrics-evaluator',
      'Three.js + EffectComposer (UnrealBloomPass)',
      'Custom GLSL Water Caustics Shader',
    ],
    skillWorkflowSteps: [
      {
        step: '01. 注入自研美术导演 Skill 锚定世界观',
        actor: 'Skill: web3d-art-director',
        detail:
          '加载视觉风格锚点契约（深靛蓝 #070B19 / 鎏金黄铜 #D8B258 / 能量青碧 #4FFFB0，3:1 冷暖光比）与三层立体构图规范，防止多轮对话色彩与比例尺漂移。',
      },
      {
        step: '02. 调用 Tripo MCP 生成核心星象仪 PBR 模型',
        actor: 'MCP: Tripo 3D HD v3.1',
        detail:
          '通过自然语言指令开启 pbr=true 与 delight=true 生成无阴影污染的古法黄铜星象遗迹主体，导出 Meshopt 压缩 .glb 资产至 public/models/astrolabe_core.glb。',
      },
      {
        step: '03. V1→V2 复杂场景构建与包围盒自动归一化',
        actor: 'Agent + Three.js Engine',
        detail:
          '编写 Box3 自动居中缩放与地面吸附管线，搭建三层浮空碎岛、公转黄铜星轨环、自定义 GLSL 菲涅尔焦散水面与实例化萤火微粒系统。',
      },
      {
        step: '04. V3 数媒美术精修、TA 检视面板与棱镜解谜闭环',
        actor: 'Human Art Direction + Rubrics Skill',
        detail:
          '依据评测 Skill 查验 V2 直出短板，重映射玻璃透射 (transmission: 0.92, IOR: 1.52) 与黄铜清漆层，校准 Bloom 阈值消除过曝，并完成三棱镜导光解谜与电影机位插值。',
      },
    ],
    interactionMethod:
      'Agent 多轮结构化指令对话 + MCP 跨模态 3D 资产直连生成 + 画面内置 TA 材质/光影实时调试面板视觉反馈闭环',
    corePrompts: [
      {
        phase: '阶段一：Tripo 3D MCP 核心资产生成 Prompt',
        prompt:
          'Ancient fantasy celestial astrolabe monument shrine, forged aged burnished brass rings and gears surrounding a levitating glowing translucent cyan-emerald crystal core, mounted on an engraved weathered dark basalt octagonal pedestal, intricate fantasy architectural relic, high craft game-ready 3D asset (params: family="hd", model_version="v3.1-20260211", texture=true, pbr=true, delight=true, face_limit=45000)',
      },
      {
        phase: '阶段二：遵循 web3d-art-director Skill 组装复杂生态场景',
        prompt:
          '请严格调用并遵循 .agents/skills/web3d-art-director/SKILL.md 中的【三层立体空间构图法则】与【PBR材质阶梯规范】，构建《琉璃幻境》Web3D 场景：1) 加载 public/models/astrolabe_core.glb 并用 Box3 自动归一化高度至 3.4m 居中吸附祭坛，同时提供高精度程序化星象仪无缝增强结构；2) 中景构建自定义 GLSL 焦散折射波纹水池与 3 座可交互旋转的光学琉璃导光棱镜塔；3) 远景构建环绕浮空碎岛群、公转星轨环与 1400 颗 GPU 实例化漂浮萤火粒子；4) 暴露 Wireframe / Clay AO / Raw AI Base / Art-Directed PBR 四种渲染检视通道。',
      },
      {
        phase: '阶段三：可玩解谜核心循环与电影运镜调优 Prompt',
        prompt:
          '在静态光影场景基础上加入完整可玩解谜闭环（对齐 Game 可玩 Demo 标准）：初始将外围 3 座导光棱镜设为偏移角度，遗迹处于「休眠玄武岩态」；支持玩家点击棱镜或 HUD 按钮以 60° 步进旋转校准光束，当 3 道折射激光全部锁定中央星象仪时，触发从中心向外扩散的水面能量波与琉璃材质自发光唤醒动画，并支持全景建立镜头、核心特写、水面低机位仰视 4 组阻尼平滑电影机位切换。',
      },
    ],
    humanModificationRatio: {
      aiPercent: 78,
      humanPercent: 22,
      breakdown: [
        {
          category: '跨模型包围盒与 Meshopt 解码修复 (6%)',
          detail:
            'Tripo 导出的 GLB 默认启用 EXT_meshopt_compression 且局部材质粗糙度偏高；人工指示接入 MeshoptDecoder 并遍历 Mesh 重映射金属/晶体通道参数，消除模型偏灰塑料感。',
        },
        {
          category: '数媒戏剧化冷暖光比与 Bloom 阈值校准 (9%)',
          detail:
            'AI 初版平行光与辉光导致亮部晶体死白过曝（V2 痛点）；人工按 3:1 光比精细调整暖珀主光、冰蓝背光轮廓光角度，并将 UnrealBloomPass 阈值收紧至 0.78、强度降至 0.48。',
        },
        {
          category: '镜头构图极角限制与解谜光束反馈微调 (7%)',
          detail:
            '限制 OrbitControls 最大俯仰角防止穿入水面底部，调优相机 Slerp 过渡阻尼系数至 0.055，并为导光棱镜增加对准瞬间的色彩脉冲与粒子加速反馈。',
        },
      ],
    },
    iterations: [
      {
        stage: 'V1',
        label: 'V1 初版空间占位与默认光照',
        summary: '验证三层空间坐标与棱镜方位布局，使用基础几何体与单一环境平行光。',
        promptExcerpt: '搭建浮空圆形祭坛与三座棱镜柱的基础空间布局原型，验证相机视角与比例尺。',
        aiOutputNotes: '快速生成了正确的空间拓扑，但材质全为单调漫反射，水面无折射，缺乏艺术氛围（Rubrics 评测仅 52 分）。',
        humanFixNotes: '确认 1:1 米制比例合理后，引入 web3d-art-director Skill 启动资产升级与着色器迭代。',
        imageUrl: './captures/lumina-v1.png',
        rubricScore: 52,
      },
      {
        stage: 'V2',
        label: 'V2 接入 Tripo 3D 资产与基础水体',
        summary: '合入 Tripo PBR 星象仪模型与波纹水面，但未经美术导演光比与透射精修。',
        promptExcerpt: '接入 Tripo 生成的 astrolabe_core.glb 模型，添加环绕碎岛地形与水面网格。',
        aiOutputNotes: '复杂场景结构成型，但环境光过平导致金属与岩石区分度不足，且缺乏可玩目标感（Rubrics 评测 73 分）。',
        humanFixNotes: '诊断出“环境光冲淡暗部对比”与“缺乏玻璃透射 IOR”两大美术短板，进入 V3 定向精修。',
        imageUrl: './captures/lumina-v2.png',
        rubricScore: 73,
      },
      {
        stage: 'V3',
        label: 'V3 美术导演精修终态 + 可玩解谜闭环',
        summary: '完整应用 3:1 冷暖戏剧布光、GLSL 水体焦散、光学琉璃透射、TA 四态检视实验室与棱镜寻光解谜。',
        promptExcerpt: '注入美术导演光影参数、GLSL 细胞焦散水体、UnrealBloom 阈值控制以及三棱镜导光唤醒状态机。',
        aiOutputNotes: '材质层次、电影感大气雾效与交互可玩闭环全面达标（Rubrics 评测跃升至 95 分标杆级）。',
        humanFixNotes: '微调三套预设灯光色温与解谜通关瞬间的水波扩散速度曲线，定版交付。',
        imageUrl: './captures/lumina-v3.png',
        rubricScore: 95,
      },
    ],
  },
  {
    id: 'chrono-loom',
    indexLabel: 'REPRESENTATIVE WORK 02 · CREATIVE WEB 跨界作',
    title: '声波织物：生成式虹彩流体与空间音律画布',
    enTitle: 'Chrono Loom: Generative Thin-Film Shader & Audio-Reactive Sculpture',
    trackBadge: 'Creative Web 生成式视觉艺术 × 实时音画交互',
    briefAndHighlights:
      '直击 Web 方向最常见淘汰红线——“太实用，没有一点儿 creative”。摒弃传统网页卡片堆砌，以自定义 GLSL 3D Simplex 流场顶点形变、Inigo Quilez 薄膜干涉光谱片元着色器（Thin-Film Iridescence）结合零外部依赖的 Web Audio API 五声音阶空间合成器，创造出如同液态丝绸与水银雕塑般随指尖轨迹呼吸发声的数字艺术装置，并支持一键生成展览级数字艺术签章海报。',
    highlightsList: [
      '纯正底层 Shader 生成艺术：顶点着色器通过有限差分实时重构动态变形曲面法线，使片元着色器的薄膜干涉虹彩高光严丝合缝贴合每一道流体波峰；',
      '零音频文件程序化音画通感：原生 Web Audio API 实时合成 D 大调空灵五声泛音与低通滤波铺底，鼠标划动曲率与速度直接编织空间和弦；',
      '4 套数字艺术展览美学母题：支持「极光丝绸」「液态水银」「黑曜石熔金」「深海生物光」四套光谱材质一键切换，开放流场复杂度、表面张力与虹彩强度实时调制；',
      '内置生成式艺术藏品快照导出：可将当前随机流场瞬间连同着色器参数、时间戳合成为高清展览签章海报 PNG 下载留存。',
    ],
    liveRouteHash: '#/work/chrono-loom',
    repoUrlPlaceholder: 'src/works/chrono-loom/ (含自定义 GLSL 有限差分法线重构与 Web Audio 五声合成器)',
    modelsUsed: '着色器数学推导与交互架构生成：Gemini 4 Carbon (High)',
    toolsAndAgents: [
      'Google Antigravity Agent IDE',
      '自研 Skill: web3d-art-director',
      'Three.js Custom ShaderMaterial (GLSL ES 3.0)',
      'Native Web Audio API Synthesizer',
      'HTML5 Canvas 2D Poster Compositor',
    ],
    skillWorkflowSteps: [
      {
        step: '01. 算法原型生成（3D 噪声流场形变）',
        actor: 'Agent + GLSL Vertex Shader',
        detail: '在高细分二十面体网格上构建双层异向滚动的 3D Simplex 噪声场，并耦合鼠标二维投影高斯引力势能。',
      },
      {
        step: '02. 有限差分法线重构与薄膜干涉着色',
        actor: 'Human TA Prompt + Fragment Shader',
        detail: '解决顶点位移后原始法线失真导致的“高光僵死”问题，在 Shader 内通过切空间采样重构曲面法线并接入余弦光谱干涉公式。',
      },
      {
        step: '03. Web Audio 空间五声音阶映射与海报合成器',
        actor: 'Agent + Web Audio API',
        detail: '构建双振荡器 Ambient Drone 与泛音拨弦包络，绑定指针加速度触发五声和弦，并实现带参数签章的 Canvas 海报导出。',
      },
    ],
    interactionMethod: '自然语言数学/美学描述驱动 Shader 迭代 + 实时流场参数滑杆调制 + 音画交互体验闭环校准',
    corePrompts: [
      {
        phase: '阶段一：有限差分法线重构与薄膜干涉 GLSL 核心 Prompt',
        prompt:
          '编写一套具有数字艺术馆质感的自定义 GLSL Vertex & Fragment Shader：1) 在细分度为 96 的 IcosahedronGeometry 上使用双层 3D Simplex Noise 结合鼠标引力场 uPointer 进行有机流体顶点位移；2) 必须在顶点着色器中使用切向量有限差分（eps=0.035）重新计算位移后的真实曲面法线，禁止直接使用静态原始 normal；3) 片元着色器基于菲涅尔视角项与位移高度驱动余弦薄膜干涉光谱（Thin-Film Iridescence），叠加双光源 Blinn-Phong 锐利丝绸高光。',
      },
      {
        phase: '阶段二：Web Audio 程序化五声合成与展览海报导出 Prompt',
        prompt:
          '不依赖任何外部 mp3 音频文件，使用原生 Web Audio API 编写 ProceduralAmbientSynth 类：底层用 D3+A3 微失谐双振荡器经低通滤波器营造温暖空间铺底，鼠标移动速度实时调制滤波器截止频率（260Hz-1800Hz），当划动速度超过阈值时按横坐标映射触发 D 大调五声音阶泛音钟声；同时实现「生成展览海报快照」功能，将 WebGL 当前帧与作品标题、Shader 参数自动排版输出为高清 PNG。',
      },
    ],
    humanModificationRatio: {
      aiPercent: 82,
      humanPercent: 18,
      breakdown: [
        {
          category: 'Shader 切空间法线翻转边界修复 (7%)',
          detail:
            '有限差分叉乘在球体极点偶发法线朝内翻转导致局部黑斑；人工增加 dot(displacedNormal, normal) < 0 符号校验予以根治。',
        },
        {
          category: '四套光谱调色盘艺术审美校准 (6%)',
          detail:
            '压低基础漫反射饱和度、抬高菲涅尔边缘虹彩权重，使液态金属与丝绸暗部更具深邃画廊质感而非廉价霓虹高饱和色块。',
        },
        {
          category: '浏览器音频自动播放策略与包络柔化 (5%)',
          detail:
            '处理 AudioContext 首次交互解锁逻辑，将泛音起音时间设为 25ms 线性爬升与 1.65s 指数衰减，彻底消除数字爆音（Click Noise）。',
        },
      ],
    },
    iterations: [
      {
        stage: 'V1',
        label: 'V1 基础球体顶点噪波原型',
        summary: '仅实现顶点位移但沿用原始球面法线，单色漫反射外观呆板。',
        promptExcerpt: '创建一个随时间噪波起伏的 3D 球体网格并响应鼠标位置。',
        aiOutputNotes: '轮廓有起伏，但表面内部高光完全不随波峰变化，像贴了静态阴影的气球（Rubrics 评测 56 分）。',
        humanFixNotes: '敏锐指出顶点着色器位移后必须通过切平面有限差分重算法线。',
        imageUrl: './captures/loom-v1.png',
        rubricScore: 56,
      },
      {
        stage: 'V2',
        label: 'V2 法线重构与双色渐变材质',
        summary: '修复动态曲面法线并加入高度双色混合，立体雕塑感显著增强。',
        promptExcerpt: '用切向量采样重构动态法线，并按凹凸高度混合深蓝与青碧双色。',
        aiOutputNotes: '液体雕塑凹凸光影正确了，但视觉上仍偏常规渐变，缺少惊艳的艺术张力与听觉维度（Rubrics 评测 76 分）。',
        humanFixNotes: '决定引入光学薄膜干涉余弦光谱公式与 Web Audio 五声音阶空间合成器。',
        imageUrl: './captures/loom-v2.png',
        rubricScore: 76,
      },
      {
        stage: 'V3',
        label: 'V3 薄膜干涉虹彩终态 + 空间音律与海报签章',
        summary: '四套画廊级光谱母题、丝滑指针涟漪、五声和弦音画通感与一键数字艺术海报生成。',
        promptExcerpt: '接入 Thin-Film Iridescence 光谱干涉、双高光丝绸反射、五声音阶实时调制与展览海报合成导出。',
        aiOutputNotes: '达到 Awwwards / 数字艺术展级别的视听交互完整度（Rubrics 评测 94 分）。',
        humanFixNotes: '精调阻尼跟随系数与音频包络曲线，确保慢划空灵、快拨清脆。',
        imageUrl: './captures/loom-v3.png',
        rubricScore: 94,
      },
    ],
  },
];

/**
 * 评估专家专项升级数据（对应招聘表「评估专家补充材料」+「Prompt一致性阐述」+「Rubrics评估办法」）
 */
export const EXPERT_UPGRADE_DATA = {
  behindTheScenes:
    '本作品集核心突破在于打通了「自然语言创意 → 领域 Skill 美术契约 → Text-to-3D (Tripo MCP) 跨模态资产 → Three.js/GLSL 复杂环境与可玩机制 → 量化 Rubrics 反哺调优」的闭环。针对 AI 3D 创作最棘手的“外部生成模型与代码程序化环境画风割裂”难题，我提出了【去烘焙光导入 (delight=true) + 包围盒物理尺度归一化 + Three.js 物理材质层二次重映射 + 3:1 冷暖统一戏剧布光】四步融合法，使 AI 生成的星象仪模型与自定义焦散水体浑然一体。',
  portfolioHomepageNote:
    '当前在线交互式作品集网站本身亦由 Vibe Coding 独立构建，采用数字媒体艺术编辑画廊风格，支持实时运行双 WebGL 代表作、实时切换 V1/V2/V3 引擎迭代态、在线查阅自研 Skill 与 Rubrics 量表，并内置防盗用水印与一键打印 PDF 模式。',
  reviewAndDeconstructionExperience: [
    {
      title: 'Text-to-3D 资产生成连贯性与工程可用性拆解',
      points: [
        '烘焙阴影污染识别：多数文生 3D 默认贴图带有假高光/死黑阴影，放入 WebGL 动态光照下会产生双重阴影违和感，评测时需重点核查 Delight 去光纯净度与粗糙度贴图动态范围；',
        '轴心与尺度漂移校准：不同模型输出的 GLB 原点常偏移几何中心且单位不统一（厘米/米混用），评测代码集成能力时必须检查是否包含 Box3 包围盒归一化与地面吸附（min.y = 0）处理；',
        '压缩扩展兼容性：如 Tripo GLB 常采用 EXT_meshopt_compression，若大模型生成加载代码时漏配 MeshoptDecoder 会直接导致运行时崩溃（典型工程评测扣分点）。',
      ],
    },
    {
      title: '大模型生成 WebGL / Three.js 代码的高频缺陷拆解（TA 评测视角）',
      points: [
        '“全员塑料感”与死白过曝：模型常默认输出单一 DirectionalLight + 默认 MeshStandardMaterial(roughness=0.5)，且盲目叠加高强度 UnrealBloomPass 导致画面一片惨白；优秀生成必须区分金属/透射电介质/粗糙漫反射并控制辉光阈值；',
        '顶点着色器法线失配：编写动态波浪或噪声形变 Shader 时，大模型极易只改 gl_Position 而忘记用有限差分重算 vNormal，导致高光静止在原球面上（代表作 02 V1→V2 重点演示了该评测项）；',
        '资源销毁与帧率陷阱：React 组件卸载或切换路由时未 dispose Geometry/Material/WebGLRenderer，或在 useFrame 循环内每帧 new THREE.Vector3() 造成 GC 卡顿。',
      ],
    },
  ],
  promptCoherenceStrategy: [
    {
      pillar: '1. 视觉风格锚点词法（Lexical Style Anchors）',
      desc: '在 Skill 与每轮核心 Prompt 头部锁定精确色值十六进制码、色温比例（3:1 冷暖光比）与材质物理区间（IOR / Metalness / Clearcoat），杜绝跨轮对话“每改一次代码换一种画风”。',
    },
    {
      pillar: '2. 空间坐标与接口契约（Spatial & State Contracts）',
      desc: '预先固定米制坐标锚点（如水面 Y=0、主祭坛半径 R=3.2m、棱镜环半径 R=6.4m）与渲染状态枚举接口，使新增解谜逻辑或更换 GLB 资产时零穿模、零架构重构。',
    },
    {
      pillar: '3. Rubrics 驱动的定向差分迭代（Rubric-Guided Diff Prompting）',
      desc: '拒绝“做得更好看一点”式无效提示词；每轮迭代均先用 5 维 Rubrics 定位失分项（如 CP-2.2 光比不足、CP-4.1 缺少通关反馈），再下发物理参数级定向修正指令。',
    },
  ],
  rubricsMatrix: [
    {
      id: 'CP-1.1',
      dimension: '复杂场景构图与几何层次 (20%)',
      weight: 8,
      checkpointName: '三层立体空间叙事',
      whatToCheck: '检查场景是否同时具备前景动态微粒/配景、中景核心主体与机关、远景环境岛屿/雾效天穹。',
      passCriteria: '包含 >=3 个空间层次且构图饱满；无空旷背景下的孤立单体模型。',
      redlineFail: '仅渲染单个孤立模型漂浮在纯色背景中（直接触发 3D 方向“只看单体不看场景”淘汰红线）。',
      v1Score: 4,
      v3Score: 8,
      maxScore: 8,
      auditNote: 'V1 仅有基础台面；V3 补齐浮空碎岛、公转星轨、焦散水面与 1400 颗萤火微粒，纵深感极强。',
    },
    {
      id: 'CP-1.2',
      dimension: '复杂场景构图与几何层次 (20%)',
      weight: 6,
      checkpointName: '跨资产比例尺与接触面贴合',
      whatToCheck: '检查外部导入 .glb 与程序化几何体的相对比例、轴心落地与穿模/法线翻转情况。',
      passCriteria: 'Box3 自动对齐底座（min.y 贴合祭坛），无悬空、恶性穿模或黑面。',
      redlineFail: '模型加载失败报错、严重穿模遮挡交互主体或比例失真超过 3 倍。',
      v1Score: 5,
      v3Score: 6,
      maxScore: 6,
      auditNote: '通过包围盒自动归一化管道，Tripo 星象仪精准坐落于八角祭坛中心。',
    },
    {
      id: 'CP-1.3',
      dimension: '复杂场景构图与几何层次 (20%)',
      weight: 6,
      checkpointName: '动态环境生命力',
      whatToCheck: '检查是否存在持续平滑运行的动态细节（水波、星环公转、粒子漂浮、能量脉动）。',
      passCriteria: '至少存在 2 类不同频率的自然动态元素，无僵硬卡顿。',
      redlineFail: '全场完全静止如死物截图。',
      v1Score: 2,
      v3Score: 6,
      maxScore: 6,
      auditNote: 'V3 同时具备星轨双轴公转、GLSL 水波焦散流动、浮岛微幅呼吸与萤火上升流。',
    },
    {
      id: 'CP-2.1',
      dimension: 'PBR 材质与光影艺术性 (25%)',
      weight: 10,
      checkpointName: '多材质物理通道区分度',
      whatToCheck: '旋转视角检验金属高光、光学玻璃透射折射、粗糙玄武岩与水体菲涅尔反射的质感差异。',
      passCriteria: '清晰呈现 >=3 类高区分度物理材质，且支持白模/线框/PBR 通道检视更佳。',
      redlineFail: '全场单一默认塑料漫反射材质，无粗糙度/金属度变化。',
      v1Score: 2,
      v3Score: 10,
      maxScore: 10,
      auditNote: 'V3 涵盖清漆古铜、IOR 1.52 透射水晶、风化玄武岩与自定义焦散水体，并内置四态 TA 检视实验室。',
    },
    {
      id: 'CP-2.2',
      dimension: 'PBR 材质与光影艺术性 (25%)',
      weight: 9,
      checkpointName: '戏剧化布光、光比与阴影质量',
      whatToCheck: '检查主辅光冷暖对比、受光/背光体积塑造及 PCF 柔和阴影投射。',
      passCriteria: '受光层次分明，暗部有环境补光细节不死黑，亮部无死白过曝。',
      redlineFail: '仅单一过曝 AmbientLight 导致画面无立体体积感，或漆黑一片看不清结构。',
      v1Score: 4,
      v3Score: 9,
      maxScore: 9,
      auditNote: 'V3 预设晨曦/正午/极夜三套三点戏剧布光，3:1 冷暖光比将雕塑体积感拉满。',
    },
    {
      id: 'CP-2.3',
      dimension: 'PBR 材质与光影艺术性 (25%)',
      weight: 6,
      checkpointName: '后处理辉光控制与大气色调',
      whatToCheck: '检查指数雾效过渡与 UnrealBloomPass 阈值控制。',
      passCriteria: '辉光仅在能量晶核与激光束处柔和晕染，UI 与普通岩面清晰锐利。',
      redlineFail: '全屏泛白刺眼过曝。',
      v1Score: 2,
      v3Score: 5,
      maxScore: 6,
      auditNote: '精细收紧 Bloom threshold 至 0.78，保留暗调电影质感（留 1 分余量给屏幕空间反射 SSR 扩展）。',
    },
    {
      id: 'CP-3.1',
      dimension: 'Prompt 遵循与风格一致性 (20%)',
      weight: 10,
      checkpointName: '跨模态资产美学统一性',
      whatToCheck: '核验 Tripo 模型、程序化建筑、粒子色系与 HUD 界面是否归属同一视觉世界观。',
      passCriteria: '色彩与材质语言高度统一，无外部模型“硬贴图”割裂感。',
      redlineFail: '写实照片贴图与低多边形卡通色块混乱拼凑。',
      v1Score: 6,
      v3Score: 10,
      maxScore: 10,
      auditNote: 'web3d-art-director Skill 的色板锚点与二次材质增强消除了跨模型融合断层。',
    },
    {
      id: 'CP-3.2',
      dimension: 'Prompt 遵循与风格一致性 (20%)',
      weight: 10,
      checkpointName: '多轮迭代演进连贯性',
      whatToCheck: '审查 V1→V2→V3 Prompt 链路是否具备清晰的增量架构与问题修复闭环。',
      passCriteria: '每轮变更目标可追溯、架构平稳演进无推翻重来。',
      redlineFail: '提示词前后矛盾或无法说明 AI 与人工各自的贡献边界。',
      v1Score: 7,
      v3Score: 10,
      maxScore: 10,
      auditNote: '完整留存三阶段代码态切换与同机位对比截图，因果归因一目了然。',
    },
    {
      id: 'CP-4.1',
      dimension: '交互可玩性与镜头语言 (20%)',
      weight: 12,
      checkpointName: '可玩核心循环闭环（Game 跨界指标）',
      whatToCheck: '亲自操作场景机关，检查是否具备明确目标、实时操作反馈与通关状态蜕变。',
      passCriteria: '操作响应灵敏，完成目标后触发显著的全局视觉/音频正向奖励。',
      redlineFail: '仅有静态场景旋转浏览，无任何可玩交互机制（触发 Game 方向淘汰红线）。',
      v1Score: 4,
      v3Score: 12,
      maxScore: 12,
      auditNote: 'V3 棱镜旋转导光解谜逻辑清晰，汇聚三束激光唤醒星象仪时的流光波纹极具成就感。',
    },
    {
      id: 'CP-4.2',
      dimension: '交互可玩性与镜头语言 (20%)',
      weight: 8,
      checkpointName: '电影机位插值与操控阻尼手感',
      whatToCheck: '拖拽旋转缩放视角并点击预设镜头按钮，检查惯性阻尼与防穿地限制。',
      passCriteria: '阻尼顺滑自然，极角受限不穿帮，预设机位平滑运镜过渡。',
      redlineFail: '视角失控穿入地下或切换机位生硬瞬移眩晕。',
      v1Score: 5,
      v3Score: 7,
      maxScore: 8,
      auditNote: '配置 4 组平滑插值电影镜头与自动巡航漫游开关，极角严格锁定在水面之上。',
    },
    {
      id: 'CP-5.1',
      dimension: '渲染性能与工程健壮性 (15%)',
      weight: 15,
      checkpointName: '零运行时报错、帧率与资源释放',
      whatToCheck: '检查 Console 错误日志、持续帧率表现、窗口自适应缩放与组件卸载清理。',
      passCriteria: '0 Error，桌面端稳定流畅运行，路由切换无 WebGL 内存泄漏。',
      redlineFail: '白屏崩溃、Shader 编译失败或严重卡顿低于 20 FPS。',
      v1Score: 11,
      v3Score: 12,
      maxScore: 15,
      auditNote: 'GPU Instancing 控制 DrawCall，路由切换完整执行 geometry/material/renderer dispose。',
    },
  ] as RubricCheckpoint[],
  sampleBenchmarkTask: {
    taskTitle: '【3D Vibe Coding 赛题设计样卷】微缩机械温室：昼夜光能培育箱交互场景',
    scenarioDesc:
      '考察模型在「多材质玻璃/金属建筑结构 + 动态植物生长反馈 + 昼夜环境光影切换」复合场景下的代码生成与空间审美能力。',
    standardPrompt:
      '请使用 Three.js 构建一个可交互的「维多利亚风格微缩黄铜玻璃生态温室」3D 网页应用：1) 主体为八角穹顶铸铁玻璃花房（需体现玻璃半透明高光反射与铸铁框架金属质感），内部错落排布中央喷泉水池与 5 株奇幻发光植物；2) 提供「白昼晴空 / 黄昏暖阳 / 静谧萤夜」昼夜时间滑杆，联动改变太阳光高度角、色温、阴影长度及室内夜光植物自发光强度；3) 可玩交互：点击开启穹顶聚光镜为休眠花苞充能，使花苞逐级舒展绽放并释放花粉微粒。',
    companionAssetPack: [
      'hero_flora_bud.glb（去烘焙光 PBR 奇幻花苞基础模型，面数 <= 25k，原点位于根部中心）',
      'reference_palette.png（铸铁深灰 #1F242D / 暖阳金 #F5B971 / 夜光幽蓝 #5CE1E6 标准色卡）',
      'env_studio_soft_1k.hdr（轻量环境反射贴图，用于验证玻璃与金属 PBR 反射准确性）',
    ],
    keyPassGates: [
      '玻璃穹顶不可遮挡内部植物渲染（必须正确处理 transparent 深度排序或 physical transmission）；',
      '昼夜滑杆拖动时太阳角度、色温与室内夜光自发光必须平滑连续联动，无闪烁跳变；',
      '花苞充能绽放必须具备可见的几何缩放/形态展开与粒子反馈闭环。',
    ],
  },
};
