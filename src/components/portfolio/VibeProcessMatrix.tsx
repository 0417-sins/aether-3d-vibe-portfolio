import React, { useState } from 'react';
import { CREATOR_PROFILE, WorkPortfolioItem } from '../../config/portfolioData';

interface VibeProcessMatrixProps {
  work: WorkPortfolioItem;
  onOpenFullscreen: (workId: WorkPortfolioItem['id']) => void;
}

const SKILL_PREVIEW_SNIPPETS = {
  artDirector: `# .agents/skills/web3d-art-director/SKILL.md（核心节选）
## 1. 视觉风格锚点契约 (Style Anchor Contract)
- 3:1 冷暖戏剧光比：深空靛蓝 #070B19 (60%) / 古法鎏金黄铜 #D4AF37 (25%) / 琉璃青碧 #4FFFB0 (15%)
- 外部 .glb 资产归一化：Box3.setFromObject 自动居中缩放，底部 min.y = 0 贴地吸附，注入 MeshoptDecoder

## 2. 三层立体空间构图法则（严禁孤立单体白模）
- 前景微粒引导层 (1400+ GPU Particles) + 中景 Tripo 核心遗迹与交互机关 + 远景浮空碎岛与指数雾

## 3. PBR 物理材质阶梯与内置 TA 检视实验室
- 区分清漆金属 (clearcoat: 0.38)、光学透射琉璃 (transmission: 0.90, ior: 1.52) 与自定义 GLSL 水体焦散
- 强制暴露 Wireframe / Clay AO / Raw AI Base / Art-Directed PBR 四种实时检视通道`,
  rubricsEvaluator: `# .agents/skills/vibe-3d-rubrics-evaluator/SKILL.md（核心节选）
## 五维十五项量化评测标准（总分 100，>=75 通过，含一票否决红线）
1. 复杂场景空间构图与几何完整性 (20%) — 检查三层景别、包围盒贴合度与动态生命力（仅孤立单体直接判 Fail）
2. PBR 材质探索与光影艺术表现 (25%) — 检查 >=3 类物理材质区分度、主辅冷暖光比与 Bloom 过曝抑制
3. Prompt 连贯性与跨资产风格一致性 (20%) — 检查多轮对话指令遵循率与 Text-to-3D 跨模态融合统一性
4. 核心交互可玩性与电影镜头语言 (20%) — 检查“输入→实时反馈→状态蜕变”可玩闭环与相机极角阻尼
5. 实时渲染性能与工程健壮性 (15%) — 检查 0 Console/Shader Error、60fps 帧率稳定性与显存释放`,
};

export const VibeProcessMatrix: React.FC<VibeProcessMatrixProps> = ({
  work,
  onOpenFullscreen,
}) => {
  const [activeSkillTab, setActiveSkillTab] = useState<'artDirector' | 'rubricsEvaluator'>('artDirector');
  const [copiedHint, setCopiedHint] = useState<string>('');

  const copyPromptText = (text: string, label: string) => {
    void navigator.clipboard?.writeText(text);
    setCopiedHint(label);
    window.setTimeout(() => setCopiedHint(''), 2000);
  };

  return (
    <section id="nine-fields-section">
      <div className="section-header">
        <div>
          <div className="section-kicker">RECRUITMENT RUBRIC ALIGNMENT · 9 MANDATORY FIELDS</div>
          <h2 className="section-title">
            《{work.title}》— 报名表 9 大必填字段全景拆解
          </h2>
        </div>
        <p className="section-desc">
          严格一一对应项目人员画像表中的「代表作品（3项）+ Vibe Coding 过程（6项）」，完整披露模型、Agent、自研 Skill、核心 Prompt 与数媒人工精修占比。
        </p>
      </div>

      <div className="nine-fields-grid">
        {/* 字段 01：作品名称与简介 */}
        <div className="field-card">
          <span className="field-index">必填字段 01 · 代表作品 / 作品名称与简介</span>
          <h3 className="field-name">{work.title}</h3>
          <p className="field-body">{work.briefAndHighlights}</p>
          <ul style={{ paddingLeft: '1.1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            {work.highlightsList.map((hl, i) => (
              <li key={i} style={{ marginBottom: '0.32rem' }}>
                {hl}
              </li>
            ))}
          </ul>
        </div>

        {/* 字段 02 & 03：作品/仓库链接 + 作品附件材料 */}
        <div className="field-card">
          <span className="field-index">必填字段 02 & 03 · 作品/仓库链接与附件材料</span>
          <h3 className="field-name">在线独立体验入口、源码仓库与实机截图集</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', fontSize: '0.83rem' }}>
            <div>
              <strong style={{ color: 'var(--accent-cyan)' }}>独立全屏在线体验链接：</strong>
              <div style={{ marginTop: '0.28rem' }}>
                <button
                  type="button"
                  className="hud-btn active"
                  onClick={() => onOpenFullscreen(work.id)}
                >
                  ↗ 打开《{work.title}》独立全屏试玩页 ({work.liveRouteHash})
                </button>
              </div>
            </div>
            <div>
              <strong style={{ color: 'var(--accent-gold-bright)' }}>作品集公网主页 & GitHub 仓库：</strong>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.76rem',
                  color: 'var(--text-secondary)',
                  marginTop: '0.2rem',
                }}
              >
                <div>Portfolio: {CREATOR_PROFILE.onlinePortfolioUrl}{work.liveRouteHash}</div>
                <div>GitHub: {CREATOR_PROFILE.githubRepoUrl} ({work.repoUrlPlaceholder})</div>
              </div>
            </div>
            <div>
              <strong style={{ color: 'var(--text-primary)' }}>配套附件材料清单：</strong>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                已内置 V1 / V2 / V3 三阶段同机位高清实机截图（位于 <code>public/captures/</code>）、完整对话与迭代归档（<code>vibe-logs/</code>）及右上角一键打印导出的离线 PDF 作品集。
              </p>
            </div>
          </div>
        </div>

        {/* 字段 04 & 05：使用的模型 + 使用的工具/Agent/软件 */}
        <div className="field-card">
          <span className="field-index">必填字段 04 & 05 · 使用的模型、工具 / Agent / 软件</span>
          <h3 className="field-name">跨模态模型栈与 Agent 协同工具链</h3>
          <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--accent-cyan)' }}>底层大模型与生成模型：</strong>
            <p style={{ marginTop: '0.2rem', marginBottom: '0.65rem' }}>{work.modelsUsed}</p>
            <strong style={{ color: 'var(--accent-gold-bright)' }}>使用的 Agent / MCP / 软件栈：</strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.42rem', marginTop: '0.45rem' }}>
              {work.toolsAndAgents.map((tool) => (
                <span key={tool} className="badge">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* 字段 07：交互方式 */}
        <div className="field-card">
          <span className="field-index">必填字段 07 · Vibe Coding 交互方式</span>
          <h3 className="field-name">多轮指令驱动 + MCP 直连 + 视觉检视器闭环</h3>
          <p className="field-body">{work.interactionMethod}</p>
          <div
            style={{
              marginTop: '0.4rem',
              padding: '0.75rem 0.9rem',
              borderRadius: '10px',
              background: 'rgba(79, 255, 176, 0.06)',
              border: '1px solid rgba(79, 255, 176, 0.2)',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
            }}
          >
            <strong style={{ color: 'var(--accent-cyan)' }}>差异化工作流亮点：</strong>
            并非盲目靠文字猜画面，而是在首轮即要求 AI 暴露 <strong>TA 材质与光影检视器（Inspector）</strong>，通过观察白模光比与线框密度精准反哺下一轮物理参数 Prompt。
          </div>
        </div>
      </div>

      {/* 字段 06：Vibe Coding 产出流程与自研 Skill 架构详解（通栏重点展示） */}
      <div className="glass-panel" style={{ marginTop: '1.2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.8rem' }}>
          <div>
            <span className="field-index">必填字段 06 · VIBE CODING 产出流程与自研 SKILL 说明（核心考察项）</span>
            <h3 style={{ fontSize: '1.18rem', fontWeight: 600, marginTop: '0.2rem' }}>
              端到端四步产出管线 & 自研双 Skill 架构源码
            </h3>
          </div>
          <div className="hud-btn-row no-print">
            <button
              type="button"
              className={`hud-btn ${activeSkillTab === 'artDirector' ? 'active' : ''}`}
              onClick={() => setActiveSkillTab('artDirector')}
            >
              检视 Skill 1: web3d-art-director
            </button>
            <button
              type="button"
              className={`hud-btn ${activeSkillTab === 'rubricsEvaluator' ? 'active' : ''}`}
              onClick={() => setActiveSkillTab('rubricsEvaluator')}
            >
              检视 Skill 2: vibe-3d-rubrics-evaluator
            </button>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '0.9rem',
            margin: '1rem 0 1.15rem',
          }}
        >
          {work.skillWorkflowSteps.map((s) => (
            <div
              key={s.step}
              style={{
                padding: '0.95rem 1rem',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.73rem',
                  color: 'var(--accent-cyan)',
                  marginBottom: '0.25rem',
                }}
              >
                {s.actor}
              </div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                {s.step}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{s.detail}</div>
            </div>
          ))}
        </div>

        <div className="code-block">{SKILL_PREVIEW_SNIPPETS[activeSkillTab]}</div>
      </div>

      {/* 字段 08 & 09：核心 Prompt 与交互记录 + 人工修改程度与说明 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
          gap: '1.2rem',
          marginTop: '1.2rem',
        }}
      >
        {/* 字段 08 */}
        <div className="glass-panel">
          <span className="field-index">必填字段 08 · 核心 PROMPT 与交互记录归档</span>
          <h3 style={{ fontSize: '1.12rem', fontWeight: 600, margin: '0.25rem 0 0.85rem' }}>
            多轮递进核心指令链（附 <code>vibe-logs/</code> 完整归档）
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {work.corePrompts.map((cp) => (
              <div key={cp.phase}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.32rem',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: 'var(--accent-gold-bright)',
                    }}
                  >
                    {cp.phase}
                  </span>
                  <button
                    type="button"
                    className="hud-btn no-print"
                    style={{ padding: '0.18rem 0.52rem', fontSize: '0.7rem' }}
                    onClick={() => copyPromptText(cp.prompt, cp.phase)}
                  >
                    {copiedHint === cp.phase ? '已复制 ✓' : '复制 Prompt'}
                  </button>
                </div>
                <div className="code-block" style={{ fontSize: '0.74rem' }}>
                  {cp.prompt}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 字段 09 */}
        <div className="glass-panel">
          <span className="field-index">必填字段 09 · 人工修改程度与数媒专业精修说明</span>
          <h3 style={{ fontSize: '1.12rem', fontWeight: 600, margin: '0.25rem 0 0.85rem' }}>
            AI 生产力与数字媒体艺术导演介入配比
          </h3>

          {/* 可视化双色进度条 */}
          <div style={{ marginBottom: '1.1rem' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                marginBottom: '0.4rem',
              }}
            >
              <span style={{ color: 'var(--accent-sky)' }}>
                AI 生成代码与资产：{work.humanModificationRatio.aiPercent}%
              </span>
              <span style={{ color: 'var(--accent-gold-bright)' }}>
                人工美术把控与精修：{work.humanModificationRatio.humanPercent}%
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                height: '12px',
                borderRadius: '999px',
                overflow: 'hidden',
                background: 'rgba(255,255,255,0.06)',
              }}
            >
              <div
                style={{
                  width: `${work.humanModificationRatio.aiPercent}%`,
                  background: 'linear-gradient(90deg, #38bdf8, #4fffb0)',
                }}
              />
              <div
                style={{
                  width: `${work.humanModificationRatio.humanPercent}%`,
                  background: 'linear-gradient(90deg, #d8b258, #f59e0b)',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {work.humanModificationRatio.breakdown.map((item) => (
              <div
                key={item.category}
                style={{
                  padding: '0.82rem 0.95rem',
                  borderRadius: '12px',
                  background: 'rgba(216, 178, 88, 0.06)',
                  border: '1px solid rgba(216, 178, 88, 0.22)',
                }}
              >
                <div
                  style={{
                    fontSize: '0.84rem',
                    fontWeight: 600,
                    color: 'var(--accent-gold-bright)',
                    marginBottom: '0.22rem',
                  }}
                >
                  {item.category}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
