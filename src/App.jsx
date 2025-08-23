import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import BrowseBooks from "./pages/BrowseBooks";
import AddBook from "./pages/AddBook";
import BookDetails from "./pages/BookDetails";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Default landing page */}
        <Route path="/" element={<Home />} />

        {/* Browse books by category */}
        <Route path="/books/:category" element={<BrowseBooks />} />

        {/* Add new book */}
        <Route path="/add" element={<AddBook />} />

        {/* Individual book details */}
        <Route path="/book/:id" element={<BookDetails />} />

        {/* Catch-all → redirect to Home */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
