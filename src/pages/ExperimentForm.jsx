import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const defaultForm = {
  title: '',
  description: '',
  visualizationSummary: '',
  visualizationType: '',
  dataSources: '',
  tools: '',
  runContext: '',
  notes: '',
  tags: '',
};

export function ExperimentForm({ experiments, addExperiment, duplicateExperiment }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const source = useMemo(() => experiments.find((exp) => exp.id === id), [experiments, id]);
  const [form, setForm] = useState(defaultForm);

  useEffect(() => {
    if (source) {
      setForm({
        title: `${source.title} (branch)`
          .replace(/\(branch\) \(branch\)/, '(branch)')
          .trim(),
        description: source.description || '',
        visualizationSummary: source.visualization?.summary || '',
        visualizationType: source.visualization?.type || '',
        dataSources: (source.meta?.dataSources || []).join(', '),
        tools: (source.meta?.tools || []).join(', '),
        runContext: source.meta?.runContext || '',
        notes: source.meta?.notes || '',
        tags: (source.tags || []).join(', '),
      });
    }
  }, [source]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      visualization: {
        summary: form.visualizationSummary.trim(),
        type: form.visualizationType.trim() || 'custom',
      },
      meta: {
        dataSources: form.dataSources
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        tools: form.tools
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
        runContext: form.runContext.trim(),
        notes: form.notes.trim(),
      },
      tags: form.tags
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
    };

    if (!payload.title) return;

    if (source) {
      const created = duplicateExperiment(source.id, payload);
      navigate(`/experiments/${created.id}`);
    } else {
      const created = addExperiment(payload);
      navigate(`/experiments/${created.id}`);
    }
  };

  return (
    <div className="page">
      <div className="page__intro">
        <div>
          <p className="eyebrow">{source ? 'Branch an experiment' : 'Start from scratch'}</p>
          <h1>{source ? 'Duplicate experiment' : 'New experiment'}</h1>
          <p className="lede">Fill in the basics so we can iterate on visuals and prompts quickly.</p>
        </div>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Title
            <input name="title" value={form.title} onChange={handleChange} required placeholder="e.g. Tide pools as radial flows" />
          </label>

          <label>
            Visualization summary
            <input
              name="visualizationSummary"
              value={form.visualizationSummary}
              onChange={handleChange}
              placeholder="What should the chart show?"
            />
          </label>

          <label>
            Visualization type
            <input name="visualizationType" value={form.visualizationType} onChange={handleChange} placeholder="bar, radial, streamgraph..." />
          </label>

          <label>
            Data sources
            <input name="dataSources" value={form.dataSources} onChange={handleChange} placeholder="CSV link, API, etc." />
          </label>

          <label>
            Tools / libraries
            <input name="tools" value={form.tools} onChange={handleChange} placeholder="D3, TopoJSON, Observable, ..." />
          </label>

          <label>
            Runtime / context
            <input name="runContext" value={form.runContext} onChange={handleChange} placeholder="Local Vite, Observable notebook, etc." />
          </label>

          <label>
            Tags
            <input name="tags" value={form.tags} onChange={handleChange} placeholder="comma-separated" />
          </label>
        </div>

        <label>
          Description
          <textarea name="description" value={form.description} onChange={handleChange} rows={3} />
        </label>

        <label>
          Build notes
          <textarea name="notes" value={form.notes} onChange={handleChange} rows={3} placeholder="Setup steps or TODOs" />
        </label>

        <div className="form__actions">
          <button type="submit" className="button">
            {source ? 'Create branch' : 'Create experiment'}
          </button>
          <button type="button" className="button ghost" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ExperimentForm;
