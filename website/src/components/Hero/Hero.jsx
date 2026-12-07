import { useContext, useMemo, useState } from 'react';
import { GitHubStarsContext } from '../../context/githubStarsContext';
import { getFeaturedProjects } from '../../utils/projectsData';
import './Hero.css';

const AVATAR_URL = 'https://avatars.githubusercontent.com/u/28671172?v=4&s=240';

const Hero = () => {
  const { repos, starsMap } = useContext(GitHubStarsContext);
  const pinned = useMemo(() => getFeaturedProjects(), []);
  const [avatarError, setAvatarError] = useState(false);

  const totalStars = useMemo(() => {
    if (!repos.length) return null;
    return repos.reduce((sum, repo) => sum + (repo.stars || 0), 0);
  }, [repos]);

  return (
    <section className="profile-hero" id="top" aria-labelledby="hero-heading">
      <div className="container">
        <div className="profile-card">
          <div className="profile-identity">
            <div className="profile-avatar-wrap">
              {!avatarError ? (
                <img
                  src={AVATAR_URL}
                  alt="Chinmay Sawant"
                  width="88"
                  height="88"
                  className="profile-avatar"
                  onError={() => setAvatarError(true)}
                />
              ) : (
                <span className="profile-avatar-fallback" aria-hidden="true">CS</span>
              )}
            </div>

            <div className="profile-heading-block">
              <div className="profile-name-row">
                <h1 id="hero-heading" className="profile-name">
                  Chinmay Sawant
                </h1>
                <span className="profile-handle">@chinmay-sawant</span>
              </div>

              <div className="profile-meta-row">
                <span>Mumbai, India</span>
                <span className="meta-sep" aria-hidden="true">·</span>
                <span>6+ yrs experience</span>
                {totalStars !== null && (
                  <>
                    <span className="meta-sep" aria-hidden="true">·</span>
                    <span className="profile-stars-inline">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="m12 2.5 2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45 6.13 20.54l1.12-6.53-4.74-4.62 6.56-.95L12 2.5Z" />
                      </svg>
                      {totalStars.toLocaleString()} GitHub stars
                    </span>
                  </>
                )}
              </div>

              <nav className="profile-links" aria-label="Developer profiles">
                <a
                  href="https://github.com/chinmay-sawant"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-link-pill"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
                  </svg>
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/chinmaysawant06"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-link-pill"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://dev.to/chinmay-sawant"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-link-pill"
                >
                  Dev.to ↗
                </a>
                <a
                  href="https://x.com/chinmay_sawant_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-link-pill"
                >
                  X ↗
                </a>
              </nav>
            </div>
          </div>

          <p className="profile-bio">
            Hi, I&apos;m Chinmay. I build Go backend systems on AWS, gRPC, and
            GraphQL, with earlier roots in Java, Spring Boot, and Python. Outside
            work, I spend my evenings and weekends building open-source tools in
            Go: native desktop UI frameworks, code viewers, and pure-Go PDF
            renderers.
          </p>
        </div>

        <div className="pinned-section" aria-label="Pinned repositories">
          <div className="pinned-header">
            <h2 className="pinned-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16h14v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 1 1 0 0 0 1-1V4H7v1a1 1 0 0 0 1 1 1 1 0 0 1 1 1v3.76Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Pinned repositories
            </h2>
            <a href="#work" className="pinned-more">
              Detailed architecture ↓
            </a>
          </div>

          <div className="pinned-grid">
            {pinned.map((project) => {
              const stars = project.stars ? starsMap[project.stars.toLowerCase()] : null;
              const repoUrl = project.links?.[0]?.url || 'https://github.com/chinmay-sawant';
              const demoLink = project.links?.find((l) => l.text === 'demo');

              return (
                <article key={project.title} className="pinned-card">
                  <div className="pinned-card-top">
                    <a
                      href={repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pinned-repo-name"
                    >
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{project.title}</span>
                    </a>

                    {typeof stars === 'number' && (
                      <span className="pinned-stars" aria-label={`${stars} GitHub stars`}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="m12 2.5 2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45 6.13 20.54l1.12-6.53-4.74-4.62 6.56-.95L12 2.5Z" />
                        </svg>
                        {stars}
                      </span>
                    )}
                  </div>

                  <p className="pinned-desc">{project.description}</p>

                  <div className="pinned-card-foot">
                    <div className="pinned-lang-row">
                      <span className="lang-dot" aria-hidden="true" />
                      <span>Go</span>
                      {(project.tags || []).slice(1, 3).map((tag) => (
                        <span key={tag} className="pinned-tag">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pinned-card-links">
                      {demoLink && (
                        <a
                          href={demoLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pinned-link"
                        >
                          Demo ↗
                        </a>
                      )}
                      <a
                        href={repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="pinned-link"
                      >
                        Source ↗
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
