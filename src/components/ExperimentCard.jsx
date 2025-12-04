import { Link } from 'react-router-dom';

const formatDate = (value) => new Date(value).toLocaleString();

export function ExperimentCard({ experiment }) {
  return (
    <article className="experiment-card">
      <header className="experiment-card__header">
        <div>
          <p className="eyebrow">{experiment.visualization?.type || 'Custom viz'}</p>
          <h3 className="experiment-card__title">{experiment.title}</h3>
          <p className="experiment-card__summary">{experiment.visualization?.summary}</p>
        </div>
        <div className="experiment-card__dates">
          <span className="badge">Updated {formatDate(experiment.updatedAt || experiment.createdAt)}</span>
        </div>
      </header>
      <p className="experiment-card__description">{experiment.description}</p>
      <div className="experiment-card__footer">
        <div className="tag-row">
          {(experiment.tags || []).map((tag) => (
            <span key={tag} className="pill">
              {tag}
            </span>
          ))}
        </div>
        <div className="experiment-card__actions">
          <Link className="button ghost" to={`/experiments/${experiment.id}`}>
            View
          </Link>
          <Link className="button" to={`/experiments/${experiment.id}/duplicate`}>
            Branch
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ExperimentCard;
