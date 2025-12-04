export const seedExperiments = [
  {
    id: 'city-greenspace-story',
    title: 'Greenspace vs. Heat Islands',
    createdAt: '2024-11-03T15:30:00Z',
    updatedAt: '2024-11-04T18:00:00Z',
    visualization: {
      summary: 'D3 area/line combo showing surface temperature and tree canopy coverage by neighborhood.',
      type: 'area-line overlay',
    },
    meta: {
      dataSources: ['Local climate API CSV export', 'OpenStreetMap tree canopy tiles'],
      tools: ['D3 streams/area', 'TopoJSON neighborhood shapes'],
      runContext: 'Vite + React local dev server',
      notes: 'Used blending to compare canopy coverage and land surface temps.',
    },
    description:
      'Explores whether blocks with more tree canopy are seeing lower late-afternoon surface temperatures. Includes a toggle to highlight neighborhoods with <20% canopy.',
    commentary: [
      {
        id: 'c1',
        createdAt: '2024-11-03T16:00:00Z',
        body: 'Swapped to a dual-axis layout; need to test with better color contrast.',
      },
      {
        id: 'c2',
        createdAt: '2024-11-04T12:15:00Z',
        body: 'Shaded the canopy area and added hover tooltips for temp deltas.',
      },
    ],
    tags: ['climate', 'urban planning', 'multivariate'],
  },
  {
    id: 'disc-golf-rounds',
    title: 'Disc golf scoring flow',
    createdAt: '2024-12-10T20:45:00Z',
    updatedAt: '2024-12-11T09:20:00Z',
    visualization: {
      summary: 'Hole-by-hole stroke differentials rendered as a step chart with per-hole annotations.',
      type: 'step chart',
    },
    meta: {
      dataSources: ['UDisc live API snapshot'],
      tools: ['D3 scales + transitions'],
      runContext: 'Local CSV downloaded from live scoring feed',
      notes: 'Looking at pacing swings; color-coding birdies/eagles.',
    },
    description:
      'Tracks strokes gained against card mates across 18 holes. Includes quick filters for MPO/FPO and highlights any 3+ stroke swings.',
    commentary: [
      {
        id: 'c3',
        createdAt: '2024-12-10T21:10:00Z',
        body: 'Added stroke-swing markers; may swap to smoothed transitions.',
      },
      {
        id: 'c4',
        createdAt: '2024-12-11T09:15:00Z',
        body: 'Experimented with stacked ribbons for teammate comparisons.',
      },
    ],
    tags: ['sports', 'streamgraph', 'live data'],
  },
  {
    id: 'profile-radar',
    title: 'Profile radar tiles',
    createdAt: '2025-01-17T10:05:00Z',
    updatedAt: '2025-01-17T14:30:00Z',
    visualization: {
      summary: 'Small multiples of radar charts for comparing multivariate profiles.',
      type: 'radar small multiples',
    },
    meta: {
      dataSources: ['Mock user profile JSON'],
      tools: ['D3 radial scales'],
      runContext: 'Local mocked data through Vite dev server',
      notes: 'Focus on layout and label legibility.',
    },
    description:
      'Grid of radar tiles that let me compare archetypes (analyst, explorer, maker). Trying label angles that stay horizontal where possible.',
    commentary: [
      {
        id: 'c5',
        createdAt: '2025-01-17T11:00:00Z',
        body: 'Tested semi-transparent fills; improves comparison but needs legend cleanup.',
      },
      {
        id: 'c6',
        createdAt: '2025-01-17T14:00:00Z',
        body: 'Added quick toggle to isolate one archetype at a time.',
      },
    ],
    tags: ['multivariate', 'profile'],
  },
];
