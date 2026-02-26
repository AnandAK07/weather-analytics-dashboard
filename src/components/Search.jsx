import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addFavorite } from '../features/favorites/favoritesSlice';
import { searchCities } from '../features/weather/weatherAPI';

const Search = () => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleChange = async (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.length > 2) {
      setLoading(true);
      try {
        const results = await searchCities(value);
        setSuggestions(results);
      } catch (error) {
        console.error('Search failed', error);
      } finally {
        setLoading(false);
      }
    } else {
      setSuggestions([]);
    }
  };

  const handleSelect = (city) => {
    dispatch(addFavorite(city));
    setQuery('');
    setSuggestions([]);
  };

  return (
    <div className="relative w-full max-w-md mx-auto md:mx-0">
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder="Search for a city..."
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      {loading && <div className="absolute right-3 top-3 text-gray-400">Loading...</div>}
      {suggestions.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {suggestions.map((city, idx) => (
            <li
              key={idx}
              onClick={() => handleSelect(city)}
              className="px-4 py-2 hover:bg-blue-50 cursor-pointer transition-colors"
            >
              {city}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Search;