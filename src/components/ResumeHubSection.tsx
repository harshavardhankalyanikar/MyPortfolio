import { ExternalLink, Eye, FileText, FolderOpen, Printer, X } from 'lucide-react';
import { PROFILE, PROJECTS, ROLE_PROFILES, RoleKey } from '../data/portfolioData';

interface ResumeHubSectionProps {
  activeRole: RoleKey;
  onOpenResumeModal: (role: RoleKey) => void;
}

const RESUME_ROLES: Exclude<RoleKey, 'all'>[] = ['ai', 'fullstack', 'sde', 'ml'];

export function ResumeHubSection({ activeRole, onOpenResumeModal }: ResumeHubSectionProps) {
  return (
    <section id="resumes" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">
              <FileText size={14} /> Role-Specific Resumes &amp; Drive Vault
            </div>
            <h2 className="section-title">Tailored Resumes by Target Role</h2>
            <p className="section-subtitle">
              Switch or preview role-targeted resumes for AI Engineer, Full-Stack Developer, SDE, and ML Engineer—linked directly to your Google Drive repository.
            </p>
          </div>

          <a
            href={PROFILE.driveFolderUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            <FolderOpen size={16} /> Open Google Drive Folder
          </a>
        </div>

        <div className="resumes-grid">
          {RESUME_ROLES.map((rk) => {
            const role = ROLE_PROFILES[rk];
            const isSelected = activeRole === rk;
            const roleProjects = PROJECTS.filter((p) => p.roles.includes(rk)).slice(0, 3);

            return (
              <article
                key={rk}
                className="card"
                style={
                  isSelected
                    ? { borderColor: 'var(--border-strong)' }
                    : undefined
                }
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                  <div>
                    <span className="mono-tag" style={{ color: 'var(--accent-cyan)' }}>
                      {role.label}
                    </span>
                    <h3 style={{ margin: '10px 0 4px', fontSize: '1.15rem', fontWeight: 700 }}>{role.resumeTitle}</h3>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{role.resumeSubtitle}</div>
                  </div>
                </div>

                <div style={{ marginTop: 14 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                    HIGHLIGHTED PROJECTS FOR THIS TRACK
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {roleProjects.map((p) => (
                      <span className="stack-pill" key={p.id}>
                        {p.title}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="focus-chip-wrap" style={{ marginTop: 12 }}>
                  {role.focusSkills.slice(0, 5).map((s) => (
                    <span className="focus-chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ padding: '8px 14px', fontSize: '0.84rem' }}
                    onClick={() => onOpenResumeModal(rk)}
                  >
                    <Eye size={14} /> Preview &amp; Print PDF
                  </button>
                  <a
                    href={role.resumeLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                    style={{ padding: '8px 14px', fontSize: '0.84rem' }}
                  >
                    Drive PDF <ExternalLink size={13} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface ResumeModalProps {
  roleKey: RoleKey | null;
  onClose: () => void;
}

export function ResumeModal({ roleKey, onClose }: ResumeModalProps) {
  if (!roleKey) return null;
  const effectiveKey: Exclude<RoleKey, 'all'> = roleKey === 'all' ? 'ai' : roleKey;
  const role = ROLE_PROFILES[effectiveKey];
  const roleProjects = PROJECTS.filter((p) => p.roles.includes(effectiveKey)).slice(0, 4);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label={role.resumeTitle} onClick={onClose}>
      <div className="modal-sheet printable-resume" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 18 }}>
          <div>
            <span className="mono-tag" style={{ color: 'var(--accent-cyan)' }}>
              {role.label} Track
            </span>
            <h2 style={{ margin: '6px 0 0', fontSize: '1.45rem' }}>{PROFILE.name}</h2>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {PROFILE.email} · {PROFILE.phone} · github.com/{PROFILE.githubUsername}
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn-secondary" style={{ padding: '8px 12px', fontSize: '0.82rem' }} onClick={() => window.print()}>
              <Printer size={14} /> Print / Save PDF
            </button>
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close resume preview">
              <X size={16} />
            </button>
          </div>
        </div>

        <div style={{ padding: 14, borderRadius: 10, background: 'var(--bg-elevated)', marginBottom: 16 }}>
          <strong style={{ fontSize: '0.88rem', color: 'var(--accent-cyan)' }}>SUMMARY</strong>
          <p style={{ margin: '6px 0 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{role.summary}</p>
        </div>

        <div style={{ marginBottom: 16 }}>
          <strong style={{ fontSize: '0.88rem', color: 'var(--accent-cyan)' }}>EXPERIENCE</strong>
          {PROFILE.experience.map((exp) => (
            <div key={exp.company} style={{ marginTop: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.94rem' }}>
                <span>{exp.role} — {exp.company}</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>{exp.period}</span>
              </div>
              <ul className="bullet-list" style={{ marginTop: 6 }}>
                {exp.bullets.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 16 }}>
          <strong style={{ fontSize: '0.88rem', color: 'var(--accent-cyan)' }}>SELECTED {role.shortLabel.toUpperCase()} PROJECTS</strong>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 8 }}>
            {roleProjects.map((proj) => (
              <div key={proj.id} style={{ paddingBottom: 8, borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>
                  {proj.title} — <span style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>{proj.subtitle}</span>
                </div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: 2 }}>
                  {proj.stack.join(' · ')}
                </div>
                <ul className="bullet-list" style={{ marginTop: 5 }}>
                  {proj.highlights.slice(0, 2).map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div>
            <strong style={{ fontSize: '0.86rem', color: 'var(--accent-cyan)' }}>EDUCATION</strong>
            {PROFILE.education.map((edu) => (
              <div key={edu.institution} style={{ marginTop: 6, fontSize: '0.85rem' }}>
                <strong>{edu.institution}</strong> ({edu.period}) — {edu.score}
              </div>
            ))}
          </div>
          <div>
            <strong style={{ fontSize: '0.86rem', color: 'var(--accent-cyan)' }}>CORE SKILLS ({role.shortLabel})</strong>
            <div style={{ marginTop: 6, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {role.focusSkills.join(' · ')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
