import { useDevtoArticles } from '../../hooks/useDevtoArticles';
import './WritingSection.css';

const WritingSection = () => {
  const { articles, loading } = useDevtoArticles(true);

  return (
    <section className="section" id="writing" aria-labelledby="writing-heading">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <p className="section-kicker">
              <span className="section-kicker-index">05</span>
              <span>Writing</span>
            </p>
            <h2 id="writing-heading" className="section-title">
              Notes on Go, performance, and internals
            </h2>
          </div>
          <a
            href="https://dev.to/chinmay-sawant"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            All posts on Dev.to ↗
          </a>
        </div>

        <div className="writing-list">
          {articles.map((article) => (
            <a
              key={article.id}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="writing-row reveal"
            >
              <div className="writing-row-meta">
                <span className="writing-source">{article.source}</span>
                {article.readable_publish_date && (
                  <span className="writing-date">{article.readable_publish_date}</span>
                )}
                {article.reading_time_minutes > 0 && (
                  <span className="writing-read">{article.reading_time_minutes} min read</span>
                )}
              </div>

              <div className="writing-row-main">
                <h3 className="writing-row-title">{article.title}</h3>
                {article.description && (
                  <p className="writing-row-desc">{article.description}</p>
                )}
                {article.tag_list?.length > 0 && (
                  <div className="writing-tags">
                    {article.tag_list.slice(0, 4).map((tag) => (
                      <span key={tag} className="chip">
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <span className="writing-arrow" aria-hidden="true">↗</span>
            </a>
          ))}

          {loading && (
            <p className="writing-status" role="status">
              Checking Dev.to for recent posts...
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default WritingSection;
