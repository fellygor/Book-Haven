import { Link } from "react-router-dom";

function BookCard({ book }) {
  const info = book?.volumeInfo || {};

  const title = info.title || "Untitled";
  const author = info.authors?.join(", ") || "Unknown Author";
  const thumbnail =
    info.imageLinks?.thumbnail ||
    "https://via.placeholder.com/150x225?text=No+Cover";

  const year = info.publishedDate?.slice(0, 4) || "N/A";

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border shadow-sm overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <Link
      to={`/book/${book.id}`}
      className="flex flex-col h-full bg-white rounded-xl border shadow-sm overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg"
      >
      {/* Book Cover */}
      <div className="aspect-[2/3] w-full bg-gray-100 overflow-hidden">
        <a
          href={info.previewLink}
          target="_blank"
          rel="noopener noreferrer"
        >
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        </a>
      </div>

      {/* Book Info */}
      <div className="p-4 flex flex-col flex-grow">
        
        {/* Title */}
        <h3 className="font-semibold text-sm line-clamp-2 text-slate-800 leading-tight">
          {title}
        </h3>

        {/* Author */}
        <p className="text-xs text-slate-500 mt-1 line-clamp-1">
          {author}
        </p>

        {/* Metadata */}
        <div className="flex items-center justify-between mt-auto pt-3 text-xs text-slate-400">
          <span>{year}</span>
        </div>
      </div>
      </Link>
    </div>

  );
}

export default BookCard;