import { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center items-center">
      <input
        type="text"
        placeholder="Search books..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className='max-w-2xl w-full shadow-xl rounded-full border border-slate-200 px-6 py-4 focus-within:ring-2 focus-within:ring-indigo-500'
      />

      <button 
        type="submit"
        className="bg-indigo-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-indigo-700 shadow-lg shadow-indigo-200"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;