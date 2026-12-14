# AETHER.LAB — 3D & Creative Vibe Coding Portfolio

面向 **Creative Coding (Vibe Coding) — 3D 主方向 × Creative Web / Playable Demo 跨界** 与 **生成模型评估专家** 打造的全栈交互式作品集仓库。

## 核心架构与作品矩阵

1. **自研双 Skill 体系 (`.agents/skills/`)**
   - `web3d-art-director/SKILL.md`：Web3D 复杂场景美术导演协议（3:1 冷暖戏剧光比、三层空间构图法则、Text-to-3D `.glb` 包围盒归一化与内置四态 TA 材质光影检视器规范）。
   - `vibe-3d-rubrics-evaluator/SKILL.md`：5 维 15 项可量化生成质量 Rubrics 评测标准与红线门禁。
2. **代表作 01：《琉璃幻境：浮空星象仪与生态光影沙盒》(Lumina Sanctuary)**
   - 跨模态融合 **Tripo 3D HD v3.1** 去烘焙光 PBR 星象仪资产（`public/models/astrolabe_core.glb`）与 **Three.js + 自定义 GLSL 细胞焦散折射水体**；
   - 内置 **TA 材质与光影对比实验室**（精修 PBR / 素描白模 Clay / 拓扑线框 / AI 直出对照 + 极夜/晨曦/正午三套戏剧布光）；
   - 完整可玩解谜闭环：旋转 3 座光学透射琉璃导光棱镜汇聚折射激光唤醒中央星象核心，并支持实时切换 `V1 → V2 → V3` 真实迭代引擎态。
3. **代表作 02：《声波织物：生成式虹彩流体与空间音律画布》(Chrono Loom)**
   - 自定义 GLSL 3D Simplex 噪声流场 + 切空间有限差分动态曲面法线重构 + 薄膜干涉光谱着色器（Thin-Film Iridescence）；
   - 零外部音频依赖的原生 `Web Audio API` D 大调五声音阶空间合成器，支持一键导出 1600×1000 数字艺术展览签章海报。
4. **过程复盘与投递材料包**
   - `vibe-logs/`：两件代表作从 V1 到 V3 的完整 Prompt、跨模态参数与人工美术精修归档；
   - `submission-kit/`：报名表 9+3 全字段标准填表手册、评估专家赛题与 Rubrics 设计样卷、数媒背景简历对齐与访谈话术指南。

## 本地运行与一键在线部署

```bash
# 安装依赖
npm install

# 启动本地预览 (http://localhost:5173)
npm run dev

# 构建静态生产包 (dist/)
npm run build
```

### 部署至 GitHub Pages 生成公网链接
1. 在 GitHub 新建公开仓库并将本目录推送至 `main` 分支（注意 `.gitignore` 已自动排除本地 `实习信息/` 隐私文件夹）；
2. 进入 GitHub 仓库 `Settings -> Pages -> Build and deployment`，将 `Source` 选为 **GitHub Actions**；
3. `.github/workflows/deploy-pages.yml` 将自动完成构建并发布公网可访问链接。
