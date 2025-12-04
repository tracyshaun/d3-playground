import { Link } from 'react-router-dom';
import ExperimentCard from '../components/ExperimentCard';

export function Home({ experiments }) {
  const recent = experiments.slice(0, 3);

  return (
    <div className="page home">
      <section className="page__intro">
        <div>
          <p className="eyebrow">Kick off a new D3 exploration</p>
          <h1>Experiment library</h1>
          <p className="lede">
            A simple place to store ideas, data sources, and commentary as we iterate on charts together. Everything is saved
            locally so you can remix quickly.
          </p>
        </div>
        <div className="cta">
          <Link to="/new" className="button">
            Start new experiment
          </Link>
        </div>
      </section>

      <section className="section">
        <header className="section__header">
          <h2>Recent explorations</h2>
          <Link to="/new" className="text-link">
            Capture a fresh idea →
          </Link>
        </header>
        <div className="grid">
          {recent.map((exp) => (
            <ExperimentCard key={exp.id} experiment={exp} />
          ))}
        </div>
      </section>

      <section className="section">
        <header className="section__header">
          <h2>All experiments</h2>
          <p className="muted">A chronological catalog you can branch from at any time.</p>
        </header>
        <div className="stack">
          {experiments.map((exp) => (
            <ExperimentCard key={exp.id} experiment={exp} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
