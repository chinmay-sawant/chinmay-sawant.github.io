import { primarySkills, skillGroups } from '../../utils/data';
import './Skills.css';

const primarySet = new Set(primarySkills);

const Skills = () => (
  <section className="section" id="stack" aria-labelledby="stack-heading">
    <div className="container">
      <div className="section-header reveal">
        <div>
          <p className="section-kicker">
            <span className="section-kicker-index">04</span>
            <span>Technical stack</span>
          </p>
          <h2 id="stack-heading" className="section-title">
            Languages, infrastructure, and tools
          </h2>
        </div>
        <p className="section-subtitle">
          Highlighted items mark my daily production stack. Everything else is
          tech I have shipped with across backend services, static analysis, and
          developer workflows.
        </p>
      </div>

      <div className="stack-grid">
        {skillGroups.map((group) => (
          <div key={group.label} className="stack-card reveal">
            <h3 className="stack-group-title">{group.label}</h3>
            <ul className="stack-pills">
              {group.skills.map((skill) => (
                <li
                  key={skill}
                  className={`stack-pill${primarySet.has(skill) ? ' is-primary' : ''}`}
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
