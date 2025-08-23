import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import "./BrowseBooks.css"; // Import CSS file

export default function BrowseBooks() {
  const navigate = useNavigate();
  const { category } = useParams();
  const books = useSelector((state) => state.books.items);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Unique categories for dropdown
  const categories = ["All", ...new Set(books.map((book) => book.category))];

  // Filter books by search + category
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="browse-container">
      <h1 className="browse-heading">Browse Books</h1>

      {/* Search + Filter */}
      <div className="browse-controls">
        {/* Category Dropdown */}
        <select
          className="browse-dropdown"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Search Input */}
        <input
          type="text"
          placeholder="🔍 Search by title or author..."
          className="browse-search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Books Grid */}
      {filteredBooks.length === 0 ? (
        <p className="browse-empty">No books found 😢</p>
      ) : (
        <div className="browse-grid">
          {filteredBooks.map((book) => (
            <div key={book.id} className="browse-card">
              {/* Book Cover */}
              <div className="browse-cover">📘</div>

              {/* Book Title */}
              <h2 className="browse-title">{book.title}</h2>
              <p className="browse-author">by {book.author}</p>

              {/* Category */}
              <span className="browse-category">{book.category}</span>

              {/* Rating */}
              <div className="browse-rating">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`star ${
                      i < Math.round(book.rating)
                        ? "star-filled"
                        : "star-empty"
                    }`}
                  />
                ))}
                <span className="browse-score">
                  {book.rating || "4.5"}
                </span>
              </div>

              {/* View Details Button */}
              <button
                onClick={() => navigate(`/book/${book.id}`)}
                className="browse-btn"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
