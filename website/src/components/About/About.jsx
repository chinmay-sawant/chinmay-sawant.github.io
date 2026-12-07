import { interestsData } from '../../utils/data';
import './About.css';

const InterestIcon = ({ name }) => {
  switch (name) {
    case 'book':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'bicycle':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="5.5" cy="17.5" r="3.5" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18.5" cy="17.5" r="3.5" stroke="currentColor" strokeWidth="1.7" />
          <path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2Zm-3 11.5V14l-3-3 4-3 2 3h2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'music':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M9 18V5l12-2v13" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18" cy="16" r="3" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case 'orbit':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-30 12 12)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(30 12 12)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'chess':
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 20h12M7 17h10l-1-6H8l-1 6ZM9 11V7l3-3 3 3v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09ZM12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

const About = () => (
  <section className="section" id="about" aria-labelledby="about-heading">
    <div className="container">
      <div className="section-header reveal">
        <div>
          <p className="section-kicker">
            <span className="section-kicker-index">06</span>
            <span>About</span>
          </p>
          <h2 id="about-heading" className="section-title">
            How I work and what I care about
          </h2>
        </div>
      </div>

      <div className="about-content">
        <div className="about-copy reveal">
          <p>
            I like owning features end to end, from the first problem discussion
            to the service running in production. At CitiusTech, I build patient
            care backend systems in Go on AWS Lambda using gRPC and GraphQL.
            Before that, at NSEIT, I modernized legacy Java exam platforms and
            wrote Python automation that turned multi-day candidate searches into
            15-minute jobs.
          </p>
          <p>
            My open-source work grew one practical problem at a time. It started
            with <strong>gopdfsuit</strong> for an office XFDF form parser, where
            I wired local <code>veraPDF</code> validation and{' '}
            <code>go test</code> <code>pprof</code> profiling into automated
            verification loops. After a detour building Rust and Go linters
            (<strong>deslop</strong> and <strong>goslop</strong>), I settled on
            Go for readability and tooling, then set out to replace{' '}
            <code>wkhtmltopdf</code> with a pure-Go renderer in{' '}
            <strong>gowkhtmltopdf</strong>.
          </p>
          <p>
            That renderer split cleanly along the browser seam:{' '}
            <strong>Blinkless</strong> compiles 777 implemented CSS properties
            into 8 display ops, while <strong>ownframe</strong> handles native
            windows, accessibility bridges, compile-time HTML templates via{' '}
            <code>ownframegen</code>, and batched Kage GPU shaders running at
            240+ FPS with under 1 KB of per-frame heap allocation. To dogfood
            the stack, I built <strong>own-code</strong>, a desktop code viewer
            and diff review app in Go. All three came together in evenings and
            weekends over 69 days using verifiable, test-backed AI workflows.
          </p>

          <div className="about-interests">
            <h3 className="about-interests-title">Off the clock</h3>
            <ul className="interests-list">
              {interestsData.map((item) => (
                <li key={item.name} className="interest-chip">
                  <InterestIcon name={item.icon} />
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
