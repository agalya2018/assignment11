function About() {
  return (
    <div className="page about-page">
      <h1>About This App</h1>

      <p>This application demonstrates the power of React Router DOM for building multi-page single-page applications (SPAs). It covers all major routing concepts.</p>

      <p>We use dynamic routing with URL parameters to display individual user profiles, programmatic navigation with useNavigate, and active link highlighting with NavLink.</p>

      <p>The project follows a clean folder structure separating pages, components, data, and styles for maintainability and scalability.</p>

      <p>Built as part of Assignment 11 for Full Stack Development V8, this app showcases best practices in React routing.</p>

      <div className="about-info">
        <h2>Tech Stack</h2>
        <ul>
          <li>⚛️ React 19</li>
          <li>🔀 React Router v7</li>
          <li>⚡ Vite</li>
          <li>🎨 Plain CSS</li>
        </ul>
      </div>

      <div className="contact">
        <h2>Contact</h2>
        <p>📧 contact@reactapp.com</p>
        <p>🌐 github.com/reactapp</p>
      </div>
    </div>
  );
}

export default About;