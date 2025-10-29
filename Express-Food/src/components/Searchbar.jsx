import React, { useState } from 'react';
import "../assets/css/Body.css";

const SearchBar = ({ onSearch, onReset, isFiltered }) => {
  const [searchInputText, setSearchInputText] = useState("");

  const handleSearch = () => {
    onSearch(searchInputText);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className='search-bar'>
      <input
        type="text"
        id='search-input'
        data-testid="searchInput"
        className='search-input border border-gray-300 p-4 rounded-xl m-2'
        value={searchInputText}
        onChange={(e) => setSearchInputText(e.target.value)}
        placeholder="Search restaurants..."
        onKeyPress={handleKeyPress}
      />
      <button className='search-button px-6  bg-slate-300 hover:bg-slate-600 hover:text-white rounded-xl' onClick={handleSearch}>Search</button>
    </div>
  );
};

export default SearchBar;