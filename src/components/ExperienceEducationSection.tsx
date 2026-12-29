import { Briefcase, Cpu, ExternalLink, GraduationCap } from 'lucide-react';
import { PROFILE, RoleKey, SKILL_GROUPS } from '../data/portfolioData';

interface ExperienceEducationSectionProps {
  activeRole: RoleKey;
}

export function ExperienceEducationSection({ activeRole }: ExperienceEducationSectionProps) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">
              <Briefcase size={14} /> Experience, Academics &amp; Technical Matrix
            </div>
            <h2 className="section-title">Industry Experience &amp; Core Capabilities</h2>
          </div>
        </div>

        <div className="projects-grid" style={{ marginBottom: 28 }}>
          {/* Experience */}
          {PROFILE.experience.map((exp) => (
            <article className="card" key={exp.company}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, flexWrap: 'wrap' }}>
                <div>
                  <span className="mono-tag" style={{ color: 'var(--accent-emerald)', marginBottom: 8, display: 'inline-block' }}>
                    {exp.period} · {exp.duration} · {exp.mode}
                  </span>
                  <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700 }}>{exp.role}</h3>
                  <div style={{ color: 'var(--accent-cyan)', fontWeight: 600, marginTop: 2 }}>{exp.company}</div>
                </div>
              </div>

              <ul className="bullet-list" style={{ marginTop: 14 }}>
                {exp.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>

              <div className="stack-wrap" style={{ marginTop: 14, marginBottom: 16 }}>
                {exp.tags.map((tag) => (
                  <span className="stack-pill" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a href={exp.certificateUrl} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '7px 12px', fontSize: '0.82rem' }}>
                  Internship Certificate <ExternalLink size={13} />
                </a>
                <a href={exp.assignmentsRepo} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '7px 12px', fontSize: '0.82rem' }}>
                  Assignments Repo <ExternalLink size={13} />
                </a>
                <a href={exp.linkedinUrl} target="_blank" rel="noreferrer" className="btn-secondary" style={{ padding: '7px 12px', fontSize: '0.82rem' }}>
                  LinkedIn Credential <ExternalLink size={13} />
                </a>
              </div>
            </article>
          ))}

          {/* Education */}
          <article className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
                <GraduationCap size={20} color="var(--accent-cyan)" />
                <h3 style={{ margin: 0, fontSize: '1.2rem', fontWeight: 700 }}>Academic Background</h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.institution}
                    style={{
                      padding: 14,
                      borderRadius: 12,
                      background: 'var(--bg-elevated)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <strong style={{ fontSize: '0.98rem' }}>{edu.institution}</strong>
                      <span className="impact-badge">{edu.score}</span>
                    </div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginTop: 4 }}>{edu.degree}</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: 4 }}>
                      {edu.period}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ padding: 12, borderRadius: 10, border: '1px dashed var(--border-strong)', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--text-primary)' }}>Core CS &amp; Competitive Coding:</strong> Solved{' '}
              <strong style={{ color: 'var(--accent-cyan)' }}>300+ DSA problems</strong> across coding platforms with strong foundations in OOP, DBMS, SQL/PL-SQL, and Computer Networks.
            </div>
          </article>
        </div>

        {/* Skills Matrix */}
        <div style={{ marginTop: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
            <Cpu size={18} color="var(--accent-cyan)" />
            <h3 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 700 }}>Technical Skills Matrix</h3>
          </div>

          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => {
              const highlighted = activeRole !== 'all' && group.roles.includes(activeRole);
              return (
                <div
                  key={group.category}
                  className="card"
                  style={
                    highlighted
                      ? { borderColor: 'rgba(56, 189, 248, 0.35)' }
                      : { opacity: activeRole === 'all' ? 1 : 0.72 }
                  }
                >
                  <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 12, color: highlighted ? 'var(--accent-cyan)' : 'var(--text-primary)' }}>
                    {group.category}
                  </div>
                  <div className="stack-wrap">
                    {group.items.map((item) => (
                      <span className="stack-pill" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
