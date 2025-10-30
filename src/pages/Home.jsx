import React from 'react';
import Filters from '../components/Filters';
import TVList from '../components/TVList';
import WatchlistPanel from '../components/WatchlistPanel';
import Footer from '../components/Footer';
import Spinner from '../components/Spinner';
import ErrorMessage from '../components/ErrorMessage';
import Pagination from '../components/Pagination';

const Home = ({ appState, dispatch, onShowDetails }) => {
  const { loading, error, data, watchlist, currentPage, showsPerPage, filters, query } = appState;

  const filteredData = data.filter(show => {
    if (!show) return false;
    const { genre, language, rating } = filters;
    const showRating = show.rating?.average || 0;
    const showGenres = show.genres || [];
    const showLanguage = show.language || '';
    const genreMatch = genre === 'all' || showGenres.includes(genre);
    const languageMatch = language === 'all' || showLanguage === language;
    const ratingMatch = rating == 0 || showRating >= rating;
    return genreMatch && languageMatch && ratingMatch;
  });

  const indexOfLastShow = currentPage * showsPerPage;
  const indexOfFirstShow = indexOfLastShow - showsPerPage;
  const currentShows = filteredData.slice(indexOfFirstShow, indexOfLastShow);
  const totalPages = Math.ceil(filteredData.length / showsPerPage);

  const handlePageChange = (pageNumber) => {
    dispatch({ type: 'SET_CURRENT_PAGE', payload: pageNumber });
  };
  
  const handlePageSizeChange = (size) => {
    dispatch({ type: 'SET_PAGE_SIZE', payload: Number(size) });
  };

  return (
    <>
      <div className="app-container">
        <main className="main-content">
          <h1>Kampüs Film Kulübü</h1>
          <Filters 
            dispatch={dispatch} 
            filters={filters} 
            query={query} 
          />
          <section className="results-section">
            {loading && <Spinner />}
            {error && <ErrorMessage message={error} onRetry={() => dispatch({ type: 'SET_QUERY', payload: query })} />}
            {!loading && !error && filteredData.length === 0 && (
              <p className="empty-message">Bu kriterlere uygun sonuç bulunamadı.</p>
            )}
            {!loading && !error && filteredData.length > 0 && (
              <>
                <TVList shows={currentShows} dispatch={dispatch} onShowDetails={onShowDetails} />
                 <Pagination 
                      currentPage={currentPage}
                      totalPages={totalPages}
                      onPageChange={handlePageChange}
                      onPageSizeChange={handlePageSizeChange}
                      showsPerPage={showsPerPage}
                  />
              </>
            )}
          </section>
        </main>
        <aside className="watchlist-panel">
          <WatchlistPanel watchlist={watchlist} dispatch={dispatch} />
        </aside>
      </div>
      <Footer />
    </>
  );
};

export default Home;