import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

const formatDate = (value) => new Date(value).toLocaleString();

export function ExperimentDetail({ experiments, addCommentary }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const experiment = experiments.find((exp) => exp.id === id);
  const [note, setNote] = useState('');

  if (!experiment) {
    return (
      <div className="page">
        <p className="muted">Experiment not found.</p>
        <Link className="button" to="/">
          Back to home
        </Link>
      </div>
    );
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!note.trim()) return;
    addCommentary(experiment.id, note.trim());
    setNote('');
  };

  return (
    <div className="page">
      <div className="page__intro">
        <div>
          <p className="eyebrow">{experiment.visualization?.type || 'Custom visualization'}</p>
          <h1>{experiment.title}</h1>
          <p className="lede">{experiment.description}</p>
          <div className="meta-row">
            <span className="badge">Created {formatDate(experiment.createdAt)}</span>
            <span className="badge ghost">Last touched {formatDate(experiment.updatedAt || experiment.createdAt)}</span>
          </div>
          <div className="tag-row">
            {(experiment.tags || []).map((tag) => (
              <span key={tag} className="pill">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="cta column">
          <Link className="button" to={`/experiments/${experiment.id}/duplicate`}>
            Branch this idea
          </Link>
          <button type="button" className="button ghost" onClick={() => navigate(-1)}>
            Go back
          </button>
        </div>
      </div>

      <section className="section">
        <header className="section__header">
          <h2>Visualization snapshot</h2>
          <p className="muted">Drop in a screenshot, live chart, or embed when you have one.</p>
        </header>
        <div className="viz-placeholder">
          <div className="viz-preview">{experiment.visualization?.summary}</div>
          <p className="muted small">Placeholder — wire in a real D3 component as you iterate.</p>
        </div>
      </section>

      <section className="section two-column">
        <div>
          <h3>Meta</h3>
          <dl className="meta-list">
            <div>
              <dt>Data sources</dt>
              <dd>{experiment.meta?.dataSources?.join(', ') || 'TBD'}</dd>
            </div>
            <div>
              <dt>Tools</dt>
              <dd>{experiment.meta?.tools?.join(', ') || 'Add tools used'}</dd>
            </div>
            <div>
              <dt>Run context</dt>
              <dd>{experiment.meta?.runContext || 'Local run'}</dd>
            </div>
            <div>
              <dt>Notes</dt>
              <dd>{experiment.meta?.notes || 'Add build/setup notes'}</dd>
            </div>
          </dl>
        </div>
        <div>
          <h3>Commentary</h3>
          <ol className="timeline">
            {(experiment.commentary || []).map((item) => (
              <li key={item.id}>
                <p className="eyebrow">{formatDate(item.createdAt)}</p>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
          <form className="note-form" onSubmit={handleSubmit}>
            <label htmlFor="note">Add a note</label>
            <textarea
              id="note"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="What did you try? What should change next?"
              rows={4}
            />
            <button className="button" type="submit">
              Save note
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default ExperimentDetail;
