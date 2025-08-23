import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addBook } from "../features/books/booksSlice";
import "./AddBook.css"; // Import CSS file

export default function AddBook() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Form states
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("Fiction");
  const [rating, setRating] = useState("");

  // Submit Handler
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title || !author || !category) {
      alert("Please fill all the required fields!");
      return;
    }

    const newBook = {
      id: Date.now(),
      title,
      author,
      category,
      rating: rating || 4.5,
    };

    dispatch(addBook(newBook));
    navigate("/");
  };

  return (
    <div className="add-container">
      <h1 className="add-heading">➕ Add a New Book</h1>

      <form className="add-form" onSubmit={handleSubmit}>
        {/* Book Title */}
        <div className="form-group">
          <label htmlFor="title">Book Title</label>
          <input
            type="text"
            id="title"
            placeholder="Enter book title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        {/* Author */}
        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            placeholder="Enter author name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        {/* Category */}
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="Fiction">Fiction</option>
            <option value="Non-fiction">Non-fiction</option>
            <option value="Science">Science</option>
            <option value="History">History</option>
            <option value="Comics">Comics</option>
            <option value="Biography">Biography</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Romance">Romance</option>
          </select>
        </div>

        {/* Rating */}
        <div className="form-group">
          <label htmlFor="rating">Rating (Optional)</label>
          <input
            type="number"
            id="rating"
            placeholder="4.5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            step="0.1"
            min="0"
            max="5"
          />
        </div>

        {/* Submit Button */}
        <button type="submit" className="submit-btn">
          Add Book
        </button>
      </form>
    </div>
  );
}
