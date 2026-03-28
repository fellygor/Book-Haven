import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getBookById } from '../../services/booksApi'
import { ArrowLeft, BookOpen, Star, Calendar, Hash } from "lucide-react";

function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchBook = async () => {
      try {
        const data = await getBookById(id);
        setBook(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) 
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-slate-500">
          Loading book details...
        </div>
      </div>);
  if (!book) 
    return <div className="p-20 text-center">Book not found.</div>;

  const info = book.volumeInfo;

  return (
    <div className="min-h-screen bg-white">
      {/* Back Navigation */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors mb-8"
        >
          <ArrowLeft size={20} /> Back to Search
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Left: Book Cover */}
          <div className="md:col-span-4">
            <div className="sticky top-24 shadow-2xl rounded-2xl overflow-hidden border border-slate-100">
              <img 
                src={info.imageLinks?.extraLarge || info.imageLinks?.thumbnail} 
                alt={info.title}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

          {/* Right: Book Details */}
          <div className="md:col-span-8">
            <div className="flex flex-wrap gap-2 mb-4">
              {info.categories?.map(cat => (
                <span key={cat} className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-semibold">
                  {cat}
                </span>
              ))}
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4 leading-tight">
              {info.title}
            </h1>
            <p className="text-xl text-slate-600 mb-6 italic">
              by {info.authors?.join(", ")}
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-y border-slate-100 mb-8">
              <div className="text-center md:text-left">
                <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">Pages</p>
                <div className="flex items-center gap-2 justify-center md:justify-start font-bold text-slate-800">
                  <BookOpen size={16} className="text-indigo-500"/> {info.pageCount || "N/A"}
                </div>
              </div>
              <div className="text-center md:text-left">
                <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">Published</p>
                <div className="flex items-center gap-2 justify-center md:justify-start font-bold text-slate-800">
                  <Calendar size={16} className="text-indigo-500"/> {info.publishedDate?.split('-')[0]}
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="prose prose-slate max-w-none">
              <h3 className="text-lg font-bold text-slate-900 mb-3">Description</h3>
              {/* Google Books returns HTML strings sometimes, so we use dangerouslySetInnerHTML safely */}
              <div 
                className="text-slate-600 leading-relaxed space-y-4"
                dangerouslySetInnerHTML={{ __html: info.description || "No description available." }}
              />
            </div>

            <div className="mt-10">
               <a 
                 href={info.previewLink} 
                 target="_blank" 
                 rel="noreferrer"
                 className="inline-flex items-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
               >
                 Read Free Preview
               </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookDetail;