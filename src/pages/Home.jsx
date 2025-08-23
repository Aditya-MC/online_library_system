import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaStar } from "react-icons/fa";
import "./Home.css"; // Import CSS file

export default function Home() {
  const navigate = useNavigate();
  const books = useSelector((state) => state.books.items);

  // Pick top 6 books as "Popular"
  const popularBooks = books.slice(0, 6);

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="home-hero">
        <h1 className="home-title">Welcome to Online Library 📚</h1>
        <p className="home-subtitle">
          Discover, browse, and manage your favorite books in one place.
        </p>
        <button className="hero-btn" onClick={() => navigate("/books/Fiction")}>
          Browse Books
        </button>
      </section>

      {/* Popular Books Section */}
      <section className="popular-section">
        <div className="popular-header">
          <h2 className="popular-title">🔥 Popular Books</h2>
          <button
            className="view-all-btn"
            onClick={() => navigate("/books/Fiction")}
          >
            View All →
          </button>
        </div>

        {/* Grid of Popular Books */}
        <div className="popular-grid">
          {popularBooks.length === 0 ? (
            <p className="no-books">No books added yet 😢</p>
          ) : (
            popularBooks.map((book) => (
              <div key={book.id} className="popular-card">
                {/* Book Cover */}
                <div className="popular-cover">📘</div>

                {/* Book Info */}
                <h3 className="popular-book-title">{book.title}</h3>
                <p className="popular-author">by {book.author}</p>

                {/* Category Badge */}
                <span className="popular-category">{book.category}</span>

                {/* Rating */}
                <div className="popular-rating">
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
                  <span className="rating-score">{book.rating || "4.5"}</span>
                </div>

                {/* View Details Button */}
                <button
                  onClick={() => navigate(`/book/${book.id}`)}
                  className="popular-btn"
                >
                  View Details
                </button>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
