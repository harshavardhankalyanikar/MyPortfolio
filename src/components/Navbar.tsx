import { FolderKanban, Github, Linkedin, Moon, Sun } from 'lucide-react';
import { PROFILE, ROLE_PROFILES, RoleKey } from '../data/portfolioData';

interface NavbarProps {
  activeRole: RoleKey;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ activeRole, theme, onToggleTheme }: NavbarProps) {
  const roleLabel = ROLE_PROFILES[activeRole].shortLabel;

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <a href="#top" className="brand">
          <span className="brand-mark">{PROFILE.initials}</span>
          <span>Harshavardhan K.</span>
          <span className="mono-tag" style={{ fontSize: '0.7rem' }}>
            {roleLabel}
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary Navigation">
          <a className="nav-link" href="#projects">Projects</a>
          <a className="nav-link" href="#github">GitHub & Usage</a>
          <a className="nav-link" href="#learnings">Learnings</a>
          <a className="nav-link" href="#experience">Experience & Skills</a>
          <a className="nav-link" href="#certifications">Certifications</a>
          <a className="nav-link" href="#resumes">Resumes</a>
          <a className="nav-link" href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          <a
            className="icon-btn"
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            title="GitHub Profile"
            aria-label="GitHub Profile"
          >
            <Github size={16} />
          </a>
          <a
            className="icon-btn"
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            title="LinkedIn Profile"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={16} />
          </a>
          <a
            className="icon-btn"
            href={PROFILE.driveFolderUrl}
            target="_blank"
            rel="noreferrer"
            title="Google Drive Resumes & Certifications"
            aria-label="Google Drive Folder"
          >
            <FolderKanban size={16} />
          </a>
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
