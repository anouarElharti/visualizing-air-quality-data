import React from 'react';
import { AppProvider } from './contexts/AppContext';
import { useAirQualityData } from './hooks/useAirQualityData';
import DataTable from './components/DataTable';
import Chart from './components/Chart';
import Filters from './components/Filters';
import './App.css';

const parameters = [
  'co', 'nmhc', 'c6h6', 'nox', 'no2', 
  'temperature', 'relativeHumidity', 'absoluteHumidity'
];

const AppContent: React.FC = () => {
  const {
    data,
    loading,
    error,
    selectedParameter,
    filters,
    viewMode,
    setSelectedParameter,
    setFilters,
    setViewMode,
    refetch,
  } = useAirQualityData();

  if (error) {
    return (
      <div className="app">
        <div className="error-container">
          <h2>Connection Error</h2>
          <p>{error}</p>
          {error.includes('Backend server is not running') && (
            <div className="connection-help">
              <h3>To start the backend server:</h3>
              <ol>
                <li>Open a terminal</li>
                <li>Navigate to the backend folder</li>
                <li>Run: <code>npm run start:dev</code></li>
                <li>Wait for "Backend server running on http://localhost:3001"</li>
                <li>Click Retry below</li>
              </ol>
            </div>
          )}
          <button onClick={refetch}>Retry</button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Air Quality Monitoring Dashboard</h1>
        <div className="view-toggle">
          <button
            className={viewMode === 'table' ? 'active' : ''}
            onClick={() => setViewMode('table')}
          >
            Table View
          </button>
          <button
            className={viewMode === 'chart' ? 'active' : ''}
            onClick={() => setViewMode('chart')}
          >
            Chart View
          </button>
        </div>
      </header>

      <main className="app-main">
        <Filters
          onFilterChange={setFilters}
          parameters={parameters}
          selectedParameter={selectedParameter}
          onParameterChange={setSelectedParameter}
        />

        <div className="content-container">
          {viewMode === 'table' ? (
            <DataTable data={data} loading={loading} />
          ) : (
            <Chart data={data} parameter={selectedParameter} loading={loading} />
          )}
        </div>
      </main>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
