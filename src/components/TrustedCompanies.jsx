import React from 'react';
import '../styles/trusted.css';

import bugcrowd from '../assets/partners/bugcrowd.png';
import hackerone from '../assets/partners/hackerone_logo_white.png';
import intigriti from '../assets/partners/Intigriti.png';
import yeswehack from '../assets/partners/yeswehack.png';

const platforms = [
  { name: 'Bugcrowd', url: 'https://www.bugcrowd.com', img: bugcrowd },
  { name: 'HackerOne', url: 'https://www.hackerone.com', img: hackerone },
  { name: 'Intigriti', url: 'https://www.intigriti.com', img: intigriti },
  { name: 'YesWeHack', url: 'https://www.yeswehack.com', img: yeswehack },
];

function Logo({ name, url, img }) {
  return (
    <a
      className="tc-logo"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
    >
      <img src={img} alt={name} draggable="false" />
    </a>
  );
}

export default function TrustedCompanies() {
  return (
    <section className="tc-section" id="platforms">
      <div className="tc-bento">
        <div className="bento-card tc-card">
          <header className="tc-header">
            <p className="tc-eyebrow">BUG BOUNTY &amp; SECURITY RESEARCH</p>
            <h2 className="tc-title">Active on Platforms</h2>
            <p className="tc-text">
              Identifying, exploiting, and responsibly disclosing real-world
              vulnerabilities through global bug bounty programs.
            </p>
          </header>

          <div className="tc-platform-grid">
            {platforms.map((platform) => (
              <Logo key={platform.name} {...platform} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
