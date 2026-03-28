import { useState, useEffect } from "react";
import { searchBooks } from "../services/booksApi";
import BookCard from "../components/books/BookCard";
import BookSkeleton from "../components/books/BookSkeleton";
import SearchBar from "../components/common/SearchBar";
import Navbar from "../components/common/Navbar";

function Home() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState("Bestsellers");

  const categories = [
    "Programming",
    "Business",
    "Fiction",
    "History",
    "Science",
    "Design"
  ];

  const handleSearch = async (query, categoryName = null) => {
    if (!query.trim()) return;
    setIsLoading(true);
    
    // If a category was clicked, track it; if a user typed, clear category highlight
    setActiveCategory(categoryName);

    try {
      const results = await searchBooks(query);
      setBooks(results || []);
    } catch (error) {
      console.error("Search failed", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    handleSearch("bestsellers", "Bestsellers");
  }, []);

  return (
    <div className="bg-slate-50 min-h-screen">

      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-slate-900 mb-4 tracking-tight">
            Find your next <span className="text-indigo-600 italic">literary escape.</span>
          </h1>
          <p className="text-slate-500 text-lg mb-8 max-w-xl mx-auto">
            Explore millions of titles from the Google Books library with a single search.
          </p>
          <div className="max-w-2xl mx-auto">
            <SearchBar onSearch={(q) => handleSearch(q, null)} />
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 -mt-8 relative z-10">
        <div className="bg-white p-4 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 md:pb-0 no-scrollbar justify-start md:justify-center">
            <span className="text-sm font-semibold text-slate-400 mr-2 hidden md:block">Top Categories:</span>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleSearch(category, category)}
                className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* RESULTS SECTION */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-800">
            {activeCategory ? `${activeCategory} Books` : "Search Results"}
          </h2>
          <span className="text-sm text-slate-400">{books.length} titles found</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8">
          {isLoading ? (
            // Render 10 skeletons in the grid
            Array(10).fill(0).map((_, i) => <BookSkeleton key={i} />)
          ) : books.length > 0 ? (
            books.map((book) => 
              <BookCard key={book.id} book={book} />)
          ) : (
            <div className="col-span-full text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
              <h3 className="text-lg font-medium text-slate-600">No books found</h3>
              <p className="text-slate-400">Try searching for a specific author or title.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default Home;