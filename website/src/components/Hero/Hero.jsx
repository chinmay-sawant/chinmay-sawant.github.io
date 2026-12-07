import { useContext, useMemo, useState } from 'react';
import { GitHubStarsContext } from '../../context/githubStarsContext';
import { getFeaturedProjects } from '../../utils/projectsData';
import './Hero.css';

const Hero = () => {
  const { repos, starsMap } = useContext(GitHubStarsContext);
  const featured = useMemo(() => getFeaturedProjects(), []);
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const activeProject = featured[activeIndex] || featured[0];
  const activeStars = activeProject?.stars
    ? starsMap[activeProject.stars.toLowerCase()]
    : null;

  const totalStars = useMemo(() => {
    if (!repos.length) return null;
    return repos.reduce((sum, repo) => sum + (repo.stars || 0), 0);
  }, [repos]);

  const handleCopy = async () => {
    if (!activeProject?.installCmd) return;
    try {
      await navigator.clipboard.writeText(activeProject.installCmd);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard unavailable. */
    }
  };

  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <h1 id="hero-heading" className="hero-title">
            I build Go backend systems and open-source developer tools.
          </h1>

          <p className="hero-lede">
            Six years of shipping production services across healthcare and
            nationwide exam platforms. Day to day I write Go microservices on
            AWS Lambda, gRPC, and GraphQL, with roots in Java, Spring Boot, and
            Python. Outside work, I build standalone PDF engines, HTML
            renderers, and static analyzers from scratch.
          </p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              Explore selected work
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a
              href="https://github.com/chinmay-sawant"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              GitHub profile
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <dl className="hero-metrics" aria-label="Engineering highlights">
            <div className="hero-metric">
              <dt>Experience</dt>
              <dd>6+ yrs</dd>
            </div>
            <div className="hero-metric">
              <dt>GitHub Stars</dt>
              <dd>{totalStars !== null ? totalStars.toLocaleString() : 'Live'}</dd>
            </div>
          </dl>
        </div>

        {activeProject && (
          <div className="hero-terminal" aria-label="Active open-source projects">
            <div className="hero-terminal-bar">
              <div className="hero-terminal-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="hero-terminal-title">oss-toolkit · go</span>
              <span className="hero-terminal-badge">active</span>
            </div>

            <div className="hero-terminal-tabs" role="tablist" aria-label="Featured Go tools">
              {featured.map((project, idx) => (
                <button
                  key={project.title}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`hero-terminal-tab${idx === activeIndex ? ' is-active' : ''}`}
                  onClick={() => {
                    setActiveIndex(idx);
                    setCopied(false);
                  }}
                >
                  {project.title}
                </button>
              ))}
            </div>

            <div className="hero-terminal-body" role="tabpanel">
              <div className="hero-terminal-meta">
                <div>
                  <h2 className="hero-terminal-name">{activeProject.title}</h2>
                  <p className="hero-terminal-summary">{activeProject.summary}</p>
                </div>
                {typeof activeStars === 'number' && (
                  <span className="hero-terminal-stars" title="GitHub stars">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="m12 2.5 2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45 6.13 20.54l1.12-6.53-4.74-4.62 6.56-.95L12 2.5Z" />
                    </svg>
                    {activeStars}
                  </span>
                )}
              </div>

              <p className="hero-terminal-desc">{activeProject.description}</p>

              {activeProject.installCmd && (
                <div className="hero-cmd-box">
                  <code>
                    <span className="cmd-prompt" aria-hidden="true">$</span>{' '}
                    {activeProject.installCmd}
                  </code>
                  <button
                    type="button"
                    className="hero-cmd-copy"
                    onClick={handleCopy}
                    aria-label={`Copy install command for ${activeProject.title}`}
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              )}

              {activeProject.snippet && (
                <div className="hero-snippet-line">
                  <span className="cmd-prompt" aria-hidden="true">&gt;</span>{' '}
                  <code>{activeProject.snippet}</code>
                </div>
              )}

              <div className="hero-terminal-footer">
                <div className="hero-terminal-tags">
                  {(activeProject.tags || []).map((tag) => (
                    <span key={tag} className="hero-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="hero-terminal-links">
                  {(activeProject.links || []).map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hero-terminal-link"
                    >
                      {link.text} ↗
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
