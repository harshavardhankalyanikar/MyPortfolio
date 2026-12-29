import { useMemo, useState } from 'react';
import { Activity, ExternalLink, FolderGit2, GitCommit, Pin, Search } from 'lucide-react';
import { CONTRIBUTION_DAYS, GITHUB_REPOS, GITHUB_STATS } from '../data/githubData';

const LANG_COLORS: Record<string, string> = {
  'Jupyter Notebook': '#f59e0b',
  Python: '#38bdf8',
  HTML: '#10b981',
  'Docs / Config': '#818cf8',
};

export function GitHubActivitySection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [showAllRepos, setShowAllRepos] = useState(false);
  const [hoveredDay, setHoveredDay] = useState<{ date: string; level: number } | null>(null);

  const categoryCounts = GITHUB_STATS.categories as Record<string, number>;
  const categories = useMemo(() => ['All', ...Object.keys(GITHUB_STATS.categories)], []);

  const pinnedRepos = useMemo(() => GITHUB_REPOS.filter((r) => r.pinned), []);

  const filteredRepos = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GITHUB_REPOS.filter((repo) => {
      const catOk = selectedCategory === 'All' || repo.category === selectedCategory;
      const qOk =
        !q ||
        repo.name.toLowerCase().includes(q) ||
        repo.description.toLowerCase().includes(q) ||
        repo.language.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [selectedCategory, query]);

  const displayedRepos = showAllRepos ? filteredRepos : filteredRepos.slice(0, 12);

  const langEntries = Object.entries(GITHUB_STATS.languages);
  const maxActiveMonth = Math.max(...GITHUB_STATS.monthlyActiveDays.map((m) => m.activeDays), 1);

  return (
    <section id="github" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-eyebrow">
              <Activity size={14} /> GitHub Usage, Contributions &amp; Repositories
            </div>
            <h2 className="section-title">Open-Source &amp; Engineering Footprint</h2>
            <p className="section-subtitle">
              Real metrics extracted from <strong>@{GITHUB_STATS.username}</strong>: {GITHUB_STATS.publicRepos} public repositories,{' '}
              {GITHUB_STATS.contributionsLastYear} contributions over the last year, and {GITHUB_STATS.activeDaysLastYear} active coding days since joining in {GITHUB_STATS.joinedDate}.
            </p>
          </div>

          <a
            href={GITHUB_STATS.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary"
          >
            View GitHub Profile <ExternalLink size={15} />
          </a>
        </div>

        {/* Heatmap + Language & Monthly Usage */}
        <div className="github-overview-grid">
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <GitCommit size={17} color="var(--accent-emerald)" /> 367-Day Contribution Heatmap
                </h3>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', marginTop: 3 }}>
                  {hoveredDay
                    ? `${hoveredDay.date} — Activity level ${hoveredDay.level}/4`
                    : `${GITHUB_STATS.contributionsLastYear} total contributions · ${GITHUB_STATS.activeDaysLastYear} active days`}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((lvl) => (
                  <span key={lvl} className={`heat-cell heat-${lvl}`} />
                ))}
                <span>More</span>
              </div>
            </div>

            <div className="heatmap-scroll">
              <div className="heatmap-grid" role="img" aria-label="GitHub 52-week contribution heatmap">
                {CONTRIBUTION_DAYS.map((day) => (
                  <div
                    key={day.date}
                    className={`heat-cell heat-${day.level}`}
                    title={`${day.date}: level ${day.level}`}
                    onMouseEnter={() => setHoveredDay(day)}
                    onMouseLeave={() => setHoveredDay(null)}
                  />
                ))}
              </div>
            </div>

            <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 10 }}>
                MONTHLY ACTIVE CODING DAYS (2026)
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: `repeat(${GITHUB_STATS.monthlyActiveDays.length}, minmax(0, 1fr))`, gap: 8, alignItems: 'end', height: 74 }}>
                {GITHUB_STATS.monthlyActiveDays.map((m) => (
                  <div key={m.month} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-secondary)' }}>
                      {m.activeDays}
                    </span>
                    <div
                      style={{
                        width: '100%',
                        maxWidth: 28,
                        height: `${Math.max(8, Math.round((m.activeDays / maxActiveMonth) * 44))}px`,
                        borderRadius: 5,
                        background: 'linear-gradient(180deg, var(--accent-cyan), var(--accent-emerald))',
                      }}
                    />
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--text-muted)' }}>
                      {m.month.slice(5)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 8 }}>
                <FolderGit2 size={17} color="var(--accent-cyan)" /> Language &amp; Repo Usage
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', margin: '4px 0 0' }}>
                Distribution across all {GITHUB_STATS.publicRepos} public repositories
              </p>

              <div className="lang-bar" aria-label="Language distribution bar">
                {langEntries.map(([lang, count]) => (
                  <div
                    key={lang}
                    style={{
                      width: `${(count / GITHUB_STATS.publicRepos) * 100}%`,
                      background: LANG_COLORS[lang] ?? '#64748b',
                    }}
                    title={`${lang}: ${count} repos`}
                  />
                ))}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 12 }}>
                {langEntries.map(([lang, count]) => (
                  <div key={lang} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: '50%',
                          background: LANG_COLORS[lang] ?? '#64748b',
                        }}
                      />
                      {lang}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
                      {count} repos ({Math.round((count / GITHUB_STATS.publicRepos) * 100)}%)
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 14 }}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Pin size={12} /> 6 PINNED GITHUB REPOSITORIES
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {pinnedRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mono-tag"
                    style={{ color: 'var(--accent-cyan)' }}
                  >
                    {repo.name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Searchable 60-Repository Explorer */}
        <div className="card">
          <div className="repos-toolbar">
            <div>
              <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>
                All Public Repositories ({filteredRepos.length} / {GITHUB_STATS.publicRepos})
              </h3>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                Filter by track or search any repository by name, language, or topic
              </div>
            </div>

            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
              />
              <input
                type="search"
                className="search-input"
                placeholder="Search 60 repositories..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setShowAllRepos(true);
                }}
              />
            </div>
          </div>

          <div className="filter-tabs" style={{ marginBottom: 18 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-tab ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => {
                  setSelectedCategory(cat);
                  setShowAllRepos(false);
                }}
              >
                {cat} {cat === 'All' ? `(${GITHUB_STATS.publicRepos})` : `(${categoryCounts[cat]})`}
              </button>
            ))}
          </div>

          <div className="repos-mini-grid">
            {displayedRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                className="repo-mini-card"
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: '0.93rem', color: 'var(--accent-cyan)', wordBreak: 'break-word' }}>
                      {repo.name}
                    </span>
                    <ExternalLink size={13} color="var(--text-muted)" style={{ flexShrink: 0 }} />
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {repo.description}
                  </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.74rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                  <span>{repo.language}</span>
                  <span>{repo.updatedAt}</span>
                </div>
              </a>
            ))}
          </div>

          {filteredRepos.length > 12 && (
            <div style={{ textAlign: 'center', marginTop: 18 }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowAllRepos((prev) => !prev)}
              >
                {showAllRepos ? 'Collapse Repository List' : `Show All ${filteredRepos.length} Repositories`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
