import { useContext, useMemo, useState } from 'react';
import { GitHubStarsContext } from '../../context/githubStarsContext';
import { getFeaturedProjects } from '../../utils/projectsData';
import ProjectArtwork from './ProjectArtwork';
import './Projects.css';

const Projects = () => {
  const { starsMap } = useContext(GitHubStarsContext);
  const featured = useMemo(() => getFeaturedProjects(), []);
  const [copiedId, setCopiedId] = useState(null);

  const copyCommand = async (title, cmd) => {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedId(title);
      window.setTimeout(() => setCopiedId((prev) => (prev === title ? null : prev)), 1600);
    } catch {
      /* Clipboard unavailable. */
    }
  };

  return (
    <section className="section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <p className="section-kicker">
              <span className="section-kicker-index">01</span>
              <span>Selected open-source work</span>
            </p>
            <h2 id="work-heading" className="section-title">
              Engines and developer tools built in Go
            </h2>
          </div>
          <p className="section-subtitle">
            Projects I actively maintain for native desktop apps, code review,
            and document rendering. Built to replace heavy external dependencies
            with self-contained Go binaries.
          </p>
        </div>

        <div className="featured-grid">
          {featured.map((project, index) => {
            const stars = project.stars ? starsMap[project.stars.toLowerCase()] : null;

            return (
              <article key={project.title} className="featured-card reveal">
                <div className="featured-card-diagram">
                  <ProjectArtwork kind={project.artwork} />
                </div>

                <div className="featured-card-body">
                  <div className="featured-card-top">
                    <span className="featured-index">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="featured-badges">
                      {project.active && <span className="badge-live">Active</span>}
                      {typeof stars === 'number' && (
                        <span className="badge-stars" aria-label={`${stars} GitHub stars`}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="m12 2.5 2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45 6.13 20.54l1.12-6.53-4.74-4.62 6.56-.95L12 2.5Z" />
                          </svg>
                          {stars}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="featured-title">{project.title}</h3>
                  {project.summary && <p className="featured-tagline">{project.summary}</p>}
                  <p className="featured-desc">{project.description}</p>

                  {project.installCmd && (
                    <div className="featured-install">
                      <code>{project.installCmd}</code>
                      <button
                        type="button"
                        className="featured-copy-btn"
                        onClick={() => copyCommand(project.title, project.installCmd)}
                        aria-label={`Copy install command for ${project.title}`}
                      >
                        {copiedId === project.title ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  )}

                  <div className="featured-card-footer">
                    <div className="featured-tags">
                      {(project.tags || []).map((tag) => (
                        <span key={tag} className="chip">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="featured-links">
                      {(project.links || []).map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="featured-link"
                        >
                          {link.text} ↗
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
