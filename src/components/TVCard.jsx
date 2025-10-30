import React from 'react';

const TVCard = ({ show, dispatch, onShowDetails }) => {
  const removeTags = (html) => {
    if (!html) return "";
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
  };
  
  return (
    <div className="tv-card">
      <img src={show.image?.medium || 'https://via.placeholder.com/210x295?text=Görsel+Yok'} alt={show.name} />
      <div className="tv-card-info">
        <h3>{show.name || 'İsimsiz'}</h3>

        <div className="card-tags">
          {show.rating?.average && (
            <span className="tag rating-tag">⭐ {show.rating.average}</span>
          )}
          {show.language && (
            <span className="tag language-tag">{show.language}</span>
          )}
          {(show.genres || []).slice(0, 2).map((genre) => (
            <span key={genre} className="tag genre-tag">{genre}</span>
          ))}
        </div>

        <p className="summary">{show.summary ? removeTags(show.summary).substring(0, 100) + '...' : 'Özet mevcut değil.'}</p>
        
        <div className="card-buttons">
          <button onClick={() => onShowDetails(show.id)}>Detay</button>
          <button onClick={() => dispatch({ type: 'ADD_WATCHLIST', payload: show })}>Listeye Ekle</button>
        </div>
      </div>
    </div>
  );
};

export default TVCard;