# 📚 Book Haven

Book Haven is a modern React web application that allows users to discover, search, and explore books using the Google Books API. It provides a clean and intuitive interface for browsing books, viewing detailed information, and accessing preview links.

---

## 🚀 Live Demo

👉 https://book-haven-sigma.vercel.app 

---

## ✨ Features

* 🔍 Search for books by title, author, or keyword
* 📖 View detailed book information (title, author, description, pages, publish date)
* 🖼️ Book cover previews with fallback images
* 🔗 External preview links to read books
* 🧭 Smooth navigation using React Router
* ⚡ Fast and responsive UI
* 🎨 Modern design with Tailwind CSS

---

## 🛠️ Tech Stack

* **Frontend:** React (Vite)
* **Routing:** react-router-dom
* **Styling:** Tailwind CSS
* **Icons:** lucide-react
* **API:** Google Books API

---

## 📁 Project Structure

```
src/
│
├── components/
│   ├── books/
│   │   ├── BookCard.jsx
│   │   ├── BookSkeleton.jsx
│   │
│   ├── common/
│       ├── Navbar.jsx
│       ├── SearchBar.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── BookDetail.jsx
│
├── services/
│   ├── booksApi.js
│
├── App.jsx
├── main.jsx
```

---

## ⚙️ Installation & Setup

Clone the repository:

```bash
git clone https://github.com/fellygor/Book-Haven.git
cd Book-Haven
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

---

## 🌐 API Usage

This project uses the **Google Books API** to fetch book data.

Example endpoint:

```
https://www.googleapis.com/books/v1/volumes?q=searchTerm
```

---

## 📸 Screenshots

<img width="1270" height="676" alt="Bookhaven" src="https://github.com/user-attachments/assets/8faa4f9a-fec8-40db-a51b-94380b1e46e3" />


---

## 🔮 Future Improvements

* ⭐ Add favorites/bookmark feature
* 🌙 Dark mode support
* 📄 Pagination or infinite scrolling
* 🔐 User authentication
* 📚 Personal reading list

---

## 🤝 Contributing

Contributions are welcome! Feel free to fork the repo and submit a pull request.

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👤 Author

**Felly Gor**

* GitHub: https://github.com/fellygor

---

## 💡 Acknowledgements

* Google Books API for providing book data
* React & Tailwind CSS communities

---
