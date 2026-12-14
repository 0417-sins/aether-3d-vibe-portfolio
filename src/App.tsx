import React, { useEffect, useState } from 'react';
import { CREATOR_PROFILE, WORKS_DATA, WorkPortfolioItem } from './config/portfolioData';
import { LuminaSanctuaryView } from './works/lumina-sanctuary/LuminaSanctuaryView';
import { ChronoLoomView } from './works/chrono-loom/ChronoLoomView';
import { IterationCompareSlider } from './components/portfolio/IterationCompareSlider';
import { VibeProcessMatrix } from './components/portfolio/VibeProcessMatrix';
import { ExpertRubricsEvaluator } from './components/portfolio/ExpertRubricsEvaluator';

type RouteMode = 'hub' | 'work-lumina' | 'work-loom';

function parseHashRoute(hash: string): RouteMode {
  if (hash.startsWith('#/work/lumina-sanctuary')) return 'work-lumina';
  if (hash.startsWith('#/work/chrono-loom')) return 'work-loom';
  return 'hub';
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteMode>(() => parseHashRoute(window.location.hash));
  const [selectedWorkId, setSelectedWorkId] = useState<WorkPortfolioItem['id']>('lumina-sanctuary');
  const [watermarkOn, setWatermarkOn] = useState<boolean>(false);

  // 检查是否处于纯净快照采集模式 (?capture=lumina-v1 / lumina-v2 / lumina-v3 / loom-v1 / loom-v2 / loom-v3)
  const searchParams = new URLSearchParams(window.location.search);
  const captureMode = searchParams.get('capture');
  const [captureSaved, setCaptureSaved] = useState<string>('');

  useEffect(() => {
    if (!captureMode) return;
    const timer = window.setTimeout(async () => {
      const canvas = document.querySelector('canvas');
      if (!canvas) return;
      try {
        const dataUrl = canvas.toDataURL('image/png');
        const resp = await fetch('/__dev_capture', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: `${captureMode}.png`, dataUrl }),
        });
        if (resp.ok) {
          setCaptureSaved(`${captureMode}.png`);
        }
      } catch {
        // ignore in static production
      }
    }, 1700);
    return () => window.clearTimeout(timer);
  }, [captureMode]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (captureMode) {
    if (captureMode.startsWith('lumina-')) {
      const st = captureMode.endsWith('v1') ? 'V1' : captureMode.endsWith('v2') ? 'V2' : 'V3';
      return (
        <div
          data-capture-saved={captureSaved}
          style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}
        >
          <LuminaSanctuaryView
            fullscreen
            initialStage={st}
            initialSolved={st === 'V3'}
            hideHudForCapture
          />
        </div>
      );
    }
    if (captureMode.startsWith('loom-')) {
      const st = captureMode.endsWith('v1') ? 'V1' : captureMode.endsWith('v2') ? 'V2' : 'V3';
      return (
        <div
          data-capture-saved={captureSaved}
          style={{ width: '100vw', height: '100vh', overflow: 'hidden' }}
        >
          <ChronoLoomView fullscreen initialStage={st} hideHudForCapture />
        </div>
      );
    }
  }

  const navigateTo = (target: RouteMode) => {
    if (target === 'hub') {
      window.location.hash = '#/';
    } else if (target === 'work-lumina') {
      window.location.hash = '#/work/lumina-sanctuary';
    } else {
      window.location.hash = '#/work/chrono-loom';
    }
  };

  const activeWork = WORKS_DATA.find((w) => w.id === selectedWorkId) || WORKS_DATA[0];

  return (
    <>
      {watermarkOn && <div className="watermark-layer" />}

      {/* 顶部全局导航栏 */}
      <header className="top-nav">
        <div
          className="brand-mark"
          style={{ cursor: 'pointer' }}
          onClick={() => navigateTo('hub')}
        >
          <span className="brand-orb" />
          <span className="brand-title">{CREATOR_PROFILE.codename}</span>
          <span className="brand-sub">3D & Creative Vibe Coding Portfolio</span>
        </div>

        <nav className="nav-links no-print">
          <button
            type="button"
            className={`nav-pill ${route === 'hub' ? 'active' : ''}`}
            onClick={() => navigateTo('hub')}
          >
            作品集总览 & 9+3 复盘
          </button>
          <button
            type="button"
            className={`nav-pill ${route === 'work-lumina' ? 'active' : ''}`}
            onClick={() => navigateTo('work-lumina')}
          >
            全屏试玩 01 · 琉璃幻境 (3D+解谜)
          </button>
          <button
            type="button"
            className={`nav-pill ${route === 'work-loom' ? 'active' : ''}`}
            onClick={() => navigateTo('work-loom')}
          >
            全屏试玩 02 · 声波织物 (GLSL音画)
          </button>
          <button
            type="button"
            className={`nav-pill ${watermarkOn ? 'gold-outline' : ''}`}
            onClick={() => setWatermarkOn((v) => !v)}
          >
            {watermarkOn ? '防盗水印：已开启' : '防盗水印：关'}
          </button>
          <button
            type="button"
            className="nav-pill gold-outline"
            onClick={() => window.print()}
          >
            ⎙ 导出 PDF 作品集
          </button>
        </nav>
      </header>

      {/* 独立全屏代表作路由（可直接作为单作品链接填入报名表） */}
      {route === 'work-lumina' && (
        <main style={{ padding: '0.6rem 1rem 1rem' }}>
          <LuminaSanctuaryView fullscreen />
        </main>
      )}

      {route === 'work-loom' && (
        <main style={{ padding: '0.6rem 1rem 1rem' }}>
          <ChronoLoomView fullscreen />
        </main>
      )}

      {/* 作品集主场（个人主页 + 实时交互画布 + V1-V3 对比滑块 + 9大必填项 + 评估专家 Rubrics） */}
      {route === 'hub' && (
        <main className="page-container">
          {/* Hero 个人定位与画像强匹配首屏 */}
          <section className="hero-section">
            <div className="eyebrow-row">
              <span className="badge cyan">主申报方向：3D 复杂场景与材质光影探索</span>
              <span className="badge gold">跨界能力信号：Creative Web 生成式视觉 × Game 可玩解谜 Demo</span>
              <span className="badge">目标定位：{CREATOR_PROFILE.targetTier}</span>
            </div>

            <h1 className="hero-headline">
              以数字媒体艺术光影直觉驾驭 <span className="highlight">3D Vibe Coding</span>，<br />
              用自研 Skill 与量化 Rubrics 定义生成式三维品质标杆
            </h1>

            <p className="hero-lead">{CREATOR_PROFILE.bioSummary}</p>

            <div className="hero-metrics-grid">
              <div className="metric-card">
                <div className="metric-value">2 Custom Skills</div>
                <div className="metric-label">
                  自研 <code>web3d-art-director</code> 美术导演与 <code>vibe-3d-rubrics-evaluator</code> 评测规范
                </div>
              </div>
              <div className="metric-card">
                <div className="metric-value">Tripo 3D + GLSL</div>
                <div className="metric-label">
                  跨模态去烘焙光 PBR 资产融合、自定义水体焦散与薄膜干涉虹彩着色器
                </div>
              </div>
              <div className="metric-card">
                <div className="metric-value">V1 → V2 → V3</div>
                <div className="metric-label">
                  100% 真实三阶段引擎实时切换、同机位前后对比滑块与完整 Prompt 交互日志
                </div>
              </div>
              <div className="metric-card">
                <div className="metric-value">52 → 95 / 100</div>
                <div className="metric-label">
                  5 维量化 Rubrics 实测评分跃迁（附 78% AI 生成 + 22% 数媒人工精修拆解）
                </div>
              </div>
            </div>
          </section>

          {/* 双代表作切换与实时 WebGL 交互舞台 */}
          <section id="interactive-showcase">
            <div className="section-header" style={{ marginTop: '1rem' }}>
              <div>
                <div className="section-kicker">LIVE INTERACTIVE REPRESENTATIVE WORKS</div>
                <h2 className="section-title">双代表作实时交互展厅（点击下方标签切换作品）</h2>
              </div>

              <div className="hud-btn-row no-print">
                {WORKS_DATA.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    className={`nav-pill ${
                      selectedWorkId === w.id ? 'active' : 'gold-outline'
                    }`}
                    onClick={() => setSelectedWorkId(w.id)}
                  >
                    {w.id === 'lumina-sanctuary'
                      ? '代表作 01 · 琉璃幻境 (3D主方向 + 可玩解谜)'
                      : '代表作 02 · 声波织物 (Creative Web 流体音画)'}
                  </button>
                ))}
              </div>
            </div>

            {/* 当前选中作品题头摘要栏 */}
            <div
              className="glass-panel"
              style={{
                marginBottom: '1rem',
                padding: '1.1rem 1.4rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.8rem',
              }}
            >
              <div>
                <div className="field-index">{activeWork.indexLabel}</div>
                <div style={{ fontSize: '1.24rem', fontWeight: 600 }}>
                  {activeWork.title}{' '}
                  <span
                    style={{
                      fontSize: '0.88rem',
                      fontWeight: 400,
                      color: 'var(--text-muted)',
                    }}
                  >
                    ({activeWork.enTitle})
                  </span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <span className="badge cyan">{activeWork.trackBadge}</span>
                <button
                  type="button"
                  className="hud-btn gold-active no-print"
                  onClick={() =>
                    navigateTo(
                      activeWork.id === 'lumina-sanctuary' ? 'work-lumina' : 'work-loom'
                    )
                  }
                >
                  ↗ 独立全屏沉浸体验
                </button>
              </div>
            </div>

            {/* 实时运行 WebGL 舞台 */}
            {selectedWorkId === 'lumina-sanctuary' ? (
              <LuminaSanctuaryView key="hub-lumina" />
            ) : (
              <ChronoLoomView key="hub-loom" />
            )}

            {/* V1 -> V2 -> V3 同机位交互式拖拽对比滑块与时间线 */}
            <IterationCompareSlider
              key={`slider-${activeWork.id}`}
              iterations={activeWork.iterations}
              workTitle={activeWork.title}
            />
          </section>

          {/* 报名表 9 大必填字段全景拆解 + 自研双 Skill 检视器 */}
          <VibeProcessMatrix
            work={activeWork}
            onOpenFullscreen={(id) =>
              navigateTo(id === 'lumina-sanctuary' ? 'work-lumina' : 'work-loom')
            }
          />

          {/* 评估专家升级专项：跨模态一致性阐述 + 5维 Rubrics 评测矩阵 + 赛题设计样卷 */}
          <ExpertRubricsEvaluator />

          <footer
            style={{
              marginTop: '3.5rem',
              paddingTop: '1.6rem',
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.8rem',
              fontSize: '0.8rem',
              color: 'var(--text-muted)',
            }}
          >
            <span>
              {CREATOR_PROFILE.codename} · 数字媒体艺术 × 3D Creative Vibe Coding Portfolio
            </span>
            <span>
              Built with Google Antigravity Agent · Custom Skills · Tripo 3D MCP · Three.js & GLSL
            </span>
          </footer>
        </main>
      )}
    </>
  );
};
