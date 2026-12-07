import { useRecentGitHubRepos } from '../../hooks/useGitHubRepos';

const RecentProjects = ({ knownRepoKeys }) => {
  const { recent, loading } = useRecentGitHubRepos(knownRepoKeys, 6);

  if (loading || recent.length === 0) return null;

  return (
    <div className="recent-repos reveal">
      <div className="recent-repos-head">
        <h3 className="recent-repos-title">Recently active on GitHub</h3>
        <a
          href="https://github.com/chinmay-sawant?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="featured-link"
        >
          All repositories ↗
        </a>
      </div>

      <div className="recent-repos-list">
        {recent.map((repo) => (
          <a
            key={repo.id}
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
            className="recent-repo-row"
          >
            <div>
              <p className="recent-repo-name">{repo.name}</p>
              {repo.description && <p className="recent-repo-desc">{repo.description}</p>}
            </div>
            <div className="recent-repo-meta">
              {repo.language && <span>{repo.language}</span>}
              {repo.stars > 0 && <span>★ {repo.stars}</span>}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default RecentProjects;
