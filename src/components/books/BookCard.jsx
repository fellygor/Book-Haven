import { Link } from "react-router-dom";

function BookCard({ book }) {
  const info = book?.volumeInfo || {};

  const title = info.title || "Untitled";
  const author = info.authors?.join(", ") || "Unknown Author";
  const thumbnail =
    info.imageLinks?.thumbnail ||
    "https://via.placeholder.com/150x225?text=No+Cover";

  const year = info.publishedDate?.slice(0, 4) || "N/A";

  const handlePreviewClick = (e) => {
    e.stopPropagation(); // prevent Link navigation
    window.open(info.previewLink, "_blank");
  };

  return (
    <div className="group relative flex flex-col h-full bg-white rounded-xl border shadow-sm overflow-hidden hover:shadow-lg transition">
      
      <Link to={`/book/${book.id}`} className="flex flex-col h-full">
        
        {/* Book Cover */}
        <div className="relative aspect-[2/3] w-full bg-gray-100 overflow-hidden">
          <img
            src={thumbnail}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition"> </div>


          {/* Preview Button Overlay */}
          {info.previewLink && (
            <button
              onClick={handlePreviewClick}
              className="absolute bottom-3 right-3 bg-white text-black text-xs px-3 py-1.5 rounded-full shadow opacity-0 group-hover:opacity-100 transition hover:scale-105"
            >
              Preview
            </button>
          )}
        </div>

        {/* Book Info */}
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-semibold text-sm line-clamp-2 text-slate-800">
            {title}
          </h3>

          <p className="text-xs text-slate-500 mt-1 line-clamp-1">
            {author}
          </p>

          <div className="flex justify-between mt-auto pt-3 text-xs text-slate-400">
            <span>{year}</span>
          </div>
        </div>

      </Link>
    </div>
  );
}

export default BookCard;