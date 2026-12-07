import { useContext, useMemo, useState } from 'react';
import { GitHubStarsContext } from '../../context/githubStarsContext';
import { getCuratedRepoKeys, getOtherProjects } from '../../utils/projectsData';
import RecentProjects from './RecentProjects';
import './Projects.css';

const CATEGORY_LABELS = {
  all: 'All',
  go: 'Go',
  rust: 'Rust',
  python: 'Python',
  java: 'Java',
  react: 'React',
  extensions: 'Extensions',
};

const ProjectArchive = () => {
  const { starsMap } = useContext(GitHubStarsContext);
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const allOther = useMemo(() => getOtherProjects(), []);
  const knownKeys = useMemo(() => getCuratedRepoKeys(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allOther.filter((project) => {
      const matchesCat =
        category === 'all' ||
        (category === 'extensions'
          ? project.category === 'vscode' || project.category === 'chrome'
          : project.category === category);

      if (!matchesCat) return false;
      if (!q) return true;

      return (
        project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q)
      );
    });
  }, [allOther, category, query]);

  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <p className="section-kicker">
              <span className="section-kicker-index">02</span>
              <span>Project index</span>
            </p>
            <h2 id="projects-heading" className="section-title">
              More tools, experiments, and extensions
            </h2>
          </div>
          <p className="section-subtitle">
            Static analyzers in Rust, call-graph mappers in Go, Spring Boot
            services, and published VS Code and Chrome extensions.
          </p>
        </div>

        <div className="archive-controls reveal">
          <div className="archive-filters" role="group" aria-label="Filter projects by category">
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={`filter-pill${category === key ? ' is-active' : ''}`}
                aria-pressed={category === key}
                onClick={() => setCategory(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="archive-search">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
              <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Filter projects..."
              aria-label="Filter projects"
            />
          </div>
        </div>

        <div className="archive-grid">
          {filtered.length === 0 ? (
            <div className="archive-empty">
              No projects match &ldquo;{query}&rdquo; in this category.
            </div>
          ) : (
            filtered.map((project) => {
              const stars = project.stars ? starsMap[project.stars.toLowerCase()] : null;
              return (
                <article key={`${project.category}-${project.title}`} className="archive-card">
                  <div className="archive-card-head">
                    <span className="archive-cat">{project.category}</span>
                    {typeof stars === 'number' && (
                      <span className="badge-stars" aria-label={`${stars} GitHub stars`}>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="m12 2.5 2.93 5.94 6.56.95-4.74 4.62 1.12 6.53L12 17.45 6.13 20.54l1.12-6.53-4.74-4.62 6.56-.95L12 2.5Z" />
                        </svg>
                        {stars}
                      </span>
                    )}
                  </div>

                  <h3 className="archive-title">{project.title}</h3>
                  <p className="archive-desc">{project.description}</p>

                  {project.chromerating && (
                    <p className="archive-rating">
                      Chrome Web Store · {project.chromerating.rating.toFixed(1)} / 5 ({project.chromerating.reviewcount} reviews)
                    </p>
                  )}

                  <div className="archive-links">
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
                </article>
              );
            })
          )}
        </div>

        <RecentProjects knownRepoKeys={knownKeys} />
      </div>
    </section>
  );
};

export default ProjectArchive;
