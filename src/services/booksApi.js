const BASE_URL = "https://www.googleapis.com/books/v1/volumes";
const API_KEY = import.meta.env.VITE_BOOKS_API_KEY; // optional, but avoids 429s
const keyParam = API_KEY ? `&key=${API_KEY}` : "";

// Cache by URL so the same request is only sent once
const cache = new Map();

function getJson(url) {
  if (cache.has(url)) return cache.get(url);

  const request = fetch(url).then((res) => {
    if (res.status === 429) {
      throw new Error("Too many requests. Please wait a minute and try again.");
    }
    if (!res.ok) throw new Error("Something went wrong. Please try again.");
    return res.json();
  });

  cache.set(url, request);
  request.catch(() => cache.delete(url)); // allow retry after a failure
  return request;
}

// Google returns http:// links and a small image; fix both
function getCover(imageLinks) {
  const url = imageLinks?.thumbnail || imageLinks?.smallThumbnail;
  return url
    ? url.replace("http://", "https://").replace("zoom=1", "zoom=2")
    : null;
}

// Descriptions can contain HTML; convert to plain text (avoids XSS)
function toPlainText(html = "") {
  const withBreaks = html.replace(/<(br|\/p)\s*\/?>/gi, "\n");
  return new DOMParser()
    .parseFromString(withBreaks, "text/html")
    .body.textContent.trim();
}

// Convert Google's shape into the simple shape the components use
function toBook(item) {
  const info = item.volumeInfo || {};
  return {
    id: item.id,
    title: info.title || "Untitled",
    authors: info.authors || [],
    year: info.publishedDate?.slice(0, 4) || "",
    cover: getCover(info.imageLinks),
    description: toPlainText(info.description),
    link: info.previewLink || info.infoLink,
  };
}

export async function searchBooks(query) {
  const data = await getJson(
    `${BASE_URL}?q=${encodeURIComponent(query)}&maxResults=20${keyParam}`
  );
  return (data.items || []).map(toBook);
}

export async function getBookById(id) {
  const item = await getJson(`${BASE_URL}/${id}?${keyParam.slice(1)}`);
  return toBook(item);
}