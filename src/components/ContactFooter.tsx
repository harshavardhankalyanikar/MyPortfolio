import { useState } from 'react';
import { Check, Copy, FolderOpen, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission is unavailable
    }
  };

  return (
    <footer id="contact" className="section" style={{ paddingBottom: 48 }}>
      <div className="container">
        <div className="card" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 24 }}>
          <div>
            <div className="section-eyebrow">Get In Touch</div>
            <h2 className="section-title" style={{ fontSize: '1.75rem' }}>
              Let&apos;s build intelligent, reliable software together.
            </h2>
            <p className="section-subtitle" style={{ marginTop: 6 }}>
              Available for AI Engineer, Full-Stack Developer, SDE, and Machine Learning Engineer roles &amp; internships.
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <a href={`mailto:${PROFILE.email}`} className="btn-primary">
              <Mail size={16} /> {PROFILE.email}
            </a>
            <button type="button" className="btn-secondary" onClick={handleCopyEmail}>
              {copied ? <Check size={15} color="var(--accent-emerald)" /> : <Copy size={15} />}
              {copied ? 'Copied!' : 'Copy Email'}
            </button>
            <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="btn-secondary">
              <Phone size={15} /> {PROFILE.phone}
            </a>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14, marginTop: 28, color: 'var(--text-muted)', fontSize: '0.84rem' }}>
          <span>© {new Date().getFullYear()} {PROFILE.name}. Built with React, TypeScript &amp; verified portfolio metrics.</span>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
            <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Github size={14} /> GitHub
            </a>
            <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Linkedin size={14} /> LinkedIn
            </a>
            <a href={PROFILE.driveFolderUrl} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <FolderOpen size={14} /> Drive Vault
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
