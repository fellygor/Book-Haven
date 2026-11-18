import { Link } from "react-router-dom";
import Cover from "./Cover";

function BookCard({ book }) {
  const { id, title, authors, year, cover } = book;
  
  return (
    <Link
      to={`/book/${id}`}
      className="group block rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      <div className="transition-transform duration-200 group-hover:-translate-y-1">
        <Cover title={title} cover={cover} />
      </div>
      <h3 className="mt-3 line-clamp-2 font-serif text-base font-bold leading-snug group-hover:underline">
        {title}
      </h3>
      <p className="mt-0.5 line-clamp-1 text-sm text-slate-600">
        {authors || "Unknown author"}
      </p>
      {year && <p className="text-xs text-slate-500">{year}</p>}
    </Link>
  );
}

export default BookCard;