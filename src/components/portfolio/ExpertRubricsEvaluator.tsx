import React from 'react';
import { EXPERT_UPGRADE_DATA } from '../../config/portfolioData';

export const ExpertRubricsEvaluator: React.FC = () => {
  const totalV1 = EXPERT_UPGRADE_DATA.rubricsMatrix.reduce((acc, r) => acc + r.v1Score, 0);
  const totalV3 = EXPERT_UPGRADE_DATA.rubricsMatrix.reduce((acc, r) => acc + r.v3Score, 0);
  const totalMax = EXPERT_UPGRADE_DATA.rubricsMatrix.reduce((acc, r) => acc + r.maxScore, 0);

  return (
    <section id="expert-rubrics-section">
      <div className="section-header">
        <div>
          <div className="section-kicker">UPGRADE TIER · EVALUATION EXPERT QUALIFICATION</div>
          <h2 className="section-title">
            评估专家升级专项：Prompt 一致性工程、5 维 Rubrics 量表与出题示范
          </h2>
        </div>
        <p className="section-desc">
          完整覆盖招聘文档第 3 级升级条件（评估专家专项材料）：展示跨模型风格一致性控制方法论、可客观执行的 Rubrics 评测办法及真实岗位出题样卷。
        </p>
      </div>

      {/* 评估专家补充材料 3 项 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
          gap: '1.15rem',
          marginBottom: '1.3rem',
        }}
      >
        <div className="field-card" style={{ borderColor: 'var(--border-accent)' }}>
          <span className="field-index">评估专家补充材料 01 · 幕后揭秘（作品思路与技术美术突破）</span>
          <h3 className="field-name">跨模态去烘焙光融合四步法</h3>
          <p className="field-body">{EXPERT_UPGRADE_DATA.behindTheScenes}</p>
        </div>

        <div className="field-card" style={{ borderColor: 'var(--border-cyan)' }}>
          <span className="field-index">评估专家补充材料 02 · Prompt 连贯性与一致性完整阐述</span>
          <h3 className="field-name">多轮 Vibe Coding 不漂移的三大工程支柱</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
            {EXPERT_UPGRADE_DATA.promptCoherenceStrategy.map((p) => (
              <div key={p.pillar} style={{ fontSize: '0.81rem', color: 'var(--text-secondary)' }}>
                <strong style={{ color: 'var(--accent-cyan)' }}>{p.pillar}：</strong>
                {p.desc}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 评估专家补充材料 03：评审与拆解经验 */}
      <div className="glass-panel" style={{ marginBottom: '1.3rem' }}>
        <span className="field-index">评估专家补充材料 03 · 模型评审 / Badcase 拆解经验</span>
        <h3 style={{ fontSize: '1.16rem', fontWeight: 600, margin: '0.25rem 0 0.9rem' }}>
          Text-to-3D 资产连贯性评测 & 大模型 WebGL/Three.js 高频缺陷拆解
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
            gap: '1.1rem',
          }}
        >
          {EXPERT_UPGRADE_DATA.reviewAndDeconstructionExperience.map((group) => (
            <div
              key={group.title}
              style={{
                padding: '1rem 1.15rem',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.025)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: '0.94rem',
                  color: 'var(--accent-gold-bright)',
                  marginBottom: '0.55rem',
                }}
              >
                {group.title}
              </div>
              <ul
                style={{
                  paddingLeft: '1.1rem',
                  fontSize: '0.81rem',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.45rem',
                }}
              >
                {group.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* 5 维量化 Rubrics 评估办法与 V1 vs V3 实测打分矩阵 */}
      <div className="glass-panel" style={{ marginBottom: '1.3rem', overflowX: 'auto' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.8rem',
            marginBottom: '1rem',
          }}
        >
          <div>
            <span className="field-index">RUBRICS EVALUATION FRAMEWORK · 成品与流程双轨评测表</span>
            <h3 style={{ fontSize: '1.18rem', fontWeight: 600, marginTop: '0.2rem' }}>
              Web3D & Creative Coding 五维量化评分标准（附《琉璃幻境》V1 vs V3 实测对比）
            </h3>
          </div>
          <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center' }}>
            <span className="score-pill fail">
              V1 直出初评：{totalV1}/{totalMax} (Fail · 未通过)
            </span>
            <span className="score-pill pass">
              V3 终版复评：{totalV3}/{totalMax} (Exemplary · 标杆通过)
            </span>
          </div>
        </div>

        <table className="rubrics-table">
          <thead>
            <tr>
              <th style={{ width: '90px' }}>编号/权重</th>
              <th style={{ width: '170px' }}>评测维度与检查点</th>
              <th>具体检查什么 (What to Check)</th>
              <th>通过标准 (Pass Criteria) & 红线</th>
              <th style={{ width: '125px' }}>V1 → V3 得分</th>
              <th style={{ width: '230px' }}>实测归因记录</th>
            </tr>
          </thead>
          <tbody>
            {EXPERT_UPGRADE_DATA.rubricsMatrix.map((row) => (
              <tr key={row.id}>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
                  <div style={{ color: 'var(--accent-cyan)', fontWeight: 600 }}>{row.id}</div>
                  <div style={{ color: 'var(--text-muted)' }}>{row.maxScore} pts</div>
                </td>
                <td>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                    {row.checkpointName}
                  </div>
                  <div style={{ fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {row.dimension}
                  </div>
                </td>
                <td style={{ color: 'var(--text-secondary)' }}>{row.whatToCheck}</td>
                <td>
                  <div style={{ color: 'var(--text-secondary)', marginBottom: '0.28rem' }}>
                    <strong style={{ color: 'var(--accent-cyan)' }}>通过：</strong>
                    {row.passCriteria}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: '#fda4af' }}>
                    <strong>红线否决：</strong>
                    {row.redlineFail}
                  </div>
                </td>
                <td>
                  <span className="score-pill fail" style={{ marginRight: '0.3rem' }}>
                    {row.v1Score}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>→</span>
                  <span className="score-pill pass" style={{ marginLeft: '0.3rem' }}>
                    {row.v3Score}/{row.maxScore}
                  </span>
                </td>
                <td style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                  {row.auditNote}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 岗位实战任务能力预演：创作题目设计与配套素材包样卷 */}
      <div className="glass-panel" style={{ borderColor: 'var(--border-accent)' }}>
        <span className="field-index">INTERNSHIP TASK PREVIEW · 入职核心任务 1 & 2 能力实证</span>
        <h3 style={{ fontSize: '1.16rem', fontWeight: 600, margin: '0.25rem 0 0.55rem' }}>
          {EXPERT_UPGRADE_DATA.sampleBenchmarkTask.taskTitle}
        </h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.9rem' }}>
          {EXPERT_UPGRADE_DATA.sampleBenchmarkTask.scenarioDesc}
        </p>

        <div style={{ marginBottom: '0.95rem' }}>
          <div
            style={{
              fontSize: '0.79rem',
              fontWeight: 600,
              color: 'var(--accent-gold-bright)',
              marginBottom: '0.35rem',
            }}
          >
            标准评测题干 Prompt 设计：
          </div>
          <div className="code-block">{EXPERT_UPGRADE_DATA.sampleBenchmarkTask.standardPrompt}</div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1rem',
          }}
        >
          <div
            style={{
              padding: '0.9rem 1rem',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div
              style={{
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'var(--accent-cyan)',
                marginBottom: '0.4rem',
              }}
            >
              配套素材包规格清单 (Companion Asset Pack)：
            </div>
            <ul style={{ paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {EXPERT_UPGRADE_DATA.sampleBenchmarkTask.companionAssetPack.map((a, i) => (
                <li key={i} style={{ marginBottom: '0.28rem' }}>
                  {a}
                </li>
              ))}
            </ul>
          </div>

          <div
            style={{
              padding: '0.9rem 1rem',
              borderRadius: '12px',
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div
              style={{
                fontSize: '0.82rem',
                fontWeight: 600,
                color: 'var(--accent-gold-bright)',
                marginBottom: '0.4rem',
              }}
            >
              核心通过门禁 (Pass/Fail Check Gates)：
            </div>
            <ul style={{ paddingLeft: '1.1rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {EXPERT_UPGRADE_DATA.sampleBenchmarkTask.keyPassGates.map((g, i) => (
                <li key={i} style={{ marginBottom: '0.28rem' }}>
                  {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
