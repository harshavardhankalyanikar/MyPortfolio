import { BookOpen, Code2, ExternalLink } from 'lucide-react';
import { LEARNING_MILESTONES, PROFILE } from '../data/portfolioData';

export function LearningsTimeline() {
  return (
    <section id="learnings" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">
              <BookOpen size={14} /> Continuous Learnings &amp; Progression
            </div>
            <h2 className="section-title">Engineering Learning Journey</h2>
            <p className="section-subtitle">
              Documented progression across GitHub repositories, industry assignments, and problem-solving—from Python &amp; SQL foundations to production multi-agent AI systems.
            </p>
          </div>

          <div className="mono-tag" style={{ padding: '8px 14px', color: 'var(--accent-amber)', borderColor: 'rgba(245, 158, 11, 0.35)', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Code2 size={15} /> {PROFILE.highlights.dsaSolved} DSA Problems Solved
          </div>
        </div>

        <div className="timeline">
          {LEARNING_MILESTONES.map((item) => (
            <div className="timeline-item" key={item.period}>
              <div className="timeline-date">{item.period}</div>
              <article className="card">
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--accent-emerald)', marginBottom: 4 }}>
                  {item.phase}
                </div>
                <h3 style={{ margin: 0, fontSize: '1.12rem', fontWeight: 700 }}>{item.title}</h3>
                <p style={{ margin: '8px 0 12px', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                  {item.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
                  {item.takeaways.map((t) => (
                    <span className="stack-pill" key={t}>
                      ✓ {t}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {item.repos.map((r) => (
                    <a
                      key={r.name}
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mono-tag"
                      style={{ color: 'var(--accent-cyan)', display: 'inline-flex', alignItems: 'center', gap: 5 }}
                    >
                      {r.name} <ExternalLink size={11} />
                    </a>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
