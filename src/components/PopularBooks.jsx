import { useSelector } from "react-redux";

export default function PopularBooks() {
  const books = useSelector((state) => state.books.items);

  // Pick the first 4 books as "popular" for now
  const popularBooks = books.slice(0, 4);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔥 Popular Books</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
        {popularBooks.map((book) => (
          <div
            key={book.id}
            style={{
              border: "1px solid #ddd",
              padding: "12px",
              borderRadius: "8px",
              background: "#fff",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            }}
          >
            <h4>{book.title}</h4>
            <p>By {book.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
