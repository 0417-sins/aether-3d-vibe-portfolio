import React, { useRef, useState } from 'react';
import { IterationSnapshot } from '../../config/portfolioData';

interface IterationCompareSliderProps {
  iterations: IterationSnapshot[];
  workTitle: string;
}

export const IterationCompareSlider: React.FC<IterationCompareSliderProps> = ({
  iterations,
  workTitle,
}) => {
  const [sliderPercent, setSliderPercent] = useState<number>(50);
  const [leftStageIdx, setLeftStageIdx] = useState<number>(0); // 默认 V1 vs V3
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<boolean>(false);

  const leftSnap = iterations[leftStageIdx] || iterations[0];
  const rightSnap = iterations[2] || iterations[iterations.length - 1];

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPercent(Math.min(96, Math.max(4, pct)));
  };

  return (
    <div className="glass-panel" style={{ marginTop: '1.4rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.8rem',
          marginBottom: '1rem',
        }}
      >
        <div>
          <div className="section-kicker">AUTHENTIC VIBE CODING ITERATION EVIDENCE</div>
          <h3 style={{ fontSize: '1.22rem', fontWeight: 600 }}>
            {workTitle} — 真实迭代同机位视觉演进对比 ({leftSnap.stage} → {rightSnap.stage})
          </h3>
        </div>

        <div className="hud-btn-row no-print">
          <button
            type="button"
            className={`hud-btn ${leftStageIdx === 0 ? 'active' : ''}`}
            onClick={() => setLeftStageIdx(0)}
          >
            对比 V1 初版原型 vs V3 精修终版
          </button>
          <button
            type="button"
            className={`hud-btn ${leftStageIdx === 1 ? 'active' : ''}`}
            onClick={() => setLeftStageIdx(1)}
          >
            对比 V2 直出资产 vs V3 精修终版
          </button>
        </div>
      </div>

      {/* 交互式拖拽前后对比画幅 */}
      <div
        ref={containerRef}
        className="compare-container"
        onPointerDown={(e) => {
          draggingRef.current = true;
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (draggingRef.current) {
            updateFromClientX(e.clientX);
          }
        }}
        onPointerUp={() => {
          draggingRef.current = false;
        }}
        onPointerLeave={() => {
          draggingRef.current = false;
        }}
        style={{ cursor: 'ew-resize' }}
      >
        {/* 底层右侧：V3 美术导演精修终态 */}
        <img
          src={rightSnap.imageUrl}
          alt={rightSnap.label}
          className="compare-img"
          draggable={false}
        />

        {/* 顶层左侧裁剪：V1 或 V2 对照态 */}
        <img
          src={leftSnap.imageUrl}
          alt={leftSnap.label}
          className="compare-img"
          draggable={false}
          style={{
            clipPath: `inset(0 ${100 - sliderPercent}% 0 0)`,
          }}
        />

        {/* 左右角标 */}
        <div
          className="badge"
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            zIndex: 12,
            background: 'rgba(6, 10, 22, 0.86)',
          }}
        >
          BEFORE · {leftSnap.label}（Rubrics: {leftSnap.rubricScore}分）
        </div>

        <div
          className="badge cyan"
          style={{
            position: 'absolute',
            top: 14,
            right: 14,
            zIndex: 12,
            background: 'rgba(6, 10, 22, 0.86)',
          }}
        >
          AFTER · {rightSnap.label}（Rubrics: {rightSnap.rubricScore}分）
        </div>

        {/* 分割滑杆线 */}
        <div className="compare-divider" style={{ left: `${sliderPercent}%` }}>
          <div className="compare-handle">⇄</div>
        </div>
      </div>

      {/* 三阶段演进时间线卡片 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1rem',
          marginTop: '1.25rem',
        }}
      >
        {iterations.map((it) => (
          <div
            key={it.stage}
            className="field-card"
            style={{
              borderColor:
                it.stage === 'V3' ? 'rgba(79, 255, 176, 0.35)' : 'var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="field-index">{it.label}</span>
              <span className={`score-pill ${it.rubricScore >= 75 ? 'pass' : 'fail'}`}>
                Rubrics {it.rubricScore}/100
              </span>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-primary)', fontWeight: 500 }}>
              {it.summary}
            </p>
            <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--accent-gold-bright)' }}>核心指令摘要：</strong>
              {it.promptExcerpt}
            </div>
            <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: '#fda4af' }}>AI 产出表现诊断：</strong>
              {it.aiOutputNotes}
            </div>
            <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--accent-cyan)' }}>数媒人工定向介入：</strong>
              {it.humanFixNotes}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
