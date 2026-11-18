import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getBookById } from "../services/booksApi";
import Cover from "../components/Cover";
import Message from "../components/Message";

function BookDetailsPage() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getBookById(id)
      .then(setBook)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading || error) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-10">
        <Message text={error || "Loading book…"} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-6 py-10">
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm font-medium text-brand hover:underline"
      >
        <ArrowLeft size={16} /> Back to search
      </Link>

      <div className="mt-8 grid gap-10 md:grid-cols-[260px_1fr]">
        <div className="mx-auto w-48 md:w-full">
          <Cover title={book.title} cover={book.cover} />
        </div>

        <div>
          <h1 className="font-serif text-4xl font-bold leading-tight md:text-5xl">
            {book.title}
          </h1>
          <p className="mt-3 text-lg text-slate-600">
            by {book.authors.join(", ") || "Unknown author"}
          </p>
          {book.year && (
            <p className="mt-1 text-sm text-slate-500">First published {book.year}</p>
          )}

          <h2 className="mt-8 font-serif text-xl font-bold">About this book</h2>
          <p className="mt-2 max-w-[65ch] whitespace-pre-line font-serif text-lg leading-relaxed text-slate-700">
            {book.description || "No description available for this book."}
          </p>

          <a
            href={book.link}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 font-medium text-white hover:bg-brand-dark"
          >
            Read preview on Google Books <ExternalLink size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}

export default BookDetailsPage;