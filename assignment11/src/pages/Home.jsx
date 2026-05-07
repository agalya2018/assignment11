import { Link } from "react-router";

function Home() {
  return (
    <div className="page home-page">
      <section className="hero">
        <h1>Welcome to ReactApp 🚀</h1>
        <p>A multi-page React application built with React Router DOM. Explore users, learn about us, and navigate seamlessly.</p>
        <div className="hero-buttons">
          <Link to="/users" className="btn btn-primary">View Users</Link>
          <Link to="/about" className="btn btn-secondary">Learn More</Link>
        </div>
      </section>

      <section className="features">
        <h2>Features</h2>
        <div className="feature-grid">
          <div className="feature-card">⚡ Fast Navigation</div>
          <div className="feature-card">🔗 Dynamic Routing</div>
          <div className="feature-card">📱 Responsive Design</div>
          <div className="feature-card">🎨 Active Link Styling</div>
        </div>
      </section>
    </div>
  );
}

export default Home;