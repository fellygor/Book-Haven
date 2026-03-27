const BASE_URL = "https://www.googleapis.com/books/v1/volumes";

export const searchBooks = async (query) => {
  const response = await fetch(`${BASE_URL}?q=${query}&maxResults=10`);
  const data = await response.json();
  return data.items;
};
export const getBooks = async () => {
  const response = await fetch(`${BASE_URL}?q=maxResults=20`);
  const data = await response.json();
  return data.items;
};

export const getBookById = async (id) => {
  const response = await fetch(`${BASE_URL}/${id}`);
  return await response.json();
};