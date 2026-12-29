import { useMemo, useState } from 'react';
import { Award, ExternalLink, FolderOpen } from 'lucide-react';
import { CERTIFICATIONS, PROFILE } from '../data/portfolioData';

type CertFilter = 'All' | 'Oracle' | 'AWS' | 'Industry & Internships';

export function CertificationsSection() {
  const [filter, setFilter] = useState<CertFilter>('All');

  const items = useMemo(() => {
    if (filter === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((c) => c.category === filter);
  }, [filter]);

  return (
    <section id="certifications" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">
              <Award size={14} /> LinkedIn &amp; Google Drive Verified Credentials
            </div>
            <h2 className="section-title">Certifications &amp; Badges ({CERTIFICATIONS.length})</h2>
            <p className="section-subtitle">
              All 8 certificate files from your Google Drive vault plus your AWS Academy Machine Learning Foundations Credly badge.
            </p>
          </div>

          <a
            href={PROFILE.driveFolderUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            <FolderOpen size={15} /> Open Drive Certs Folder
          </a>
        </div>

        <div className="filter-tabs" style={{ marginBottom: 22 }}>
          {(['All', 'Oracle', 'AWS', 'Industry & Internships'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              className={`filter-tab ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="certs-grid">
          {items.map((cert) => (
            <article key={cert.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <span className="mono-tag" style={{ color: 'var(--accent-amber)' }}>
                    {cert.issuer}
                  </span>
                  <span className="impact-badge">{cert.badgeNote}</span>
                </div>

                <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 700, lineHeight: 1.35 }}>
                  {cert.title}
                </h3>

                {cert.credentialFile && (
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: 'var(--text-muted)', marginTop: 6 }}>
                    File: {cert.credentialFile}
                  </div>
                )}

                <div className="stack-wrap" style={{ marginTop: 12 }}>
                  {cert.skills.map((s) => (
                    <span className="stack-pill" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                  style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                >
                  Verify Credential <ExternalLink size={13} />
                </a>
                {cert.linkedinUrl && (
                  <a
                    href={cert.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary"
                    style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                  >
                    LinkedIn <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
