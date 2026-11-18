import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import BookDetailsPage from "./pages/BookDetailsPage";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-mist font-sans text-ink">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/book/:id" element={<BookDetailsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;