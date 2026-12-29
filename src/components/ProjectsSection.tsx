import { useMemo, useState } from 'react';
import { ExternalLink, Layers, Sparkles } from 'lucide-react';
import { PROJECTS, RoleKey, ROLE_PROFILES } from '../data/portfolioData';

interface ProjectsSectionProps {
  activeRole: RoleKey;
}

type CategoryFilter = 'all' | 'ai' | 'fullstack' | 'ml';

export function ProjectsSection({ activeRole }: ProjectsSectionProps) {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = useMemo(() => {
    const byCat = PROJECTS.filter((p) => (category === 'all' ? true : p.category === category));
    if (activeRole === 'all') {
      return byCat;
    }
    return [...byCat].sort((a, b) => {
      const aMatch = a.roles.includes(activeRole) ? 1 : 0;
      const bMatch = b.roles.includes(activeRole) ? 1 : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      return Number(b.featured) - Number(a.featured);
    });
  }, [activeRole, category]);

  const displayed = showAll ? filteredProjects : filteredProjects.slice(0, 6);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">
              <Layers size={14} /> Engineering Showcase
            </div>
            <h2 className="section-title">Featured Projects &amp; Systems</h2>
            <p className="section-subtitle">
              {activeRole === 'all'
                ? 'Production-minded AI/RAG pipelines, full-stack platforms, and ML forecasting systems from resumes & GitHub.'
                : `Prioritized for ${ROLE_PROFILES[activeRole].label} roles — matching systems appear first.`}
            </p>
          </div>

          <div className="filter-tabs" role="tablist" aria-label="Filter projects by domain">
            {(
              [
                ['all', 'All Projects'],
                ['ai', 'AI / RAG / Agents'],
                ['fullstack', 'Full-Stack / SDE'],
                ['ml', 'ML / Optimization'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`filter-tab ${category === key ? 'active' : ''}`}
                onClick={() => setCategory(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {displayed.map((project) => {
            const isRoleMatch = activeRole !== 'all' && project.roles.includes(activeRole);
            return (
              <article
                key={project.id}
                className="card project-card"
                style={
                  isRoleMatch
                    ? { borderColor: 'rgba(56, 189, 248, 0.35)' }
                    : undefined
                }
              >
                <div>
                  <div className="project-top">
                    <div>
                      <h3 style={{ margin: 0, fontSize: '1.18rem', fontWeight: 700 }}>{project.title}</h3>
                      <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: 3 }}>
                        {project.subtitle}
                      </div>
                    </div>
                    <span className="impact-badge">{project.impactBadge}</span>
                  </div>

                  {project.architecture && (
                    <div className="arch-box" style={{ marginTop: 12 }}>
                      {project.architecture}
                    </div>
                  )}

                  <ul className="bullet-list" style={{ marginTop: 14 }}>
                    {project.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="stack-wrap" style={{ marginBottom: 14 }}>
                    {project.stack.map((tech) => (
                      <span className="stack-pill" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {isRoleMatch && (
                        <span
                          className="mono-tag"
                          style={{
                            color: 'var(--accent-cyan)',
                            borderColor: 'var(--border-strong)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 4,
                          }}
                        >
                          <Sparkles size={11} /> {ROLE_PROFILES[activeRole].shortLabel} Fit
                        </span>
                      )}
                    </div>

                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary"
                        style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                      >
                        GitHub Repo <ExternalLink size={13} />
                      </a>
                    ) : (
                      <span className="mono-tag">Resume Flagship Platform</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProjects.length > 6 && (
          <div style={{ textAlign: 'center', marginTop: 24 }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll ? 'Show Top 6 Projects' : `Show All ${filteredProjects.length} Projects`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
