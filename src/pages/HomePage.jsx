import { useState, useEffect } from "react";
import { searchBooks } from "../services/booksApi";
import SearchBar from "../components/SearchBar";
import BookCard from "../components/BookCard";
import Message from "../components/Message";

const TOPICS = ["Fiction", "Fantasy", "History", "Science", "Programming", "Business"];

function HomePage() {
  const [books, setBooks] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (q) => {
    setQuery(q);
    setLoading(true);
    setError("");
    try {
      setBooks(await searchBooks(q));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Load some books when the page first opens
  useEffect(() => {
    handleSearch("fiction");
  }, []);

  return (
    <>
      <header className="bg-brand text-white">
        <div className="mx-auto max-w-6xl px-6 pb-12 pt-8">
          <p className="font-serif text-xl font-bold">Book Haven</p>

          <h1 className="mt-12 max-w-xl font-serif text-4xl font-bold leading-tight md:text-5xl">
            Find your next book
          </h1>
          <p className="mt-3 max-w-md text-sky-100">
            Search millions of titles by name, author or subject.
          </p>

          <div className="mt-6 max-w-xl">
            <SearchBar onSearch={handleSearch} />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {TOPICS.map((topic) => {
              const active = query.toLowerCase() === topic.toLowerCase();
              return (
                <button
                  key={topic}
                  onClick={() => handleSearch(topic)}
                  className={`rounded-full px-4 py-1.5 text-sm transition ${
                    active
                      ? "bg-white font-medium text-brand"
                      : "border border-white/30 text-white hover:bg-white/10"
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        {query && (
          <div className="mb-8 flex items-baseline justify-between gap-4">
            <h2 className="font-serif text-2xl font-bold">Results for “{query}”</h2>
            {!loading && !error && (
              <span className="text-sm text-slate-500">{books.length} books</span>
            )}
          </div>
        )}

        {error && <Message text={error} />}
        {!loading && !error && books.length === 0 && (
          <Message text="No books found. Try a different title or author." />
        )}

        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {loading
            ? Array.from({ length: 10 }, (_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[2/3] rounded-sm bg-slate-200" />
                  <div className="mt-3 h-4 w-4/5 rounded bg-slate-200" />
                  <div className="mt-2 h-3 w-1/2 rounded bg-slate-200" />
                </div>
              ))
            : books.map((book) => <BookCard key={book.id} book={book} />)}
        </div>
      </main>
    </>
  );
}

export default HomePage;