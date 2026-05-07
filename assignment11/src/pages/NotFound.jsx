import { Link } from "react-router";

function NotFound() {
  return (
    <div className="page not-found-page">
      <div className="not-found-content">
        <h1 className="error-code">404</h1>
        <h2>Page Not Found</h2>
        <p>Oops! The page you're looking for doesn't exist. It might have been moved or deleted.</p>
        <Link to="/" className="btn btn-primary">🏠 Go Back Home</Link>
      </div>
    </div>
  );
}

export default NotFound;