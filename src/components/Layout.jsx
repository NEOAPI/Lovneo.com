import React from 'react';
import { Globe } from 'lucide-react';

export default function Layout({ children }) {
  return (
    <>
      <header className="site-header">
        <div className="nav-shell">
          <a href="/" className="brand-mark">LOVnEo</a>
          <nav>
            <ul className="site-nav">
              <li><a className="nav-link" href="/#services">Expertise</a></li>
              <li><a className="nav-link" href="/#work">Showcase</a></li>
              <li><a className="nav-link nav-link-accent" href="mailto:reachlovneo@gmail.com">Start a Project</a></li>
            </ul>
          </nav>
        </div>
      </header>

      {children}

      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <a href="/" className="brand-mark" style={{ fontSize: '1.5rem', display: 'inline-block', marginBottom: '1rem' }}>LOVnEo</a>
            <p style={{ maxWidth: '300px' }}>Engineering practical, high-performance digital products across AI, mobile, and web.</p>
          </div>
          <div>
            <h3>Expertise</h3>
            <a href="/project/ai-solutions">AI Solutions</a>
            <a href="/project/mobile-apps">Mobile Applications</a>
            <a href="/project/web-platforms">Web Platforms</a>
          </div>
          <div>
            <h3>Connect</h3>
            <a href="tel:+916300704259">+91 6300704259</a>
            <a href="mailto:reachlovneo@gmail.com">reachlovneo@gmail.com</a>
          </div>
          <div>
            <h3>Social Profiles</h3>
            <div className="social-links">
              <a href="https://github.com/NEOAPI" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/divakar-babu-53499b216/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://neospaces.work/" target="_blank" rel="noopener noreferrer"><Globe size={16} /> Web</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} LOVnEo Software Studio. All rights reserved.</span>
          <span>Designed & Engineered by Divakar Babu</span>
        </div>
      </footer>
    </>
  );
}
