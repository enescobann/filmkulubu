import React, { useState } from 'react';

const SearchBox = ({ dispatch }) => {
  const [term, setTerm] = useState('friends');

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch({ type: 'SET_QUERY', payload: term });
  };

  return (
    <form onSubmit={handleSearch} className="search-box">
      <input
        type="text"
        value={term}
        onChange={(e) => setTerm(e.target.value)}
        placeholder="Dizi ara..."
      />
      <button type="submit">Ara</button>
    </form>
  );
};

export default SearchBox;