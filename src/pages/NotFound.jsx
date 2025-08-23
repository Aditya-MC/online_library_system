import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div>
      <h1 className="header">404 — Page Not Found</h1>
      <p className="subtle">The page you’re looking for doesn’t exist.</p>
      <Link to="/" className="btn" style={{ marginTop: 12 }}>Back to Home</Link>
    </div>
  );
}
