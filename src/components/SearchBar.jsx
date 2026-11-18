import { useState } from "react";
import { Search } from "lucide-react";

function SearchBar({ onSearch }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) onSearch(text.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search by title, author or subject"
          aria-label="Search books"
          className="w-full rounded-lg bg-white py-3 pl-11 pr-4 text-ink placeholder:text-slate-400 focus:outline-2 focus:outline-accent"
        />
      </div>
      <button className="rounded-lg bg-accent px-6 font-medium text-ink hover:bg-accent-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
        Search
      </button>
    </form>
  );
}

export default SearchBar;