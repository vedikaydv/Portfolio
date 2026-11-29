import React from 'react';
import ScrollReveal from './ScrollReveal';
import { StarDoodle, SparkleDoodle, PaperClip } from './Doodles';
import { saiRepo, pullRequests } from '../data/contributions';

export default function Contributions() {
  return (
    <section id="contributions" className="section-wrapper contributions-section">
      <div className="section-container">
        {/* Section Header */}
        <ScrollReveal>
          <div className="section-header">
            <div className="section-tag">
              <StarDoodle size={16} color="#78B5F5" />
              <span>OPEN-SOURCE ENGINEERING</span>
            </div>
            <h2 className="section-title">
              S&AI Open-Source Contributions
              <span className="title-doodle" aria-hidden="true">
                <SparkleDoodle size={24} color="#78B5F5" />
              </span>
            </h2>
            <p className="section-subtitle">
              Original pull requests submitted and verified under the S-AI-Projects organisation repository.
            </p>
          </div>
        </ScrollReveal>

        {/* Repository Linked Banner Card */}
        <ScrollReveal delay={100}>
          <div className="repo-banner-card paper-card graph-paper-pattern">
            <div className="washi-tape-strip tape-top-center"></div>
            <div className="paper-clip-badge" aria-hidden="true">
              <PaperClip size={22} color="#78B5F5" />
            </div>

            <div className="repo-banner-inner">
              <div className="repo-info-col">
                <div className="repo-title-row">
                  <span className="repo-icon">📂</span>
                  <h3 className="repo-name-text">{saiRepo.name}</h3>
                  <span className="scrapbook-sticker">✦ ORG REPOSITORY</span>
                </div>
                <p className="repo-subtext">
                  Target Repository: <strong>{saiRepo.repoName}</strong> ({saiRepo.url.replace('https://github.com/', '')})
                </p>
                <p className="repo-desc">{saiRepo.description}</p>
              </div>

              <div className="repo-actions-col">
                <a
                  href={saiRepo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary repo-link-btn"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                  </svg>
                  <span>Explore Repository ↗</span>
                </a>
                <a
                  href={`https://github.com/S-AI-Projects/Web-Dev-For-Beginners/pulls?q=is%3Apr+author%3Avedikaydv`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary repo-sub-btn"
                >
                  <span>View All 10 Pull Requests ↗</span>
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Pull Requests Cards List */}
        <div className="contributions-pr-list">
          {pullRequests.map((pr, idx) => (
            <ScrollReveal key={idx} delay={idx * 80} direction="up">
              <article className="pr-card paper-card">
                <div className="pr-card-header">
                  <div className="pr-meta-group">
                    <span className="task-id-badge scrapbook-sticker">
                      🏷️ {pr.taskId}
                    </span>
                    <span className="pr-category-tag">
                      {pr.category}
                    </span>
                  </div>

                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pr-direct-link-btn"
                    title={`Open Pull Request #${pr.prNumber} on GitHub in a new tab`}
                    aria-label={`Open Pull Request #${pr.prNumber} on GitHub`}
                  >
                    <span>View Pull Request #{pr.prNumber}</span>
                    <span className="link-arrow">↗</span>
                  </a>
                </div>

                <h3 className="pr-title-text">{pr.title}</h3>

                <div className="pr-details-grid">
                  {/* Code Modifications */}
                  <div className="pr-detail-box modifications-box">
                    <div className="detail-box-heading">
                      <span className="detail-icon">📝</span>
                      <strong>Code Modifications</strong>
                    </div>
                    <p className="detail-box-text">{pr.codeModifications}</p>
                  </div>

                  {/* Technical Rationale */}
                  <div className="pr-detail-box rationale-box">
                    <div className="detail-box-heading">
                      <span className="detail-icon">💡</span>
                      <strong>Technical Rationale</strong>
                    </div>
                    <p className="detail-box-text">{pr.technicalRationale}</p>
                  </div>
                </div>

                <div className="pr-card-footer">
                  <span className="pr-branch-note handwritten">
                    Branch: <code>{pr.branch}</code>
                  </span>
                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pr-inline-verify-link handwritten"
                  >
                    Verify on GitHub ↗
                  </a>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
