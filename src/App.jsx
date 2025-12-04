import { Routes, Route } from 'react-router-dom';
import ExperimentDetail from './pages/ExperimentDetail';
import ExperimentForm from './pages/ExperimentForm';
import Home from './pages/Home';
import Layout from './components/Layout';
import { useExperiments } from './hooks/useExperiments';

function App() {
  const { experiments, addExperiment, addCommentary, duplicateExperiment } = useExperiments();

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home experiments={experiments} />} />
        <Route
          path="experiments/:id"
          element={<ExperimentDetail experiments={experiments} addCommentary={addCommentary} />}
        />
        <Route
          path="experiments/:id/duplicate"
          element={
            <ExperimentForm
              experiments={experiments}
              addExperiment={addExperiment}
              duplicateExperiment={duplicateExperiment}
            />
          }
        />
        <Route
          path="/new"
          element={<ExperimentForm experiments={experiments} addExperiment={addExperiment} duplicateExperiment={duplicateExperiment} />}
        />
      </Route>
    </Routes>
  );
}

export default App;
