import React from 'react';
import TVCard from './TVCard';

const TVList = ({ shows, dispatch, onShowDetails }) => {
  return (
    <div className="tv-list">
      {shows.map((show) => (
        <TVCard key={show.id} show={show} dispatch={dispatch} onShowDetails={onShowDetails} />
      ))}
    </div>
  );
};

export default TVList;