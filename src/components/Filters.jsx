import React from 'react';

const Filters = ({ dispatch, filters, query }) => {

  const handleQueryChange = (e) => {
    dispatch({ type: 'SET_QUERY', payload: e.target.value });
  };
  
  const handleFilterChange = (e) => {
    dispatch({ type: 'SET_FILTERS', payload: { [e.target.name]: e.target.value } });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  }

  return (
    <form className="filters-form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Bir dizi arayın..."
        value={query}
        onChange={handleQueryChange}
        style={{gridColumn: "1 / -1"}}
      />
      <select name="genre" value={filters.genre} onChange={handleFilterChange}>
        <option value="all">Tüm Türler</option>
        <option value="Drama">Drama</option>
        <option value="Comedy">Comedy</option>
        <option value="Action">Action</option>
        <option value="Thriller">Thriller</option>
        <option value="Science-Fiction">Science-Fiction</option>
      </select>
      <select name="language" value={filters.language} onChange={handleFilterChange}>
        <option value="all">Tüm Diller</option>
        <option value="English">English</option>
        <option value="Japanese">Japanese</option>
        <option value="Korean">Korean</option>
      </select>
      <select name="rating" value={filters.rating} onChange={handleFilterChange}>
        <option value="0">Tüm Puanlar</option>
        <option value="8">8+</option>
        <option value="7">7+</option>
        <option value="6">6+</option>
      </select>
    </form>
  );
};

export default Filters;