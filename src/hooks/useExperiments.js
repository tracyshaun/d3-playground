import { useEffect, useMemo, useState } from 'react';
import { seedExperiments } from '../data/seedExperiments';

const STORAGE_KEY = 'd3-playground-experiments';

const withTimestamps = (experiments) =>
  experiments.map((exp) => ({
    ...exp,
    createdAt: exp.createdAt || new Date().toISOString(),
    updatedAt: exp.updatedAt || exp.createdAt || new Date().toISOString(),
    commentary: exp.commentary || [],
    tags: exp.tags || [],
  }));

const getInitialState = () => {
  if (typeof window === 'undefined') return seedExperiments;
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (!stored) return withTimestamps(seedExperiments);
  try {
    const parsed = JSON.parse(stored);
    if (Array.isArray(parsed)) return withTimestamps(parsed);
  } catch (error) {
    console.warn('Failed to parse stored experiments', error);
  }
  return withTimestamps(seedExperiments);
};

const makeId = (title) => {
  const base = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const random = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID().slice(0, 8) : `${Date.now()}`;
  return `${base || 'experiment'}-${random}`;
};

export function useExperiments() {
  const [experiments, setExperiments] = useState(getInitialState);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(experiments));
  }, [experiments]);

  const addExperiment = (data) => {
    const id = data.id || makeId(data.title);
    const now = new Date().toISOString();
    const newExp = {
      ...data,
      id,
      createdAt: data.createdAt || now,
      updatedAt: now,
      commentary: data.commentary || [],
      tags: data.tags || [],
      visualization: data.visualization || { summary: 'Untitled visualization', type: 'custom' },
      meta: data.meta || {},
    };
    setExperiments((prev) => [newExp, ...prev]);
    return newExp;
  };

  const updateExperiment = (id, updates) => {
    setExperiments((prev) =>
      prev.map((exp) => (exp.id === id ? { ...exp, ...updates, updatedAt: new Date().toISOString() } : exp)),
    );
  };

  const addCommentary = (id, body) => {
    const createdAt = new Date().toISOString();
    const note = {
      id: makeId('comment'),
      body,
      createdAt,
    };
    setExperiments((prev) =>
      prev.map((exp) =>
        exp.id === id
          ? { ...exp, commentary: [...(exp.commentary || []), note], updatedAt: createdAt }
          : exp,
      ),
    );
    return note;
  };

  const duplicateExperiment = (id, overrides = {}) => {
    const source = experiments.find((exp) => exp.id === id);
    if (!source) return null;
    const now = new Date().toISOString();
    const cloned = {
      ...source,
      ...overrides,
      id: makeId(overrides.title || `${source.title} copy`),
      createdAt: now,
      updatedAt: now,
      commentary: [],
    };
    setExperiments((prev) => [cloned, ...prev]);
    return cloned;
  };

  const sorted = useMemo(
    () =>
      [...experiments].sort(
        (a, b) => new Date(b.updatedAt || b.createdAt).getTime() - new Date(a.updatedAt || a.createdAt).getTime(),
      ),
    [experiments],
  );

  return {
    experiments: sorted,
    addExperiment,
    updateExperiment,
    addCommentary,
    duplicateExperiment,
    getById: (id) => experiments.find((exp) => exp.id === id),
  };
}
