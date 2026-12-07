import { experienceData } from '../../utils/data';
import './Experience.css';

const Experience = () => (
  <section className="section" id="experience" aria-labelledby="experience-heading">
    <div className="container">
      <div className="section-header reveal">
        <div>
          <p className="section-kicker">
            <span className="section-kicker-index">03</span>
            <span>Experience</span>
          </p>
          <h2 id="experience-heading" className="section-title">
            Production systems and measurable outcomes
          </h2>
        </div>
        <p className="section-subtitle">
          Six years across healthcare microservices and national-scale exam
          platforms, owning backend architecture, developer tooling, and legacy
          modernization.
        </p>
      </div>

      <div className="exp-list">
        {experienceData.map((entry, idx) => (
          <article key={entry.company} className="exp-item reveal">
            <div className="exp-meta">
              <span className="exp-duration">{entry.duration}</span>
              <h3 className="exp-role">{entry.role}</h3>
              <p className="exp-company">{entry.company}</p>
              {idx === 0 && <span className="badge-live exp-current">Current role</span>}
            </div>

            <ul className="exp-highlights">
              {entry.highlights.map((item) => (
                <li key={item} className="exp-highlight">
                  <span className="exp-bullet" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
