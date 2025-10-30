import React from 'react';

const WatchlistPanel = ({ watchlist, dispatch }) => {
  return (
    <aside className="watchlist-panel">
      <div className="watchlist-header">
        <h2>Gösterime Girecekler</h2>
        {watchlist.length > 0 && (
          <button 
            className="clear-watchlist-btn"
            onClick={() => dispatch({ type: 'CLEAR_WATCHLIST' })}
          >
            Temizle
          </button>
        )}
      </div>
      {watchlist.length === 0 ? (
        <p>Listeniz boş.</p>
      ) : (
        <ul>
          {watchlist.map((show) => (
            <li key={show.id}>
              <span>{show.name}</span>
              <button onClick={() => dispatch({ type: 'REMOVE_WATCHLIST', payload: { id: show.id } })}>
                Kaldır
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
};

export default WatchlistPanel;