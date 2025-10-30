import React, { useState, useEffect } from 'react';
import { getShowDetails, getShowEpisodes } from '../api/tvmaze';
import Spinner from './Spinner';

const ShowDetail = ({ showId, onGoBack }) => {
  const [details, setDetails] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const [detailsData, episodesData] = await Promise.all([
          getShowDetails(showId),
          getShowEpisodes(showId),
        ]);
        setDetails(detailsData);
        setEpisodes(episodesData);
      } catch (err) {
        setError('Detaylar yüklenirken bir sorun oluştu.');
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [showId]);

  const removeTags = (html) => {
    if (!html) return '';
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return doc.body.textContent || "";
  };

  if (loading) return <Spinner />;
  if (error) return <div className="error-message">{error}</div>;

  return (
    <div className="show-detail-container">
      <button onClick={onGoBack} className="back-button">← Ana Sayfaya Dön</button>
      {details && (
        <>
          <div className="show-detail-content">
            <img src={details.image?.original || 'https://via.placeholder.com/300x420?text=Görsel+Yok'} alt={details.name} />
            <div className="show-detail-info">
              <h1>{details.name}</h1>
              <p className="summary">{removeTags(details.summary)}</p>
              
              <div className="show-meta-data">
                <p><strong>Kategoriler:</strong> {details.genres?.join(', ') || 'Belirtilmemiş'}</p>
                <p><strong>Dil:</strong> {details.language || 'Bilinmiyor'}</p>
                <p><strong>Puan:</strong> {details.rating?.average || 'N/A'} (TVMaze)</p>
                {details.externals?.imdb && (
                  <p>
                    <strong>IMDB:</strong> 
                    <a href={`https://www.imdb.com/title/${details.externals.imdb}`} target="_blank" rel="noopener noreferrer">
                      IMDB Sayfasını Ziyaret Et
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>

          <h2>Bölümler</h2>
          <ul className="episodes-list">
            {episodes.map(ep => (
              <li key={ep.id}>
                <div className="episode-info">
                    <span className="episode-number">
                        S{String(ep.season).padStart(2, '0')}E{String(ep.number).padStart(2, '0')}
                    </span>
                    <span className="episode-name">{ep.name}</span>
                </div>
                <div className="episode-details">
                    <span className="episode-airdate">Tarih: {ep.airdate || '-'}</span>
                    <span className="episode-runtime">Süre: {ep.runtime || '?'} dk</span>
                    <a href={ep.url} target="_blank" rel="noopener noreferrer" className="episode-link-button">
                        TVMaze'de Gör
                    </a>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

export default ShowDetail;