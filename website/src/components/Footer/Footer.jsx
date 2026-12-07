import './Footer.css';

const Footer = () => (
  <footer className="site-footer">
    <div className="container">
      <div className="footer-cta reveal">
        <div>
          <p className="footer-eyebrow">Get in touch</p>
          <h2 className="footer-heading">
            Building something in Go, distributed systems, or open source?
          </h2>
        </div>
        <div className="footer-cta-actions">
          <a
            href="https://www.linkedin.com/in/chinmaysawant06"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Connect on LinkedIn ↗
          </a>
          <a
            href="https://github.com/chinmay-sawant"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            Follow on GitHub ↗
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copy">
          © {new Date().getFullYear()} Chinmay Sawant
        </p>

        <nav className="footer-links" aria-label="Social links">
          <a href="https://github.com/chinmay-sawant" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/chinmaysawant06" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="https://dev.to/chinmay-sawant" target="_blank" rel="noopener noreferrer">
            Dev.to
          </a>
          <a href="https://x.com/chinmay_sawant_" target="_blank" rel="noopener noreferrer">
            X
          </a>
          <a href="#top" className="footer-top-link">
            Back to top ↑
          </a>
        </nav>
      </div>
    </div>
  </footer>
);

export default Footer;
