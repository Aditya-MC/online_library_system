import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";

export default function BookDetails() {
  const { id } = useParams();
  const book = useSelector((s) => s.books.items.find(b => b.id === id));

  if (!book) {
    return (
      <div>
        <h1 className="header">Book not found</h1>
        <Link to="/books/Fiction" className="btn">Back to Browse</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="header">{book.title}</h1>
      <div className="subtle">by {book.author}</div>
      <div style={{ marginTop: 8 }}>
        <span className="badge">{book.category}</span>
        <span style={{ marginLeft: 8 }} className="badge">⭐ {book.rating}</span>
      </div>
      <p style={{ marginTop: 16 }}>{book.description}</p>
      <Link to={`/books/${encodeURIComponent(book.category)}`} className="btn" style={{ marginTop: 16 }}>
        Back to Browse
      </Link>
    </div>
  );
}
