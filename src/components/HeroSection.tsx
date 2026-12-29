import { ArrowUpRight, FileText, FolderOpen, Github, Linkedin, Mail, Terminal } from 'lucide-react';
import { PROFILE, ROLE_PROFILES, RoleKey } from '../data/portfolioData';

interface HeroSectionProps {
  activeRole: RoleKey;
  onSelectRole: (role: RoleKey) => void;
  onOpenResumeModal: (role: RoleKey) => void;
}

const ROLE_ORDER: RoleKey[] = ['all', 'ai', 'fullstack', 'sde', 'ml'];

export function HeroSection({ activeRole, onSelectRole, onOpenResumeModal }: HeroSectionProps) {
  const roleData = ROLE_PROFILES[activeRole];

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="role-lens-bar" role="tablist" aria-label="Role Focus Filter">
          <span className="role-lens-label">Role Lens:</span>
          {ROLE_ORDER.map((rk) => (
            <button
              key={rk}
              type="button"
              role="tab"
              aria-selected={activeRole === rk}
              className={`role-pill ${activeRole === rk ? 'active' : ''}`}
              onClick={() => onSelectRole(rk)}
            >
              {ROLE_PROFILES[rk].label}
            </button>
          ))}
        </div>

        <div className="hero-grid">
          <div>
            <div className="hero-badge">
              <span className="pulse-dot" />
              Final-Year B.Tech (AI &amp; ML) · CVR College of Engineering · CGPA 8.83
            </div>

            <h1 className="hero-title">{PROFILE.name}</h1>
            <p className="hero-role-headline">{roleData.headline}</p>
            <p className="hero-summary">{roleData.summary}</p>

            <div className="hero-cta-row">
              <a href="#projects" className="btn-primary">
                Explore Projects <ArrowUpRight size={17} />
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onOpenResumeModal(activeRole === 'all' ? 'ai' : activeRole)}
              >
                <FileText size={16} /> Preview {activeRole === 'all' ? 'Role' : roleData.shortLabel} Resume
              </button>
              <a
                href={PROFILE.driveFolderUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                <FolderOpen size={16} /> Drive Vault
              </a>
              <a href="#contact" className="btn-secondary">
                <Mail size={16} /> Contact
              </a>
            </div>

            <div className="hero-metrics">
              {roleData.highlightedMetrics.map((m) => (
                <div className="metric-tile" key={m.label}>
                  <div className="metric-value">{m.value}</div>
                  <div className="metric-label">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          <aside className="terminal-card" aria-label="Developer Profile Summary">
            <div>
              <div className="terminal-top">
                <div className="terminal-dots" aria-hidden="true">
                  <span style={{ background: '#ef4444' }} />
                  <span style={{ background: '#f59e0b' }} />
                  <span style={{ background: '#10b981' }} />
                </div>
                <span className="mono-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Terminal size={12} /> profile.status
                </span>
              </div>

              <div className="avatar-row" style={{ marginTop: 18 }}>
                <img
                  src={PROFILE.avatarUrl}
                  alt={PROFILE.name}
                  className="avatar-img"
                />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>@{PROFILE.githubUsername}</div>
                  <div style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                    Celebal Technologies Ex-Intern · Oracle &amp; AWS Certified
                  </div>
                  <div style={{ color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)', fontSize: '0.76rem', marginTop: 4 }}>
                    ● Open to AI Engineer / SDE / Full-Stack / ML Roles
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 18 }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                  ACTIVE FOCUS STACK ({roleData.shortLabel.toUpperCase()})
                </div>
                <div className="focus-chip-wrap">
                  {roleData.focusSkills.map((skill) => (
                    <span className="focus-chip" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 14, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="mono-tag"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <Github size={13} /> github.com/harshavardhankalyanikar
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="mono-tag"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
              >
                <Linkedin size={13} /> LinkedIn
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
