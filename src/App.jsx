import React, { useState } from 'react';
import { useShows } from './hooks/useShows';
import Home from './pages/Home';
import ShowDetail from './components/ShowDetail';
import './index.css';

function App() {
  const { state, dispatch } = useShows();
  const [selectedShowId, setSelectedShowId] = useState(null);

  const handleShowDetails = (id) => {
    setSelectedShowId(id);
  };

  const handleGoBack = () => {
    setSelectedShowId(null);
  };

  return (
    <div className="App">
      <div style={{ display: selectedShowId ? 'none' : 'block' }}>
        <Home
          appState={state}
          dispatch={dispatch}
          onShowDetails={handleShowDetails}
        />
      </div>
      {selectedShowId && (
        <ShowDetail
          showId={selectedShowId}
          onGoBack={handleGoBack}
          dispatch={dispatch}
        />
      )}
    </div>
  );
}

export default App;